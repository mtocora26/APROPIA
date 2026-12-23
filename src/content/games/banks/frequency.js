// Adverbs of frequency. Game "frecuencia".

/** Highest to lowest, with the usual percentage shown on the line. */
export const FREQUENCY_SCALE = [
  { word: 'always', percent: 100 },
  { word: 'usually', percent: 80 },
  { word: 'often', percent: 60 },
  { word: 'sometimes', percent: 30 },
  { word: 'never', percent: 0 },
]

export const FREQUENCY_SCALE_TAG = 'frecuencia-escala'

/** [sentence without the adverb, adverb, sentence with it, etiqueta] */
const ROWS = [
  ['She has coffee at 7:00', 'always', 'She always has coffee at 7:00', 'frecuencia-verbo'],
  ['They eat breakfast', 'never', 'They never eat breakfast', 'frecuencia-verbo'],
  ['He is late', 'usually', 'He is usually late', 'frecuencia-be'],
  ['I drink soda', 'sometimes', 'I sometimes drink soda', 'frecuencia-verbo'],
  ['My mother cooks fish', 'often', 'My mother often cooks fish', 'frecuencia-verbo'],
  ['We eat rice', 'always', 'We always eat rice', 'frecuencia-verbo'],
  ['She is hungry', 'always', 'She is always hungry', 'frecuencia-be'],
  ['I have dinner at 9:00', 'never', 'I never have dinner at 9:00', 'frecuencia-verbo'],
]

export const FRECUENCIA = ROWS.map(([enunciado, adverb, respuesta, etiqueta], index) => ({
  id: `g4-${String(index + 1).padStart(3, '0')}`,
  juego: 'frecuencia',
  enunciado,
  opciones: [adverb],
  respuesta,
  etiqueta,
  explicacion: etiqueta === 'frecuencia-be' ? 'Con be, el adverbio va después: is always.' : 'Con otros verbos, el adverbio va antes del verbo.',
}))

export const FREQUENCY_ETIQUETAS = {
  'frecuencia-escala': 'Frecuencia: orden de la escala',
  'frecuencia-verbo': 'Frecuencia: posición con verbo',
  'frecuencia-be': 'Frecuencia: posición con be',
}
