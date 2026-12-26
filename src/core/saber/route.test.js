import assert from 'node:assert/strict'
import { test } from 'node:test'
import { SABER } from '../../content/saber/index.js'
import { createMemoryStorage } from '../storage/memoryStorage.js'
import { advance, finish, submitAnswer } from './engine.js'
import { startMode, trainingPool } from './modes.js'
import { buildRoute, routeModules } from './route.js'
import { SaberRepository } from './SaberRepository.js'

const answer = (questionId, correct, minute = 0) => ({ questionId, correct, answeredAt: `2026-12-23T10:${String(minute).padStart(2, '0')}:00.000Z` })
const topicOf = (route, id) => route.topics.find((t) => t.id === id)

test('cada tema de la ruta tiene ficha completa, área y preguntas', () => {
  assert.deepEqual(routeModules(SABER).map((m) => m.id), ['RC', 'LC'])
  for (const { id } of routeModules(SABER)) {
    const route = buildRoute(SABER, id)
    assert.equal(route.areas.flatMap((a) => a.topics).length, route.topics.length)
    for (const t of route.topics) {
      assert.ok(t.idea && t.pasos.length && t.ejemplo.solucion.length && t.trampa, t.id)
      assert.ok(t.total > 0, t.id)
      assert.ok(t.variantsCount || t.needed <= t.total, t.id)
    }
  }
})

test('dominado solo mira el primer intento de cada pregunta', () => {
  const ids = trainingPool(SABER, { moduleId: 'RC', topic: 'porcentajes' }).filter(SABER.isProLevel).map((q) => q.id).slice(0, 5)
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

const TEMPLATED = ['porcentajes', 'conjuntos', 'probabilidad', 'muestreo']

test('cada plantilla da cuatro opciones distintas y una sola correcta', () => {
  for (let i = 0; i < 500; i += 1) {
    for (const q of TEMPLATED.flatMap((topic) => SABER.newVariants('RC', topic, 4))) {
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

test('Saber 11 y TyT no cuentan para dominar un tema', () => {
  const basic = trainingPool(SABER, { moduleId: 'RC', topic: 'porcentajes' }).filter((q) => !SABER.isProLevel(q))
  assert.ok(basic.length >= 5)
  const sessions = [{ answers: basic.map((q) => answer(q.id, true)) }]
  const topic = topicOf(buildRoute(SABER, 'RC', { sessions }), 'porcentajes')
  assert.equal(topic.tried, 0)
  assert.equal(topic.mastered, false)
})

test('las respuestas de conjuntos, probabilidad y muestreo cumplen lo que dice el caso', () => {
  const value = (text) => Number(text.replaceAll('.', '').replace(',', '.').replace(/[^0-9.]/g, ''))
  const answerOf = (q) => q.options.find((o) => o.key === q.correctOption).text
  const ratio = (text) => text.split('/').reduce((a, b) => a / b)
  for (let i = 0; i < 300; i += 1) {
    for (const q of ['conjuntos', 'probabilidad', 'muestreo'].flatMap((topic) => SABER.newVariants('RC', topic, 4))) {
      const rows = q.context.table?.rows
      const id = q.id.split(':')[3]
      if (id === 'ambos-con-ninguno') {
        const [a, b, none] = rows.map((r) => value(r[1]))
        const total = Number(q.context.body.match(/los (\d+)/)[1])
        assert.equal(value(answerOf(q)), a + b - (total - none), q.id)
        assert.ok(value(answerOf(q)) <= Math.min(a, b) && a + b - total > 0, q.id)
      }
      if (id === 'exactamente-uno') {
        const [a, b, both] = rows.map((r) => value(r[1]))
        assert.equal(value(answerOf(q)), a + b - 2 * both, q.id)
      }
      if (id === 'dado-el-grupo') {
        const [pass, fail] = rows[1].slice(1).map(Number)
        assert.ok(Math.abs(ratio(answerOf(q)) - fail / (pass + fail)) < 1e-12, q.id)
      }
      if (id === 'linea-con-mas-riesgo') {
        const best = rows.slice().sort((x, y) => value(y[2]) / value(y[1]) - value(x[2]) / value(x[1]))[0]
        assert.equal(answerOf(q), best[0], q.id)
      }
      if (id === 'estimacion-por-zonas') {
        const expected = rows.reduce((n, [, population, sample, yes]) => n + (value(population) * value(yes)) / value(sample), 0)
        assert.ok(Math.abs(value(answerOf(q)) - expected) <= 1, q.id)
      }
      if (id === 'margen-de-error') {
        const margin = Number(q.context.body.match(/de (\d+) puntos/)[1])
        const [first, second] = rows.map((r) => value(r[1]))
        assert.equal(answerOf(q).startsWith('se sostiene'), first - margin > second + margin, q.id)
      }
    }
  }
})

test('cada respuesta se guarda al momento y el tema se continúa donde quedaste', () => {
  const repository = new SaberRepository({ storage: createMemoryStorage() })
  const options = { moduleId: 'RC', topic: 'tablas' }
  const first = startMode(SABER, 'training', options)
  const total = first.questions.length

  for (let i = 0; i < 5; i += 1) {
    submitAnswer(first, first.questions[i].correctOption)
    repository.recordSession(first)
    advance(first)
  }
  // Sin terminar la sesión ya está todo guardado, una sola vez.
  repository.recordSession(first)
  assert.equal(repository.getSessions().length, 1)
  assert.equal(repository.getSessions()[0].answers.length, 5)
  assert.equal(topicOf(buildRoute(SABER, 'RC', { sessions: repository.getSessions() }), 'tablas').results.length, 5)

  const next = startMode(SABER, 'training', { ...options, seenIds: [...repository.answeredIds()] })
  assert.equal(next.offset, 5)
  assert.equal(next.questions.length, total - 5)
  assert.ok(next.questions.every((q) => !repository.answeredIds().has(q.id)))

  // Con todas respondidas, se repasa el tema completo.
  const done = startMode(SABER, 'training', { ...options, seenIds: first.questions.map((q) => q.id) })
  assert.equal(done.offset, 0)
  assert.equal(done.questions.length, total)
})

test('guardar tras cada respuesta no cuenta dos veces un fallo en el repaso', () => {
  const repository = new SaberRepository({ storage: createMemoryStorage() })
  const session = startMode(SABER, 'training', { moduleId: 'RC', topic: 'tablas' })
  submitAnswer(session, null)
  repository.recordSession(session)
  const before = repository.getReviewState()
  finish(session)
  repository.recordSession(session)
  assert.deepEqual(repository.getReviewState(), before)
  assert.ok(repository.getSessions()[0].endedAt)
})
