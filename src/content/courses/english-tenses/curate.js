import { lightenWriting } from './lightenWriting.js'
import { pictureFor } from './pictureBank.js'
import { sceneExercises } from './sceneExercises.js'

const MAX_PER_LESSON = 8

// Elige `limit` ejercicios repartiendo los tipos (sin 10 seguidos del mismo) y respeta el orden original.
function pickVaried(exercises, limit) {
  if (exercises.length <= limit) return exercises

  const byType = new Map()
  exercises.forEach((exercise) => {
    byType.set(exercise.type, [...(byType.get(exercise.type) ?? []), exercise])
  })

  const chosen = new Set()
  while (chosen.size < limit) {
    for (const group of byType.values()) {
      const next = group.shift()
      if (next && chosen.size < limit) chosen.add(next)
    }
  }
  return exercises.filter((exercise) => chosen.has(exercise))
}

// Sesiones cortas: máximo 8 ejercicios por lección y un solo «open» por módulo (en la última lección).
// Si la lección tiene una escena (imagen + frase), abre con «une las imágenes» y cierra con «¿qué frase
// describe la imagen?» dentro de los mismos 8.
function shorten(module) {
  const lastIndex = module.lessons.length - 1
  const lessons = module.lessons.map((lesson, index) => {
    const exercises = lesson.exercises.filter((item) => item.type !== 'open' || index === lastIndex)
    const { first, last } = sceneExercises(lesson)
    const room = MAX_PER_LESSON - first.length - last.length
    return { ...lesson, exercises: [...first, ...pickVaried(exercises, room), ...last] }
  })
  return { ...module, lessons }
}

const withPicture = (exercise, picture) => (picture ? { ...exercise, picture } : exercise)

function illustrate(module) {
  const lessons = module.lessons.map((lesson) => {
    let previous = null
    const exercises = lesson.exercises.map((exercise) => {
      if (exercise.picture || exercise.type === 'open') {
        previous = exercise.picture ?? null
        return exercise
      }
      const picture = pictureFor(exercise.sentence, exercise.prompt)
      // Sin repetir la misma imagen en ejercicios seguidos.
      const shown = picture && picture !== previous ? picture : null
      previous = shown
      return withPicture(exercise, shown)
    })
    return { ...lesson, exercises }
  })

  // El repaso sale mezclado, así que no hay «seguidos» que evitar.
  const illustrateAlone = (exercise) =>
    exercise.picture || exercise.type === 'open' ? exercise : withPicture(exercise, pictureFor(exercise.sentence, exercise.prompt))
  const reviewExercises = module.reviewExercises?.map(illustrateAlone)

  return { ...module, lessons, ...(reviewExercises && { reviewExercises }) }
}

/** Menos escritura, sesiones cortas y apoyo visual. */
export const curateForAttention = (module) => illustrate(shorten(lightenWriting(module)))
