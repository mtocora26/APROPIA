/**
 * Una sesión de práctica: rondas de N preguntas, las falladas vuelven al final
 * de la ronda (una sola vez) y cada intento queda registrado.
 *
 *   Result { id, etiqueta, etiquetas, ok, elegida, correcta, repeticion, quien, nivel, hora }
 *
 * `hora` = ISO time of the answer (the error log shows what was chosen, the right one, the etiqueta and the time).
 *
 * `nivel` = nivel de la pregunta (1 o 2) si la tiene.
 * `quien` = nombre de quien respondió ("" si respondió la clase en conjunto).
 *
 * `etiquetas` = la etiqueta de la pregunta más las de `tambien` (opcional), para
 * medir una misma respuesta por dos temas (p. ej. por auxiliar y por persona).
 *
 * `repeticion` marca el segundo intento de una pregunta fallada: se guarda pero
 * no cuenta para el porcentaje del resumen.
 *
 * Las opciones de cada pregunta (`state.layouts`) se arman al empezar la ronda: la respuesta
 * correcta se reparte por igual entre las casillas y no repite casilla seguida (`planPositions`).
 *
 * Todo es puro: cada función devuelve un estado nuevo. `random` se puede inyectar.
 */

import { isCorrect } from './question.js'

export const DEFAULT_ROUND_SIZE = 6

export function shuffle(items, random = Math.random) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/**
 * @param {object[]} bank preguntas del juego
 * @param {{roundSize?: number, ordenado?: boolean, balance?: boolean, random?: () => number}} [options]
 *   `ordenado`: respeta el orden del banco (diálogos con escenas) en vez de sortear.
 *   `balance`: arma las opciones de cada pregunta con la respuesta repartida por casillas (juegos de elegir).
 *   `retry`: false = una pregunta fallada no vuelve al final de la ronda (no se repite ningún ejercicio).
 */
export function createSession(bank, { roundSize = DEFAULT_ROUND_SIZE, ordenado = false, balance = false, retry = true, random = Math.random } = {}) {
  if (!Array.isArray(bank) || bank.length === 0) throw new TypeError('El banco no tiene preguntas')
  return nextRound({ bank, roundSize, ordenado, balance, retry, seen: [], queue: [], layouts: {}, retried: [], results: [], round: 0 }, random)
}

export function current(state) {
  return state.queue[0] ?? null
}

export function isRoundDone(state) {
  return state.queue.length === 0
}

/** Questions of the bank not yet used in a round. */
export function remaining(state) {
  return state.bank.filter((question) => !state.seen.includes(question.id))
}

export function hasMoreRounds(state) {
  return remaining(state).length > 0
}

/** Starts the next round with unseen questions; when the bank is used up, starts over. */
export function nextRound(state, random = Math.random) {
  const unseen = remaining(state)
  const pool = unseen.length > 0 ? unseen : state.bank
  const seen = unseen.length > 0 ? state.seen : []
  const picked = state.ordenado ? pool.slice(0, state.roundSize) : shuffle(pool, random).slice(0, state.roundSize)
  return {
    ...state,
    seen: [...seen, ...picked.map((question) => question.id)],
    queue: picked,
    layouts: state.balance ? layoutQueue(picked, state.bank, { random }) : {},
    retried: [],
    round: state.round + 1,
  }
}

/** Records the answer (given by `quien`) to the current question; a miss goes to the end of the round once. */
export function answer(state, chosen, quien = '', random = Math.random) {
  const question = current(state)
  if (!question) return state
  const ok = isCorrect(question, chosen)
  const repeticion = state.retried.includes(question.id)
  const result = { id: question.id, etiqueta: question.etiqueta, etiquetas: [question.etiqueta, ...(question.tambien ?? [])], ok, elegida: String(chosen ?? ''), correcta: question.respuesta, repeticion, quien, nivel: question.nivel ?? null, hora: new Date().toISOString() }
  const requeue = state.retry !== false && !ok && !repeticion
  // The retry shows the options in a different order, with the answer in another slot.
  const before = state.layouts?.[question.id]?.indexOf(question.respuesta) ?? -1
  const layouts = requeue && state.balance ? { ...state.layouts, ...layoutQueue([question], state.bank, { previous: before, random }) } : state.layouts
  return {
    ...state,
    layouts,
    results: [...state.results, result],
    queue: requeue ? [...state.queue.slice(1), question] : state.queue.slice(1),
    retried: requeue ? [...state.retried, question.id] : state.retried,
  }
}

/** Correct answers in a row at the end (first attempts and repeats alike). */
export function streak(state) {
  let count = 0
  for (let i = state.results.length - 1; i >= 0 && state.results[i].ok; i -= 1) count += 1
  return count
}

/** Wrong options for a question: its own, or other answers of the bank ("unir"), in random order. */
function distractorsFor(question, bank, count, random) {
  const pool = question.opciones
    ? question.opciones.filter((option) => option !== question.respuesta)
    : [...new Set(bank.filter((item) => item.respuesta !== question.respuesta).map((item) => item.respuesta))]
  const wrong = shuffle(pool, random)
  return question.opciones ? wrong : wrong.slice(0, count - 1)
}

/** How many buttons a question shows. */
export function optionCount(question, bank, count = 4) {
  return question.opciones ? question.opciones.length : Math.min(count, new Set(bank.map((item) => item.respuesta)).size)
}

/** Options to show: the question's own, or its answer plus others from the bank ("unir"). Random position. */
export function optionsFor(question, bank, { count = 4, random = Math.random } = {}) {
  return shuffle([question.respuesta, ...distractorsFor(question, bank, count, random)], random)
}

/**
 * Where the right answer goes for each question of a round, so it does not feel
 * predictable: every slot is used about the same number of times, and the same
 * slot never comes twice in a row (with only 2 options it may repeat once, to avoid a fixed A, B, A, B).
 *
 * @param {number[]} counts how many options each question has, in order
 * @param {{previous?: number, random?: () => number}} [options] `previous` = slot of the question just before
 * @returns {number[]} 0-based slot per question
 */
export function planPositions(counts, { previous = -1, random = Math.random } = {}) {
  const used = new Map()
  let last = previous
  let run = previous >= 0 ? 1 : 0
  return counts.map((count) => {
    const slots = Array.from({ length: count }, (_, i) => i)
    // With 2 options a ban on repeats would make a fixed A, B, A, B: there a slot may repeat once.
    const mayRepeat = count === 2 && run < 2
    const pool = mayRepeat ? slots : slots.filter((slot) => slot !== last)
    const open = pool.length > 0 ? pool : slots
    const least = Math.min(...open.map((slot) => used.get(slot) ?? 0))
    const slack = count === 2 ? 1 : 0
    const candidates = open.filter((slot) => (used.get(slot) ?? 0) <= least + slack)
    const pick = candidates[Math.floor(random() * candidates.length)]
    used.set(pick, (used.get(pick) ?? 0) + 1)
    run = pick === last ? run + 1 : 1
    last = pick
    return pick
  })
}

/** The options of a question with the right answer at `position` and the wrong ones shuffled around it. */
export function optionsAt(question, bank, position, { count = 4, random = Math.random } = {}) {
  const wrong = distractorsFor(question, bank, count, random)
  const at = Math.min(position, wrong.length)
  return [...wrong.slice(0, at), question.respuesta, ...wrong.slice(at)]
}

/** Options for every question of a queue, balanced as `planPositions` says. Returns `{[id]: options[]}`. */
function layoutQueue(queue, bank, { previous = -1, random = Math.random } = {}) {
  // Pairs and word order have no buttons to balance.
  const choices = queue.filter((question) => !question.pares && question.tipo !== 'ordenar')
  const positions = planPositions(choices.map((question) => optionCount(question, bank)), { previous, random })
  return Object.fromEntries(choices.map((question, i) => [question.id, optionsAt(question, bank, positions[i], { random })]))
}
