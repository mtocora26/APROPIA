/**
 * Arcade engine, layer 2 (the rules every mechanic shares). Turn-based, nothing in real time, no clock:
 * the tutor shares the screen, the students say the answer and the tutor picks it.
 *
 *   intro (the mascot presents the round) → ask → feedback → ask … → intro of the next round … → end
 *
 * - Three rounds in order (reconocer, construir, producir); empty rounds are left out.
 * - Each exercise appears once in the game; the order inside a round is shuffled.
 * - Actions: choose, judge (producir: the tutor marks what was said), hint, reveal, skip, advance, undo.
 * - Names are optional and only rotate turns; nothing about the students is saved.
 *
 * Pure: every function returns a new state. `random` can be injected.
 */

import { ROUND_IDS, sameSentence } from './bank.js'

const MAX_UNDO = 50

export function shuffle(items, random = Math.random) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** Options in a random order that does not always leave the answer first. */
function layout(exercise, random, keepOrder) {
  if (!exercise.opciones) return null
  return keepOrder ? [...exercise.opciones] : shuffle(exercise.opciones, random)
}

/** `keepOrder`: the options keep the order of the bank (fixed baskets: THEN is always on the left). */
export function createGame(bank, { players = [], random = Math.random, keepOrder = false, build = false } = {}) {
  if (!Array.isArray(bank) || bank.length === 0) throw new TypeError('El banco no tiene ejercicios')
  const rounds = ROUND_IDS.map((id) => ({ id, ids: shuffle(bank.filter((exercise) => exercise.ronda === id), random).map((exercise) => exercise.id) })).filter((round) => round.ids.length > 0)
  return {
    exercises: Object.fromEntries(bank.map((exercise) => [exercise.id, exercise])),
    layouts: Object.fromEntries(bank.map((exercise) => [exercise.id, layout(exercise, random, keepOrder)])),
    rounds,
    build,
    players: players.filter((name) => typeof name === 'string' && name.trim() !== ''),
    turn: 0,
    roundIndex: 0,
    pos: 0,
    phase: 'intro',
    hint: false,
    last: null,
    log: [],
    past: [],
  }
}

export function currentRound(state) {
  return state.rounds[state.roundIndex] ?? null
}

export function current(state) {
  if (state.phase === 'end' || state.phase === 'intro') return null
  const round = currentRound(state)
  return round ? state.exercises[round.ids[state.pos]] : null
}

/** Options of the current exercise in the order shown (keys 1, 2, 3, 4). */
export function optionsOf(state, exercise = current(state)) {
  return exercise ? state.layouts[exercise.id] : null
}

/** Who answers now ("" without names). */
export function player(state) {
  return state.players.length > 0 ? state.players[state.turn % state.players.length] : ''
}

export function canUndo(state) {
  return state.past.length > 0
}

function remember(state) {
  const { past, ...snapshot } = state
  return [...past, snapshot].slice(-MAX_UNDO)
}

/** Records an attempt on the current exercise and shows the feedback. */
function record(state, entry) {
  const exercise = current(state)
  const result = { id: exercise.id, ronda: exercise.ronda, etiqueta: exercise.etiqueta, respuesta: exercise.respuesta, quien: player(state), ...entry }
  return {
    ...state,
    past: remember(state),
    log: [...state.log, result],
    last: result,
    phase: 'feedback',
    turn: entry.skipped ? state.turn : state.turn + 1,
  }
}

/**
 * The tutor picks the option the student said. With `build` (mechanic "ordena") `value` is the sentence
 * built from the pieces, not one of the options.
 */
export function choose(state, value) {
  const exercise = current(state)
  if (state.phase !== 'ask' || !exercise?.opciones) return state
  if (state.build ? typeof value !== 'string' || value.trim() === '' : !exercise.opciones.includes(value)) return state
  return record(state, { chosen: value, ok: state.build ? sameSentence(value, exercise.respuesta) : value === exercise.respuesta, hint: state.hint })
}

/** "producir": the student says it; the tutor marks it right or not. */
export function judge(state, ok) {
  const exercise = current(state)
  if (state.phase !== 'ask' || !exercise || exercise.opciones) return state
  return record(state, { chosen: ok ? exercise.respuesta : '', ok: Boolean(ok), hint: state.hint })
}

/** Shows the answer: it counts as not answered right. */
export function reveal(state) {
  if (state.phase !== 'ask' || !current(state)) return state
  return record(state, { chosen: '', ok: false, revealed: true, hint: state.hint })
}

export function hint(state) {
  if (state.phase !== 'ask' || state.hint) return state
  return { ...state, past: remember(state), hint: true }
}

/** Leaves the exercise without answering: it does not count and the turn stays. */
export function skip(state) {
  if (state.phase !== 'ask' || !current(state)) return state
  return advance(record(state, { chosen: '', ok: false, skipped: true }), { keepPast: true })
}

/** intro → ask; feedback → next exercise, next round's intro or the end. */
export function advance(state, { keepPast = false } = {}) {
  const past = keepPast ? state.past : remember(state)
  if (state.phase === 'intro') return { ...state, past, phase: 'ask' }
  if (state.phase !== 'feedback') return state
  const round = currentRound(state)
  const base = { ...state, past, hint: false, last: null }
  if (state.pos + 1 < round.ids.length) return { ...base, pos: state.pos + 1, phase: 'ask' }
  if (state.roundIndex + 1 < state.rounds.length) return { ...base, roundIndex: state.roundIndex + 1, pos: 0, phase: 'intro' }
  return { ...base, phase: 'end' }
}

/** Goes back one action (a wrong click while sharing the screen). */
export function undo(state) {
  if (!canUndo(state)) return state
  const previous = state.past.at(-1)
  return { ...previous, past: state.past.slice(0, -1) }
}

/** Attempts that count (skipped ones do not). */
export function answered(state) {
  return state.log.filter((entry) => !entry.skipped)
}

/** Progress of the current round: [done, total]. */
export function roundProgress(state) {
  const round = currentRound(state)
  if (!round) return [0, 0]
  const done = state.phase === 'feedback' || state.phase === 'end' ? state.pos + 1 : state.pos
  return [Math.min(done, round.ids.length), round.ids.length]
}

/**
 * The answers missed most (wrong or revealed), for the tutor to reinforce by speaking.
 * @returns {{respuesta: string, veces: number, frase: string, porque: object}[]}
 */
export function topMissed(state, count = 3) {
  const groups = new Map()
  for (const entry of answered(state)) {
    if (entry.ok) continue
    const key = entry.respuesta.toLowerCase().trim()
    const exercise = state.exercises[entry.id]
    if (!groups.has(key)) groups.set(key, { respuesta: entry.respuesta, veces: 0, frase: exercise.frase, porque: exercise.porque })
    groups.get(key).veces += 1
  }
  return [...groups.values()].sort((a, b) => b.veces - a.veces).slice(0, count)
}
