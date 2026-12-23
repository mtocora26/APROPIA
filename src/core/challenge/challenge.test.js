import assert from 'node:assert/strict'
import test from 'node:test'
import { pickQuestions, POINTS, scoreAnswer, summarize, timeLimitFor } from './challenge.js'

const ex = (id, type, extra = {}) => ({ id, type, prompt: id, ...extra })
const noShuffle = () => 0.999

test('picks quick questions across lessons and ends with an explanation', () => {
  const lessons = [
    [ex('a1', 'choice'), ex('a2', 'typed'), ex('a3', 'open'), ex('a4', 'dialogue')],
    [ex('b1', 'match'), ex('b2', 'choice'), ex('b3', 'open', { code: true })],
  ]
  const round = pickQuestions(lessons, { random: noShuffle })
  assert.equal(round.length, 5)
  assert.deepEqual(round.slice(0, 4).map((item) => item.id).sort(), ['a1', 'a2', 'b1', 'b2'])
  assert.equal(round.at(-1).id, 'a3')
  assert.ok(!round.some((item) => item.id === 'a4' || item.id === 'b3'))
})

test('without explanations the round is all quick questions', () => {
  const lessons = [[ex('a', 'choice'), ex('b', 'choice'), ex('c', 'typed'), ex('d', 'reorder'), ex('e', 'match'), ex('f', 'choice')]]
  const round = pickQuestions(lessons)
  assert.equal(round.length, 5)
  assert.ok(round.every((item) => item.type !== 'open'))
})

test('short topics give a shorter round', () => {
  assert.equal(pickQuestions([[ex('a', 'choice'), ex('b', 'open')]]).length, 2)
})

test('time limits per type; explanations are untimed', () => {
  assert.equal(timeLimitFor(ex('a', 'choice')), 20_000)
  assert.equal(timeLimitFor(ex('a', 'match')), 40_000)
  assert.equal(timeLimitFor(ex('a', 'open')), null)
})

test('points reward speed and streaks', () => {
  assert.equal(scoreAnswer({ correct: false, elapsedMs: 0, limitMs: 20_000, combo: 0 }), 0)
  assert.equal(scoreAnswer({ correct: true, elapsedMs: 0, limitMs: 20_000, combo: 1 }), POINTS.correct + POINTS.maxSpeedBonus)
  assert.equal(scoreAnswer({ correct: true, elapsedMs: 20_000, limitMs: 20_000, combo: 1 }), POINTS.correct)
  assert.equal(scoreAnswer({ correct: true, elapsedMs: 10_000, limitMs: 20_000, combo: 3 }), 100 + 25 + 40)
  assert.equal(scoreAnswer({ correct: true, elapsedMs: null, limitMs: null, combo: 5, explanation: true }), POINTS.explanation)
})

test('summary uses the course-map words', () => {
  const answers = (n, of) => Array.from({ length: of }, (_, i) => ({ correct: i < n, points: i < n ? 100 : 0 }))
  assert.deepEqual(summarize(answers(5, 5)), { score: 500, correct: 5, total: 5, mastery: 'dominio' })
  assert.equal(summarize(answers(3, 5)).mastery, 'proceso')
  assert.equal(summarize(answers(2, 5)).mastery, 'refuerzo')
})

test('typed answers ignore accents, case, punctuation and number spelling', async () => {
  const { isTypedAnswerRight } = await import('./challenge.js')
  const item = { type: 'typed', answer: 'aceleracion' }
  assert.ok(isTypedAnswerRight('Aceleración.', item))
  assert.ok(isTypedAnswerRight('  aceleracion ', item))
  assert.ok(!isTypedAnswerRight('velocidad', item))
  assert.ok(!isTypedAnswerRight('', item))
  assert.ok(isTypedAnswerRight('3', { type: 'typed', answer: 'tres' }))
  assert.ok(isTypedAnswerRight('doce', { type: 'typed', answer: '12' }))
  assert.ok(isTypedAnswerRight('cpu', { type: 'typed', answer: 'procesador', alternatives: ['CPU'] }))
})

test('a round practices the five techniques in order', async () => {
  const { planRound, TECHNIQUE_ORDER } = await import('./challenge.js')
  const bank = [
    ex('c1', 'choice'), ex('c2', 'choice'), ex('t1', 'typed'),
    ex('f1', 'choice', { technique: 'detectar' }),
    ex('m1', 'match'), ex('o1', 'open'),
  ]
  const round = planRound(bank, { random: () => 0.5 })
  assert.deepEqual(round.map((slot) => slot.technique), TECHNIQUE_ORDER)
  assert.equal(round[2].exercise.id, 'f1')
  assert.equal(round[3].exercise.id, 'm1')
  assert.equal(round[4].exercise.id, 'o1')
  assert.equal(new Set(round.map((slot) => slot.exercise.id)).size, 5)
})

test('AI rounds: an error question is recognized by its wording; missing slots fall back to recall', async () => {
  const { isErrorSpotting, planRound } = await import('./challenge.js')
  assert.ok(isErrorSpotting(ex('a', 'choice', { prompt: '¿Cuál de estas afirmaciones es falsa?' })))
  assert.ok(!isErrorSpotting(ex('b', 'choice', { prompt: '¿Cuál es la capital?' })))
  const round = planRound([ex('c1', 'choice'), ex('c2', 'choice'), ex('c3', 'typed'), ex('c4', 'choice'), ex('o', 'open')])
  assert.deepEqual(round.map((slot) => slot.technique), ['recuperar', 'calibrar', 'recuperar', 'recuperar', 'explicar'])
})

test('calibration: sure and right, or unsure and wrong', async () => {
  const { isCalibrated, summarizeSkills } = await import('./challenge.js')
  assert.ok(isCalibrated({ sure: true, correct: true }))
  assert.ok(isCalibrated({ sure: false, correct: false }))
  assert.ok(!isCalibrated({ sure: true, correct: false }))
  const skills = summarizeSkills([
    { technique: 'recuperar', answer: { correct: true } },
    { technique: 'calibrar', answer: { correct: false, sure: false } },
    { technique: 'detectar', answer: { correct: false } },
    { technique: 'explicar', answer: { correct: false, value: { verdict: 'skipped' } } },
  ])
  assert.deepEqual(skills.map((row) => row.handled), [true, true, false, null])
  assert.equal(skills[2].skill, 'Detectar errores')
})
