import assert from 'node:assert/strict'
import test from 'node:test'
import { B1_WEEKS } from '../../content/english/route-b1.js'
import { weekProgress } from './route.js'

test('diez semanas con preguntas únicas y una sola respuesta en las opciones', () => {
  assert.deepEqual(B1_WEEKS.map((week) => week.n), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  const questions = B1_WEEKS.flatMap((week) => week.questions)
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length)
  for (const q of questions) {
    assert.equal(new Set(q.options).size, 3, q.id)
    assert.equal(q.options.filter((option) => option === q.answer).length, 1, q.id)
    assert.ok(q.prompt.includes('___') && q.why, q.id)
  }
  for (const week of B1_WEEKS) assert.ok(week.theory.length && week.speak.length, week.title)
})

test('dominada: todas respondidas y 80 % al primer intento', () => {
  const week = B1_WEEKS[0]
  const answers = (wrong, count = week.questions.length) => Object.fromEntries(week.questions.slice(0, count).map((q, i) => [q.id, i >= wrong]))
  assert.equal(weekProgress(week, answers(0, 5)).mastered, false)
  assert.equal(weekProgress(week, answers(1)).mastered, true)
  assert.equal(weekProgress(week, answers(2)).mastered, false)
})
