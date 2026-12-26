import assert from 'node:assert/strict'
import { test } from 'node:test'
import { SABER } from '../../content/saber/index.js'
import { startMode } from './modes.js'
import { applyAnswers, dueQuestionIds, REVIEW_BATCH } from './review.js'

const NOW = Date.parse('2026-12-26T12:00:00Z')
const DAY = 86_400_000
const answer = (questionId, correct, timeMs = 1000) => ({ questionId, module: 'RC', correct, timeMs, targetMs: 5000, answeredAt: new Date(NOW).toISOString() })

test('lo acertado vuelve al día siguiente o después; el fallo, de inmediato', () => {
  const state = applyAnswers({}, [answer('a', true), answer('b', true, 9000), answer('c', false)], NOW)
  assert.deepEqual(dueQuestionIds(state, null, NOW), ['c'])
  assert.deepEqual(dueQuestionIds(state, null, NOW + DAY).sort(), ['b', 'c'])
  assert.equal(dueQuestionIds(state, null, NOW + 3 * DAY).length, 3)
})

test('lo guardado antes con un solo acierto ya no sale antes de su plazo', () => {
  const old = { a: { questionId: 'a', module: 'RC', box: 1, dueForReview: true, nextDueAt: new Date(NOW + 3 * DAY).toISOString() } }
  assert.deepEqual(dueQuestionIds(old, null, NOW), [])
})

test('una plantilla se repasa como una sola entrada y con un caso nuevo', () => {
  const { questions } = startMode(SABER, 'training', { moduleId: 'RC', topic: 'porcentajes', variants: true })
  const [first] = questions
  const state = applyAnswers({}, [answer(first.id, false)], NOW)
  const [key] = dueQuestionIds(state, null, NOW)
  assert.equal(key, first.id.split(':').slice(0, 4).join(':'))
  const seen = new Set()
  for (let i = 0; i < 20; i += 1) {
    const q = SABER.reviewQuestion(key)
    assert.ok(q.id.startsWith(`${key}:`))
    seen.add(q.id)
  }
  assert.ok(seen.size > 1)
  // Acertar el caso nuevo actualiza la misma entrada.
  const next = applyAnswers(state, [answer(`${key}:zz`, true)], NOW)
  assert.deepEqual(Object.keys(next), [key])
  assert.deepEqual(dueQuestionIds(next, null, NOW), [])
})

test('las entradas viejas con semilla se juntan por plantilla y mandan las más recientes', () => {
  const entry = (questionId, lastSeenAt, box) => ({ questionId, module: 'RC', box, wrongCount: 1, dueForReview: box === 0, nextDueAt: new Date(NOW + DAY).toISOString(), lastSeenAt })
  const state = { x: entry('VAR:RC:t:p:1', '2026-12-01', 0), y: entry('VAR:RC:t:p:2', '2026-12-20', 2) }
  assert.deepEqual(dueQuestionIds(state, null, NOW), [])
})

test('el repaso trae una tanda con las de más prioridad', () => {
  const ids = SABER.officialOf('RC').map((q) => q.id).slice(0, REVIEW_BATCH + 5)
  const session = startMode(SABER, 'review', { dueIds: ids })
  assert.equal(session.questions.length, REVIEW_BATCH)
  assert.deepEqual(session.questions.map((q) => q.id).sort(), ids.slice(0, REVIEW_BATCH).sort())
})
