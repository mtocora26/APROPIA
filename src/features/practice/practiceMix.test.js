import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ENGLISH_TENSES } from '../../content/courses/english-tenses/index.js'
import { buildPractice, lessonExercises } from './practiceMix.js'

const exercise = (id, from, type = 'choice') => ({ id, from, type })
const COURSE = {
  modules: [
    { id: 'm1', lessons: [{ id: 'a', exercises: [exercise('a1'), exercise('a2')] }, { id: 'b', exercises: [exercise('b1')] }], reviewExercises: [exercise('r1', 'a')] },
    { id: 'm2', lessons: [{ id: 'c', exercises: [exercise('c1'), exercise('c2')] }] },
  ],
}
const NOT_RANDOM = { random: () => 0.5 }

test('only draws from the chosen lessons and takes turns between lessons', () => {
  const picked = buildPractice(COURSE, ['a', 'b'], 2, NOT_RANDOM).map((item) => item.id)

  assert.equal(picked.length, 2)
  assert.ok(picked.every((id) => ['a1', 'a2', 'r1', 'b1'].includes(id)))
  assert.ok(picked.includes('b1'))
})

test('stops at the available exercises', () => {
  assert.equal(buildPractice(COURSE, ['a', 'b', 'c'], 30).length, 6)
  assert.equal(buildPractice(COURSE, [], 10).length, 0)
})

const WITH_READING = {
  modules: [
    {
      id: 'm',
      lessons: [
        { id: 'grammar', exercises: [exercise('g1')] },
        { id: 'story', reading: true, exercises: [exercise('story-q1'), exercise('story-q2')] },
      ],
      reviewExercises: [exercise('r-grammar', 'grammar'), exercise('r-story', 'story')],
    },
  ],
}

test('a reading lesson gives its review exercises, never its text-bound questions', () => {
  const [module] = WITH_READING.modules
  const story = module.lessons[1]

  assert.deepEqual(lessonExercises(module, story).map((item) => item.id), ['r-story'])
  for (let i = 0; i < 20; i++) {
    const ids = buildPractice(WITH_READING, ['grammar', 'story'], 30).map((item) => item.id)
    assert.ok(!ids.includes('story-q1') && !ids.includes('story-q2'))
    assert.ok(ids.includes('r-story'))
  }
})

test('writing exercises only come in when asked for', () => {
  const course = {
    modules: [
      {
        id: 'm',
        lessons: [{ id: 'a', exercises: [exercise('a-choice'), exercise('a-typed', undefined, 'typed'), exercise('a-open', undefined, 'open')] }],
        reviewExercises: [exercise('r-choice', 'a')],
        writingExercises: [exercise('w-open', 'a', 'open')],
      },
    ],
  }
  const ids = (options) => buildPractice(course, ['a'], 30, options).map((item) => item.id).sort()

  assert.deepEqual(ids({}), ['a-choice', 'r-choice'])
  assert.deepEqual(ids({ writing: true }), ['a-choice', 'a-open', 'a-typed', 'r-choice', 'w-open'])
})

// Palabras que delatan una pregunta que necesita ver el texto, la imagen o el ejemplo de la lección.
const NEEDS_CONTEXT = /\b(en el texto|el texto|la lectura|la historia|el cuento|en el ejemplo|el ejemplo|el di[aá]logo anterior)\b/i

test('English practice never serves a question that depends on a text that is not on screen', () => {
  const lessons = ENGLISH_TENSES.modules.flatMap((module) => module.lessons.map((lesson) => ({ module, lesson })))
  const readings = lessons.filter(({ lesson }) => lesson.reading)

  assert.equal(readings.length, 4)
  for (const { lesson } of readings) {
    assert.ok(lesson.theory.some((block) => block.type === 'text' && block.text.length > 200), `${lesson.id} should carry its text`)
  }

  for (const { module, lesson } of lessons) {
    const own = new Set(lesson.exercises.map((item) => item.id))
    for (const item of lessonExercises(module, lesson, { writing: true })) {
      assert.ok(!(lesson.reading && own.has(item.id)), `${item.id} belongs to a reading lesson`)
      assert.ok(!NEEDS_CONTEXT.test(item.prompt), `${item.id}: «${item.prompt}»`)
    }
  }
})
