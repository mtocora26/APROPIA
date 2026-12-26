// Lectura Crítica: cuadernillos nuevos, pistas y trampas, plantillas y lectura con plantilla.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { SABER } from '../../content/saber/index.js'
import { QUESTIONS as LC26 } from '../../content/saber/banks/lc26.js'
import { QUESTIONS as S11LC } from '../../content/saber/banks/s11lc.js'
import { QUESTIONS as TYTLC } from '../../content/saber/banks/tytlc.js'
import { READING_MODELS, READING_TEMPLATE } from '../../content/saber/reading.js'
import { TEMPLATES } from '../../content/saber/templates/index.js'
import { TRAPS } from '../../content/saber/topicsLc.js'
import { startMode, trainingPool } from './modes.js'
import { buildRoute } from './route.js'

const answerOf = (q) => q.options.find((o) => o.key === q.correctOption).text
const numbers = (text) => (String(text).match(/\d+/g) ?? []).map(Number)
const variants = (topic, id, n) => Array.from({ length: n }, (_, seed) => SABER.getQuestion(`VAR:LC:${topic}:${id}:${seed.toString(36)}`))

test('las claves de los cuadernillos nuevos son las que publicó el ICFES', () => {
  const keys = (bank) => bank.map((q) => q.correctOption).join('')
  assert.equal(keys(LC26), 'ABCBCCABBDDCDBBABDABBADD')
  assert.equal(keys(TYTLC), 'CBBDBBABDBCADCADACADBCDA')
  assert.equal(keys(S11LC), 'CDABABCBAACBDBBDBBCBCACCBCBCABDBBCDCDBABCACDCCAAC')
})

test('los cuadernillos nuevos solo entran al entrenamiento, sin las preguntas repetidas', () => {
  assert.equal(SABER.officialOf('LC').length, 25)
  const ids = trainingPool(SABER, { moduleId: 'LC' }).map((q) => q.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const id of ['TYTLC-Q19', 'TYTLC-Q20', 'LC26-Q10', 'LC26-Q11']) assert.ok(!ids.includes(id), id)
  assert.equal(ids.filter((id) => /^(LC26|TYTLC|S11LC)-/.test(id)).length, 93)
})

test('cada pregunta de entrenamiento de LC tiene tema, pista y una trampa por opción', () => {
  for (const q of trainingPool(SABER, { moduleId: 'LC' })) {
    const meta = SABER.trainingMetaFor(q)
    assert.ok(SABER.topics.LC.list.some((t) => t.id === meta?.topic), q.id)
    assert.ok(meta.hint, q.id)
    assert.equal(meta.traps.length, q.options.length, q.id)
    q.options.forEach((o, i) => assert.ok(o.key === q.correctOption ? meta.traps[i] === '-' : TRAPS[meta.traps[i]], `${q.id} ${o.key}`))
  }
})

test('las preguntas de un texto salen en el orden del cuadernillo', () => {
  const { questions } = startMode(SABER, 'training', { moduleId: 'LC', contextId: 'LC26-CTX-01' })
  const ids = questions.map((q) => q.id)
  assert.ok(ids.length > 1 && questions.every((q) => q.contextId === 'LC26-CTX-01'))
  assert.deepEqual(ids, ids.slice().sort())
})

test('la lectura modelo existe para textos reales y responde toda la plantilla', () => {
  for (const [id, model] of Object.entries(READING_MODELS)) {
    assert.ok(SABER.getContext(id)?.body, id)
    assert.ok([1, 2, 3].includes(model.level), id)
    for (const f of READING_TEMPLATE) assert.ok(model[f.id], `${id} ${f.id}`)
  }
})

test('cada tema de LC tiene plantilla: cuatro opciones distintas, una correcta y siempre la misma con la misma semilla', () => {
  assert.deepEqual(Object.keys(TEMPLATES.LC).sort(), SABER.topics.LC.list.map((t) => t.id).sort())
  for (const [topic, list] of Object.entries(TEMPLATES.LC)) {
    for (const { id } of list) {
      for (const q of variants(topic, id, 200)) {
        assert.equal(new Set(q.options.map((o) => o.text)).size, 4, q.id)
        assert.ok(q.options.some((o) => o.key === q.correctOption), q.id)
        assert.doesNotMatch(JSON.stringify(q), /undefined|NaN|\[object/, q.id)
        assert.deepEqual(SABER.getQuestion(q.id), q)
      }
    }
  }
})

test('una prueba de LC no repite la misma situación', () => {
  for (const { id } of SABER.topics.LC.list) {
    for (let i = 0; i < 40; i += 1) {
      const { questions } = startMode(SABER, 'training', { moduleId: 'LC', topic: id, variants: true })
      assert.equal(new Set(questions.map((q) => q.prompt + q.context.body + JSON.stringify(q.context.table ?? ''))).size, questions.length, id)
    }
  }
})

test('fechas y comparaciones: la respuesta se deduce del texto', () => {
  for (const q of variants('explicito', 'historia-con-fechas', 300)) {
    if (!q.prompt.includes('En qué año') && !q.prompt.includes('en qué año')) continue
    const [opened, worked, closed] = numbers(q.context.body)
    const expected = /volvió|reabri/.test(q.prompt) ? opened + worked + closed : /cerró/.test(q.prompt) ? opened + worked : null
    assert.ok(expected, q.prompt)
    assert.equal(numbers(answerOf(q))[0], expected, q.id)
  }
  const more = /^(?:A|En) (\p{Lu}[\p{L} ]*?) \p{Ll}.* que (?:a|en) ([\p{L} ]+)\.$/u
  for (const q of variants('explicito', 'que-se-deduce', 300)) {
    const pairs = q.context.body.split(/(?<=\.) /).map((s) => s.match(more)).filter(Boolean).map((m) => [m[1], m[2]])
    assert.equal(pairs.length, 2, q.context.body)
    const [first, last] = pairs[0][1] === pairs[1][0] ? [pairs[0][0], pairs[1][1]] : [pairs[1][0], pairs[0][1]]
    const m = answerOf(q).match(more)
    assert.deepEqual([m[1], m[2]], [first, last], q.id)
  }
})

test('tablas: solo la respuesta correcta se sostiene con los datos', () => {
  for (const q of variants('discontinuo', 'que-muestra-la-tabla', 300)) {
    const rows = q.context.table.rows.map(([group, before, after]) => ({ group, before: numbers(before)[0], after: numbers(after)[0] }))
    const down = rows.filter((r) => r.after < r.before)
    const [falling] = rows.filter((r) => answerOf(q).includes(r.group))
    assert.equal(down.length, 1, q.id)
    assert.equal(falling, down[0], q.id)
    const top = Math.max(...rows.map((r) => r.after))
    const claim = q.options.find((o) => o.text.includes('más alto'))
    assert.ok(rows.find((r) => claim.text.includes(r.group)).after < top, q.id)
  }
})

test('avisos: solo una persona cumple la condición en un día abierto', () => {
  for (const q of variants('discontinuo', 'aviso-con-condiciones', 300)) {
    const closed = q.context.body.match(/Cerrado los (lunes|martes|miércoles|jueves|viernes|sábado|domingo)/)[1]
    const day = (text) => text.match(/, el (\S+)\./)[1]
    assert.notEqual(day(answerOf(q)), closed, q.id)
    const [under, over] = q.context.table.rows.map((r) => numbers(r[0])[0])
    const pays = (text) => {
      const [age] = numbers(text)
      if (day(text) === closed) return 'nada: está cerrado'
      return age < under || age > over ? 'gratis' : text.includes('carné') ? 'la mitad' : 'el precio completo'
    }
    const asked = ['gratis', 'la mitad', 'el precio completo'].find((p) => q.prompt.includes(p))
    assert.deepEqual(q.options.filter((o) => pays(o.text) === asked).map((o) => o.key), [q.correctOption], q.id)
  }
})

test('en LC los casos de plantilla y los cuadernillos básicos son práctica: no dan «Dominado»', () => {
  const topicOf = (questions) => buildRoute(SABER, 'LC', { sessions: [{ answers: questions.map((q, i) => ({ questionId: q.id, correct: true, answeredAt: `2026-12-26T10:00:${10 + i}.000Z` })) }] })
  const pool = trainingPool(SABER, { moduleId: 'LC', topic: 'tesis' })
  const mastered = (questions) => topicOf(questions).topics.find((t) => t.id === 'tesis').mastered
  assert.equal(mastered(startMode(SABER, 'training', { moduleId: 'LC', topic: 'tesis', variants: true }).questions), false)
  assert.equal(mastered(pool.filter((q) => !SABER.isProLevel(q))), false)
  assert.equal(mastered(pool.filter(SABER.isProLevel)), true)
})
