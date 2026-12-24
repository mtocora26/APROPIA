import assert from 'node:assert/strict'
import { test } from 'node:test'
import { SABER } from '../../content/saber/index.js'
import { startMode, trainingPool } from './modes.js'
import { buildRoute, routeModules } from './route.js'
import { SaberRepository } from './SaberRepository.js'

const answer = (questionId, correct, minute = 0) => ({ questionId, correct, answeredAt: `2026-12-23T10:${String(minute).padStart(2, '0')}:00.000Z` })
const topicOf = (route, id) => route.topics.find((t) => t.id === id)

test('cada tema de RC tiene ficha completa, área y preguntas', () => {
  assert.deepEqual(routeModules(SABER).map((m) => m.id), ['RC'])
  const route = buildRoute(SABER, 'RC')
  assert.equal(route.areas.flatMap((a) => a.topics).length, route.topics.length)
  for (const t of route.topics) {
    assert.ok(t.idea && t.pasos.length && t.ejemplo.solucion.length && t.trampa, t.id)
    assert.ok(t.total > 0, t.id)
  }
})

test('dominado solo mira el primer intento de cada pregunta', () => {
  const ids = trainingPool(SABER, { moduleId: 'RC', topic: 'porcentajes' }).map((q) => q.id).slice(0, 5)
  const mastered = (answers) => topicOf(buildRoute(SABER, 'RC', { sessions: [{ answers }] }), 'porcentajes').mastered

  assert.equal(mastered([0, 1, 2, 3, 4].map((m) => answer(ids[0], true, m))), false)
  assert.equal(mastered(ids.map((id, i) => answer(id, i > 0))), true)
  // Fallar y acertar al repetir no cuenta.
  assert.equal(mastered([...ids.map((id, i) => answer(id, i > 1, 0)), ...ids.map((id) => answer(id, true, 1))]), false)
})

test('la prueba del tema trae datos nuevos, se puede reconstruir y cuenta para dominarlo', () => {
  const options = { moduleId: 'RC', topic: 'porcentajes', variants: true }
  const { questions } = startMode(SABER, 'training', options)
  assert.equal(new Set(questions.map((q) => q.id)).size, 5)
  for (const q of questions) assert.deepEqual(SABER.getQuestion(q.id), q)

  const sessions = [{ answers: questions.map((q) => answer(q.id, true)) }]
  assert.equal(topicOf(buildRoute(SABER, 'RC', { sessions }), 'porcentajes').mastered, true)
})

test('cada plantilla da cuatro opciones distintas y una sola correcta', () => {
  for (let i = 0; i < 500; i += 1) {
    for (const q of SABER.newVariants('RC', 'porcentajes', 5)) {
      assert.equal(new Set(q.options.map((o) => o.text)).size, 4, q.id)
      assert.ok(q.options.some((o) => o.key === q.correctOption), q.id)
      assert.doesNotMatch(q.prompt + q.options.map((o) => o.text).join(), /NaN|undefined|Infinity/, q.id)
    }
  }
})

test('las respuestas de las plantillas cumplen lo que dice el caso', () => {
  const value = (text) => Number(text.replace(/[^0-9,]/g, '').replace(',', '.'))
  const answerOf = (q) => q.options.find((o) => o.key === q.correctOption).text
  for (let i = 0; i < 300; i += 1) {
    for (const q of SABER.newVariants('RC', 'porcentajes', 5)) {
      const rows = q.context.table.rows
      if (q.id.includes('bono-dos-condiciones')) {
        const [growth, limit] = q.context.body.match(/\d+(?= %)/g).map(Number)
        const winners = rows.filter(([, , before, after, returned]) =>
          (value(after) / value(before) - 1) * 100 >= growth - 1e-9 && (value(returned) / value(after)) * 100 < limit)
        assert.deepEqual(winners.map((r) => r[0]), [answerOf(q)], q.id)
      }
      if (q.id.includes('cobertura')) {
        const homes = Object.fromEntries(rows.map(([city, total, then, now]) => [city, { then: value(total) * value(then), now: value(total) * value(now), share: value(now) }]))
        const [, big, small] = answerOf(q).match(/^En 2025, (\S+) tiene menor porcentaje que (\S+),/)
        assert.ok(homes[big].share < homes[small].share && homes[big].now > homes[small].now, q.id)
        const added = (c) => homes[c].now - homes[c].then
        const [, claimed] = q.options.map((o) => o.text.match(/(\S+) fue la ciudad que más/)).find(Boolean)
        assert.ok(Object.keys(homes).some((c) => added(c) > added(claimed)), q.id)
      }
    }
  }
})

test('la marca de estudiado se guarda y se quita', () => {
  const data = new Map()
  const storage = { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), removeItem: (k) => data.delete(k) }
  const repository = new SaberRepository({ storage })

  repository.setStudied('RC:porcentajes', true)
  repository.setStudied('RC:porcentajes', true)
  assert.deepEqual(repository.getStudied(), ['RC:porcentajes'])
  assert.equal(topicOf(buildRoute(SABER, 'RC', { studied: repository.getStudied() }), 'porcentajes').studied, true)
  repository.setStudied('RC:porcentajes', false)
  assert.deepEqual(repository.getStudied(), [])
})
