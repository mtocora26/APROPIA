/**
 * Review of mistakes and the teacher's error board.
 *
 *   - `missedQuestions`: the questions answered wrong on the first try, to repeat them writing the answer.
 *   - `sameAnswer`: compares what was typed with the right answer (case, spaces, final dot and apostrophes do not matter).
 *   - `boardQuestion`: turns a row of the board ("what she said / better / why") into a "corrige-el-error" question.
 */

import { words } from './question.js'

/** Unique questions failed on a first attempt, in the order they were missed. */
export function missedQuestions(results, bank) {
  const ids = []
  for (const result of results) if (!result.ok && !result.repeticion && !ids.includes(result.id)) ids.push(result.id)
  return ids.map((id) => bank.find((question) => question.id === id)).filter(Boolean)
}

function plain(text) {
  return words(String(text ?? '').replace(/[’‘`]/g, "'")).join(' ').replace(/[.!?]+$/, '').toLowerCase()
}

export function sameAnswer(typed, right) {
  return plain(typed) !== '' && plain(typed) === plain(right)
}

/** Word(s) of what was said that the fix removes; if the fix only adds a word, the word where they first differ. */
export function mistakeWords(said, better) {
  const said1 = words(said)
  const better1 = words(better).map((word) => plain(word))
  const removed = said1.filter((word) => !better1.includes(plain(word)))
  if (removed.length > 0) return removed.join(' ')
  let at = 0
  while (at < said1.length && at < better1.length && plain(said1[at]) === better1[at]) at += 1
  return said1[Math.min(at, said1.length - 1)] ?? ''
}

/** @returns the question `g5-s01`, `g5-s02`... for a board row, or throws a TypeError saying what is missing */
export function boardQuestion({ dijo, mejor, motivo, en, es }, index, juego = 'corrige-el-error') {
  const text = (value) => String(value ?? '').trim()
  if (!text(dijo) || !text(mejor)) throw new TypeError('Escribe lo que dijo y la frase mejor.')
  if (plain(dijo) === plain(mejor)) throw new TypeError('Las dos frases son iguales.')
  if (!text(motivo)) throw new TypeError('Elige el tipo de error.')
  if (!text(en) || !text(es)) throw new TypeError('Escribe el porqué en inglés y en español.')
  return {
    id: `g5-s${String(index + 1).padStart(2, '0')}`,
    juego,
    tipo: 'corregir',
    enunciado: text(dijo),
    error: mistakeWords(dijo, mejor),
    correccion: text(mejor),
    respuesta: text(mejor),
    motivo,
    etiqueta: motivo,
    explicacion: { en: text(en), es: text(es) },
  }
}
