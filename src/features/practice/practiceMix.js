import { sampleReview } from '../../domain/course.js'

export const PRACTICE_SIZES = Object.freeze([10, 20, 30])

const WRITING_TYPES = new Set(['typed', 'open'])

/** Exercises where the student has to write (a word or free text) instead of choosing or tapping. */
export const isWriting = (exercise) => WRITING_TYPES.has(exercise.type)

/**
 * Exercises of one lesson that make sense on their own: its own plus the alternate
 * ones the module keeps for its review, so a practice does not repeat only what
 * was already done.
 *
 * - A reading lesson contributes only its review exercises: its own questions are
 *   about a text that is not on screen here («¿Qué hacía Sarah junto a la ventana?»).
 * - Writing exercises are left out unless `writing` is true.
 */
export function lessonExercises(module, lesson, { writing = false } = {}) {
  const own = lesson.reading ? [] : lesson.exercises
  const review = (module.reviewExercises ?? []).filter((exercise) => exercise.from === lesson.id)
  const free = writing ? (module.writingExercises ?? []).filter((exercise) => exercise.from === lesson.id) : []
  const pool = [...own, ...review, ...free]

  return writing ? pool : pool.filter((exercise) => !isWriting(exercise))
}

/**
 * A free practice set from the chosen lessons; nothing is read from or saved to progress.
 *
 * @param {object} course
 * @param {string[]} lessonIds
 * @param {number} size
 * @param {{ random?: () => number, writing?: boolean }} [options]
 */
export function buildPractice(course, lessonIds, size, { random = Math.random, writing = false } = {}) {
  const groups = course.modules.flatMap((module) =>
    module.lessons
      .filter((lesson) => lessonIds.includes(lesson.id))
      .map((lesson) => lessonExercises(module, lesson, { writing })),
  )

  return sampleReview(groups, size, random)
}
