// Food and drinks vocabulary, clues written in English. Game "comida" (no photos).

/** [word, clue] */
const PAIRS = [
  ['banana', 'It is yellow and long. You peel it.'],
  ['milk', 'It is white. You drink it.'],
  ['pizza', 'It is round. It has cheese and tomato.'],
  ['rice', 'It is small and white. People eat it with beans.'],
  ['soup', 'It is hot. You eat it with a spoon.'],
  ['coffee', 'It is a hot, dark drink.'],
  ['salad', 'It is cold. It has lettuce and tomato.'],
  ['eggs', 'Chickens give us this food.'],
]

export const COMIDA = PAIRS.map(([word, clue], index) => ({
  id: `g5-${String(index + 1).padStart(3, '0')}`,
  juego: 'comida',
  revela: word,
  enunciado: clue,
  respuesta: word,
  etiqueta: `vocab-${word}`,
  explicacion: `${clue} → ${word}`,
}))

export const COMIDA_ETIQUETAS = Object.fromEntries(PAIRS.map(([word]) => [`vocab-${word}`, `Vocabulario: ${word}`]))
