/**
 * Arcade engine, layer 1: the exercise bank. One bank per class (JSON from the class note).
 * The bank only says what is asked; the mechanic says how it is played and the skin how it looks.
 *
 *   Exercise {
 *     id:          "bd-r1-01", unique in the bank
 *     ronda:       "reconocer" | "construir" | "producir" (difficulty grows in that order)
 *     frase:       what is shown or heard, in English ("I was tired, ___ I went to bed early.")
 *     frase_es:    its simple Spanish translation (required in class banks; adapted old banks may lack it)
 *     opciones:    2 to 4 answers to choose from (not in "producir": the student says it)
 *     respuesta:   the right answer; in "producir", the model sentence
 *     porque:      {en, es} why, in one short sentence, no theory (old banks may bring only es)
 *     etiqueta:    topic measured ("because")
 *     instruccion: {en, es} optional, overrides the mechanic's default ("Choose one."); like `porque`, only es in Spanish-only games
 *     pista:       {en, es} optional hint
 *     imagen:      optional icon of the class slides (src/ui/aplika-icons.js)
 *     nivel:       optional 1 | 2, support inside the round (1 = more help)
 *     sobra:       only in the "ordena" mechanic: the piece that does not go (it must be one of `opciones`)
 *   }
 *
 * In the "ordena" mechanic `opciones` are the pieces (2 to 6) and `respuesta` is the sentence they make
 * once the `sobra` piece is left out.
 */

export const ROUNDS = [
  { id: 'reconocer', en: 'Recognize', es: 'Reconocer' },
  { id: 'construir', en: 'Build', es: 'Construir' },
  { id: 'producir', en: 'Say it', es: 'Producir' },
]

export const ROUND_IDS = ROUNDS.map((round) => round.id)
export const MAX_OPTIONS = 4
export const MAX_PIECES = 6

function fail(exercise, message) {
  return new TypeError(`Ejercicio ${exercise?.id ?? '?'}: ${message}`)
}

const text = (value) => typeof value === 'string' && value.trim() !== ''

/** {en, es}; with `loose`, a text with only one of the two is accepted (adapted old banks). */
function isPair(value, loose) {
  if (typeof value !== 'object' || value === null) return false
  return loose ? text(value.en) || text(value.es) : text(value.en) && text(value.es)
}

/** Same sentence written twice: case, spaces, punctuation and apostrophes do not count. */
export function sameSentence(a, b) {
  const plain = (value) => String(value).toLowerCase().replace(/[’‘`]/g, "'").replace(/[^\p{L}\p{N}'_ ]/gu, ' ').replace(/\s+/g, ' ').trim()
  return plain(a) === plain(b)
}

/** Returns the exercise if valid; otherwise throws. `strict` = class bank: translation and both whys required. */
export function validateExercise(exercise, { strict = true, mecanica } = {}) {
  if (typeof exercise !== 'object' || exercise === null) throw fail(exercise, 'no es un objeto')
  for (const key of ['id', 'frase', 'respuesta', 'etiqueta']) {
    if (!text(exercise[key])) throw fail(exercise, `falta «${key}»`)
  }
  if (!ROUND_IDS.includes(exercise.ronda)) throw fail(exercise, `«ronda» debe ser ${ROUND_IDS.join(', ')}`)
  if (strict && !text(exercise.frase_es)) throw fail(exercise, 'falta «frase_es» (traducción simple)')
  if (!isPair(exercise.porque, !strict)) throw fail(exercise, '«porque» debe ser {en, es}')
  for (const key of ['instruccion', 'pista']) {
    if (exercise[key] !== undefined && !isPair(exercise[key], !strict)) throw fail(exercise, `«${key}» debe ser {en, es}`)
  }
  if (exercise.imagen !== undefined && !text(exercise.imagen)) throw fail(exercise, '«imagen» debe ser el nombre de un icono')
  if (exercise.nivel !== undefined && exercise.nivel !== 1 && exercise.nivel !== 2) throw fail(exercise, '«nivel» debe ser 1 o 2')

  if (exercise.ronda !== 'producir' || exercise.opciones !== undefined) {
    const options = exercise.opciones
    if (!Array.isArray(options) || options.some((option) => !text(option))) throw fail(exercise, '«opciones» debe ser una lista de textos')
    const max = mecanica === 'ordena' ? MAX_PIECES : MAX_OPTIONS
    if (options.length < 2 || options.length > max) throw fail(exercise, `lleva de 2 a ${max} opciones`)
    if (new Set(options).size !== options.length) throw fail(exercise, 'opciones repetidas')
    if (mecanica === 'ordena') {
      if (exercise.sobra !== undefined && !options.includes(exercise.sobra)) throw fail(exercise, '«sobra» no está en las piezas')
      const words = (value) => String(value).split(/\s+/).filter(Boolean).sort().join(' ')
      const used = options.filter((piece) => piece !== exercise.sobra).join(' ')
      if (words(used) !== words(exercise.respuesta)) throw fail(exercise, 'las piezas (sin la que sobra) no arman la respuesta')
    } else if (!options.includes(exercise.respuesta)) throw fail(exercise, 'la respuesta no está en las opciones')
  }
  return exercise
}

/** Validates a whole bank: every exercise, unique ids and no exercise repeated (same sentence and answer). */
export function validateBank(bank, options) {
  if (!Array.isArray(bank) || bank.length === 0) throw new TypeError('El banco no tiene ejercicios')
  const ids = new Set()
  bank.forEach((exercise, index) => {
    validateExercise(exercise, options)
    if (ids.has(exercise.id)) throw fail(exercise, 'id repetido')
    ids.add(exercise.id)
    const twin = bank.slice(0, index).find((other) => sameSentence(other.frase, exercise.frase) && sameSentence(other.respuesta, exercise.respuesta))
    if (twin) throw fail(exercise, `repite el ejercicio ${twin.id}`)
  })
  return bank
}
