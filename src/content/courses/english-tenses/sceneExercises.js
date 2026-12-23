// Ejercicios visuales a partir de las escenas de la teoría (imagen + frase): cero escritura y
// la frase correcta sale del mismo cuadro que el estudiante acaba de ver.
const MIN_ITEMS = 3
const MAX_ITEMS = 4

function hash(text) {
  return [...text].reduce((total, char) => (total * 31 + char.codePointAt(0)) >>> 0, 7)
}

/** Items of the lesson's first scene with a distinct picture and sentence (a repeated picture would make two answers possible). */
function sceneItems(lesson) {
  const scene = lesson.theory.find((block) => block.type === 'scene')
  if (!scene) return []

  const seen = new Set()
  const items = scene.items.filter((item) => {
    if (seen.has(item.emoji) || seen.has(item.text)) return false
    seen.add(item.emoji)
    seen.add(item.text)
    return true
  })
  return items.length >= MIN_ITEMS ? items.slice(0, MAX_ITEMS) : []
}

/**
 * Two exercises for a lesson that has a scene: match every picture with its sentence (first) and
 * pick the sentence for one picture (last). Empty if the lesson has no usable scene.
 */
export function sceneExercises(lesson) {
  const items = sceneItems(lesson)
  if (items.length === 0) return { first: [], last: [] }

  const target = items[hash(lesson.id) % items.length]
  const match = {
    id: `${lesson.id}-escena-une`,
    type: 'match',
    prompt: 'Une cada imagen con su frase.',
    pairs: items.map((item) => [item.emoji, item.text]),
  }
  const choose = {
    id: `${lesson.id}-escena-elige`,
    type: 'choice',
    picture: target.emoji,
    prompt: 'Mira la imagen. ¿Qué frase la describe?',
    options: items.map((item) => item.text),
    answer: target.text,
    explanation: target.translation ? `${target.text} = ${target.translation}` : undefined,
  }

  return { first: [match], last: [choose] }
}
