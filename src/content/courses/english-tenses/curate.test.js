import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { isEmojiOnly } from '../../../ui/emoji.js'
import { ENGLISH_TENSES } from './index.js'
import { openMojiName } from './pictureBank.js'
import { usedEmoji } from './usedEmoji.js'

const modules = ENGLISH_TENSES.modules
const isWriting = (exercise) => exercise.type === 'typed' || exercise.type === 'open'

test('lessons are short and ask for little writing', () => {
  for (const module of modules) {
    module.lessons.forEach((lesson, index) => {
      assert.ok(lesson.exercises.length <= 8, `${lesson.id} has ${lesson.exercises.length} exercises`)
      assert.ok(lesson.exercises.filter((item) => item.type === 'typed').length <= 1, `${lesson.id}: more than one typed`)
      if (index < module.lessons.length - 1) {
        assert.ok(!lesson.exercises.some((item) => item.type === 'open'), `${lesson.id}: free writing before the last lesson`)
      }
    })
  }
})

test('the automatic review has nothing to write; free writing is kept apart', () => {
  for (const module of modules) {
    for (const exercise of module.reviewExercises) {
      assert.ok(!isWriting(exercise), `${module.id}/${exercise.id} is a writing exercise in the review`)
    }
    for (const exercise of module.writingExercises ?? []) {
      assert.ok(module.lessons.some((lesson) => lesson.id === exercise.from), exercise.id)
    }
  }
  assert.ok(modules.some((module) => module.writingExercises?.length > 0), 'the free writing was dropped, not kept')
})

test('every reading lesson keeps at least two review exercises that stand on their own', () => {
  for (const module of modules) {
    for (const lesson of module.lessons.filter((item) => item.reading)) {
      const own = module.reviewExercises.filter((exercise) => exercise.from === lesson.id)
      assert.ok(own.length >= 3, `${lesson.id} has ${own.length} review exercises`)
    }
  }
})

test('answers never repeat as options, and a picture option cannot be answered by two images', () => {
  for (const module of modules) {
    const all = [...module.lessons.flatMap((lesson) => lesson.exercises), ...module.reviewExercises]
    for (const exercise of all.filter((item) => item.type === 'choice')) {
      const meanings = exercise.options.map((option) => option.toLowerCase().replace(/n't\b/g, ' not'))
      assert.equal(new Set(meanings).size, meanings.length, `${exercise.id}: ${exercise.options.join(' / ')}`)
    }
    for (const exercise of all.filter((item) => item.type === 'match')) {
      const pictures = exercise.pairs.map(([left]) => left).filter(isEmojiOnly)
      assert.equal(new Set(pictures).size, pictures.length, `${exercise.id}: repeated picture`)
    }
  }
})

test('every emoji the course draws has its OpenMoji file (run: npm run openmoji)', () => {
  const folder = fileURLToPath(new URL('../../../../public/img/openmoji/', import.meta.url))
  const missing = usedEmoji().filter((emoji) => !existsSync(`${folder}${openMojiName(emoji)}.svg`))

  assert.deepEqual(missing, [])
})
