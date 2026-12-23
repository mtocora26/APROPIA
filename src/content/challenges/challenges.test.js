import assert from 'node:assert/strict'
import test from 'node:test'
import { isErrorSpotting, isExplanation, isQuickExercise, pickQuestions, planRound, TECHNIQUE_ORDER } from '../../core/challenge/challenge.js'
import { validateCourse } from '../../domain/course.js'
import { PREPARED_CHALLENGES } from './prepared.js'
import { BANK_TOPICS } from './index.js'

// The Reto is played cold: a question cannot lean on a lesson the visitor never saw.
const NEEDS_CONTEXT = /\b(el|los|del) ejemplo\b|según (los|tus|el|la) (apuntes|texto|lección|material)|como (vimos|viste)|en la lección|anterior/i

const asCourse = (topic) => ({
  id: topic.id,
  title: topic.title,
  language: topic.language,
  level: 'Reto',
  modules: [{ id: `${topic.id}-m`, title: topic.title, lessons: [{ id: `${topic.id}-l`, title: topic.title, theory: [], exercises: topic.questions }] }],
})

for (const topic of PREPARED_CHALLENGES) {
  test(`${topic.id}: a prepared round is valid and plays five questions`, () => {
    validateCourse(asCourse(topic))
    assert.equal(planRound(topic.questions).length, 5)
    assert.ok(isExplanation(topic.questions.at(-1)))
  })
}

for (const topic of BANK_TOPICS) {
  test(`${topic.id}: every question follows the content rules`, () => {
    validateCourse(asCourse(topic))
  })

  test(`${topic.id}: enough questions for varied rounds, none needing context`, () => {
    assert.ok(topic.questions.filter(isQuickExercise).length >= 8, 'at least 8 quick questions')
    assert.ok(topic.questions.filter(isExplanation).length >= 2, 'at least 2 explanations')
    for (const question of topic.questions) {
      const text = [question.prompt, question.sentence].filter(Boolean).join(' ')
      assert.doesNotMatch(text, NEEDS_CONTEXT, `${question.id} needs context`)
    }
    const round = pickQuestions([topic.questions])
    assert.equal(round.length, 5)
    assert.ok(isExplanation(round.at(-1)))
  })

  test(`${topic.id}: a round covers the five techniques`, () => {
    assert.ok(topic.questions.filter(isErrorSpotting).length >= 2, 'at least 2 «encuentra el error»')
    for (const question of topic.questions.filter(isErrorSpotting)) {
      assert.ok(question.options.includes(question.answer), `${question.id} answer is one of the options`)
    }
    for (let i = 0; i < 20; i += 1) {
      assert.deepEqual(planRound(topic.questions).map((slot) => slot.technique), [...TECHNIQUE_ORDER])
    }
  })
}
