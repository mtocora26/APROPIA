import assert from 'node:assert/strict'
import test from 'node:test'
import { GameResultsRepository } from './GameResultsRepository.js'
import { insertions, isCorrect, validateQuestion } from './question.js'
import { answer, createSession, current, hasMoreRounds, isRoundDone, nextRound, optionsFor, streak } from './session.js'
import { byPlayer, estadoFor, playersIn, sheetText, summarize } from './summary.js'

const noShuffle = () => 0.999999

function q(id, respuesta = 'a', extra = {}) {
  return { id, juego: 'x', enunciado: 'p ___', opciones: ['a', 'b'], respuesta, etiqueta: 't', ...extra }
}

test('validateQuestion: eleccion needs the answer among unique options', () => {
  assert.doesNotThrow(() => validateQuestion(q('1'), 'eleccion'))
  assert.throws(() => validateQuestion(q('1', 'z'), 'eleccion'), /no está en las opciones/)
  assert.throws(() => validateQuestion({ ...q('1'), opciones: ['a', 'a'] }, 'eleccion'), /repetidas/)
  assert.throws(() => validateQuestion({ ...q('1'), etiqueta: '' }, 'eleccion'), /etiqueta/)
})

test('validateQuestion: fichas must cover every word of the answer', () => {
  const ok = { ...q('1'), respuesta: 'Does she like fish?', opciones: ['fish?', 'Does', 'she', 'like', 'likes'] }
  assert.doesNotThrow(() => validateQuestion(ok, 'fichas'))
  assert.throws(() => validateQuestion({ ...ok, opciones: ['Does', 'she'] }, 'fichas'), /ficha/)
})

test('validateQuestion: posicion answer must be the sentence with the adverb inserted', () => {
  const ok = { ...q('1'), enunciado: 'She is late', opciones: ['always'], respuesta: 'She is always late' }
  assert.doesNotThrow(() => validateQuestion(ok, 'posicion'))
  assert.throws(() => validateQuestion({ ...ok, respuesta: 'She is late always now' }, 'posicion'), /adverbio/)
  assert.deepEqual(insertions('I eat', 'never'), ['I never eat', 'I eat never'])
})

test('isCorrect ignores extra spaces', () => {
  assert.equal(isCorrect(q('1', 'Does she like fish?'), '  Does  she like fish? '), true)
  assert.equal(isCorrect(q('1'), 'b'), false)
})

test('a miss returns to the end of the round once and repeats do not count', () => {
  let state = createSession([q('1'), q('2'), q('3')], { roundSize: 3, ordenado: true })
  state = answer(state, 'b') // 1 wrong
  assert.deepEqual(state.queue.map((item) => item.id), ['2', '3', '1'])
  state = answer(answer(state, 'a'), 'a')
  assert.equal(current(state).id, '1')
  state = answer(state, 'b') // wrong again: not requeued
  assert.equal(isRoundDone(state), true)
  assert.deepEqual(state.results.map((r) => [r.id, r.ok, r.repeticion]), [
    ['1', false, false], ['2', true, false], ['3', true, false], ['1', false, true],
  ])
})

test('streak counts correct answers in a row at the end', () => {
  let state = createSession([q('1'), q('2'), q('3')], { roundSize: 3, ordenado: true })
  state = answer(answer(state, 'b'), 'a')
  assert.equal(streak(state), 1)
  state = answer(state, 'a')
  assert.equal(streak(state), 2)
})

test('rounds use unseen questions first, then start over', () => {
  const bank = [q('1'), q('2'), q('3')]
  let state = createSession(bank, { roundSize: 2, ordenado: true, random: noShuffle })
  assert.deepEqual(state.queue.map((item) => item.id), ['1', '2'])
  assert.equal(hasMoreRounds(state), true)
  state = nextRound({ ...state, queue: [] }, noShuffle)
  assert.deepEqual(state.queue.map((item) => item.id), ['3'])
  assert.equal(hasMoreRounds(state), false)
  state = nextRound({ ...state, queue: [] }, noShuffle)
  assert.equal(state.queue.length, 2)
  assert.equal(state.round, 3)
})

test('optionsFor builds options from the bank when the question has none', () => {
  const bank = ['a', 'b', 'c', 'd', 'e'].map((word) => ({ ...q(word, word), opciones: undefined }))
  const options = optionsFor(bank[0], bank, { count: 4 })
  assert.equal(options.length, 4)
  assert.ok(options.includes('a'))
  assert.equal(new Set(options).size, 4)
})

test('summarize groups by etiqueta, skips repeats and states Dominio from 80 %', () => {
  const r = (etiqueta, ok, extra = {}) => ({ id: 'x', etiqueta, etiquetas: [etiqueta], ok, elegida: ok ? 'a' : 'love', correcta: 'loves', repeticion: false, ...extra })
  const summary = summarize([
    r('s', true), r('s', true), r('s', true), r('s', true), r('s', true),
    r('es', true), r('es', false), r('es', false, { repeticion: true }),
    r('ies', false), r('ies', false),
  ])
  const by = Object.fromEntries(summary.map((row) => [row.etiqueta, row]))
  assert.equal(by.s.porcentaje, 100)
  assert.equal(by.s.estado, 'dominio')
  assert.equal(by.es.total, 2)
  assert.equal(by.es.porcentaje, 50)
  assert.equal(by.es.estado, 'refuerzo')
  assert.deepEqual(by.ies.error, { elegida: 'love', correcta: 'loves', times: 2 })
  assert.equal(summary[0].etiqueta, 'ies')
  assert.equal(estadoFor(79), 'refuerzo')
  assert.equal(estadoFor(80), 'dominio')
})

test('a question can count in two etiquetas', () => {
  const summary = summarize([{ id: '1', etiqueta: 'aux-do', etiquetas: ['aux-do', 'persona-i-you-we-they'], ok: true, repeticion: false }])
  assert.deepEqual(summary.map((row) => row.etiqueta).sort(), ['aux-do', 'persona-i-you-we-they'])
})

test('sheetText writes one readable line per etiqueta', () => {
  const summary = summarize([
    { id: '1', etiqueta: 'ps-es', etiquetas: ['ps-es'], ok: false, elegida: 'watchs', correcta: 'watches', repeticion: false },
  ])
  const text = sheetText(summary, { titulo: 'Conjugador', labels: { 'ps-es': 'Present simple: +es' } })
  assert.match(text, /^Conjugador\nPresent simple: \+es: 0\/1 \(0 %\) · Reforzar\. Eligió «watchs» en vez de «watches» \(1 vez\)\.$/)
})

test('GameResultsRepository saves, filters by game and rejects bad data', () => {
  const data = new Map()
  const storage = { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) }
  const repo = new GameResultsRepository({ storage })
  assert.deepEqual(repo.read().sessions, [])
  repo.add({ id: 's1', juego: 'conjugador', fecha: '2026-12-03T10:00:00.000Z', resultados: [] })
  repo.add({ id: 's2', juego: 'auxiliar', fecha: '2026-12-03T10:05:00.000Z', resultados: [] })
  assert.deepEqual(repo.byGame('auxiliar').map((s) => s.id), ['s2'])
  assert.throws(() => repo.add({ id: 's3' }), TypeError)
  data.set('apropia.gameResults', '{"version":9}')
  assert.throws(() => repo.read(), /no son válidos/)
})

test('answers keep who gave them and results can be split by student', () => {
  let state = createSession([q('1'), q('2')], { roundSize: 2, ordenado: true })
  state = answer(state, 'a', 'Ana')
  state = answer(state, 'b', 'Luis')
  assert.deepEqual(state.results.map((r) => r.quien), ['Ana', 'Luis'])
  assert.deepEqual(playersIn(state.results), ['Ana', 'Luis'])
  assert.deepEqual(summarize(byPlayer(state.results, 'Ana')).map((row) => row.porcentaje), [100])
  assert.deepEqual(summarize(byPlayer(state.results, 'Luis')).map((row) => row.porcentaje), [0])
  assert.equal(byPlayer(state.results, '').length, 2)
})

test('parseNames trims, drops empties and repeats; modality names the class', async () => {
  const { modality, parseNames } = await import('./players.js')
  assert.deepEqual(parseNames(' Ana, Luis,, Ana\nMarta '), ['Ana', 'Luis', 'Marta'])
  assert.deepEqual([0, 1, 2, 4].map(modality), ['Sin nombres', '1 a 1', 'Pareja', 'Grupo de 4'])
})

test('planPositions spreads the answer over the slots and never repeats a slot in a row', async () => {
  const { planPositions } = await import('./session.js')
  for (let run = 0; run < 300; run += 1) {
    const positions = planPositions(Array(8).fill(4))
    assert.ok(positions.every((p) => p >= 0 && p < 4))
    for (let i = 1; i < positions.length; i += 1) assert.notEqual(positions[i], positions[i - 1])
    const used = [0, 1, 2, 3].map((slot) => positions.filter((p) => p === slot).length)
    assert.ok(Math.max(...used) - Math.min(...used) <= 1, `desbalance ${used}`)
  }
  assert.deepEqual(planPositions([1, 1, 1]), [0, 0, 0])
  assert.notEqual(planPositions([3], { previous: 2 })[0], 2)
})

test('a balanced session puts the answer at the planned slot and moves it on a retry', () => {
  const bank = ['a', 'b', 'c', 'd'].map((word) => ({ id: word, juego: 'x', enunciado: 'p', opciones: ['a', 'b', 'c', 'd'], respuesta: word, etiqueta: 't' }))
  let state = createSession(bank, { roundSize: 4, balance: true })
  const slots = state.queue.map((question) => state.layouts[question.id].indexOf(question.respuesta))
  assert.equal(new Set(slots).size, 4)
  const first = current(state)
  const before = state.layouts[first.id].indexOf(first.respuesta)
  state = answer(state, 'zzz')
  const after = state.layouts[first.id].indexOf(first.respuesta)
  assert.notEqual(after, before)
  assert.equal(state.layouts[first.id].length, 4)
})

test('"unir" layouts hold the answer plus distractors from the bank', () => {
  const bank = ['a', 'b', 'c', 'd', 'e'].map((word) => ({ id: word, juego: 'x', enunciado: 'clue ' + word, respuesta: word, etiqueta: 't' }))
  const state = createSession(bank, { roundSize: 5, balance: true })
  for (const question of state.queue) {
    const options = state.layouts[question.id]
    assert.equal(options.length, 4)
    assert.equal(new Set(options).size, 4)
    assert.ok(options.includes(question.respuesta))
  }
})

test('with 2 options the answer slot varies: balanced, repeats at most once, not a fixed alternation', async () => {
  const { planPositions } = await import('./session.js')
  const patterns = new Set()
  for (let run = 0; run < 300; run += 1) {
    const positions = planPositions(Array(8).fill(2))
    patterns.add(positions.join(''))
    for (let i = 2; i < positions.length; i += 1) assert.ok(!(positions[i] === positions[i - 1] && positions[i] === positions[i - 2]), 'tres iguales seguidas')
    const ones = positions.filter((p) => p === 1).length
    assert.ok(ones >= 3 && ones <= 5, 'desbalance ' + ones)
  }
  assert.ok(patterns.size > 10, 'patrones distintos: ' + patterns.size)
})

test('"mejor" needs one best option and a why for every option; "corregir" needs an error from the sentence', () => {
  const good = { id: 'm', juego: 'x', enunciado: 'p', opciones: ['a', 'b'], respuesta: 'a', etiqueta: 't', detalle: { a: { valor: 'mejor', por_que: { en: 'x', es: 'y' } }, b: { valor: 'no', por_que: { en: 'x', es: 'y' } } } }
  assert.doesNotThrow(() => validateQuestion(good, 'mejor'))
  assert.throws(() => validateQuestion({ ...good, detalle: { ...good.detalle, b: { valor: 'mejor', por_que: { en: 'x', es: 'y' } } } }, 'mejor'), TypeError)
  assert.throws(() => validateQuestion({ ...good, detalle: { ...good.detalle, b: { valor: 'no', por_que: 'x' } } }, 'mejor'), TypeError)
  const fix = { id: 'c', juego: 'x', enunciado: 'You should to go.', error: 'to', correccion: 'You should go.', motivo: 'm', respuesta: 'You should go.', etiqueta: 'm' }
  assert.doesNotThrow(() => validateQuestion(fix, 'corregir'))
  assert.throws(() => validateQuestion({ ...fix, error: 'xyz' }, 'corregir'), TypeError)
})

test('review: missed questions are the first-attempt failures, once each; typed answers ignore case, dots and apostrophes', async () => {
  const { missedQuestions, sameAnswer } = await import('./review.js')
  const bank = [q('1'), q('2'), q('3')]
  const results = [
    { id: '1', ok: false, repeticion: false },
    { id: '2', ok: true, repeticion: false },
    { id: '1', ok: false, repeticion: true },
    { id: '3', ok: false, repeticion: false },
  ]
  assert.deepEqual(missedQuestions(results, bank).map((item) => item.id), ['1', '3'])
  assert.ok(sameAnswer('you  shouldn\'t go.', 'You shouldn’t go'))
  assert.ok(!sameAnswer('', ''))
})

test('board rows become corrige-el-error questions with the wrong word found', async () => {
  const { boardQuestion, mistakeWords } = await import('./review.js')
  assert.equal(mistakeWords('You should to talk', 'You should talk'), 'to')
  assert.equal(mistakeWords('You ought go', 'You ought to go'), 'go')
  const row = { dijo: 'She musts go.', mejor: 'She must go.', motivo: 'modal-no-s', en: 'No -s.', es: 'Sin -s.' }
  const question = boardQuestion(row, 0)
  assert.equal(question.id, 'g5-s01')
  assert.equal(question.error, 'musts')
  assert.doesNotThrow(() => validateQuestion(question, 'corregir'))
  assert.throws(() => boardQuestion({ ...row, mejor: 'She musts go' }, 0), TypeError)
  assert.throws(() => boardQuestion({ ...row, es: '' }, 0), TypeError)
})

test('every answer is logged with the time', () => {
  const state = answer(createSession([q('1')], { roundSize: 1 }), 'zzz')
  assert.ok(!Number.isNaN(Date.parse(state.results[0].hora)))
})
