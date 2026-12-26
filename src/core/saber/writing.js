/**
 * Comunicación Escrita: revisión automática de un borrador. Es aproximada a propósito: busca señales
 * (postura, conectores, tamaño de los párrafos), no califica. Sin DOM ni almacenamiento.
 */
import { CONNECTORS, EXERCISES, OFFICIAL_LEVELS, PARAGRAPHS, PLAN, RUBRIC } from '../../content/saber/writing.js'
import { shuffle } from './engine.js'

export const QUIZ_SIZE = 6
const LONG_SENTENCE_WORDS = 45
const MIN_PLAN_CHARS = 12

const plain = (text) => String(text ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
export const countWords = (text) => String(text ?? '').trim().split(/\s+/).filter(Boolean).length
export const splitParagraphs = (text) => String(text ?? '').split(/\n+/).map((p) => p.trim()).filter(Boolean)

const STANCE = /(estoy|estaria) .{0,30}(de acuerdo|en desacuerdo)|(no )?comparto|a favor|en contra|me parece|considero|creo que|pienso que|apoyo|rechazo|\b(no )?(debe|deberia)\b/
const REASON = /\b(porque|ya que|puesto que|dado que|pues|debido a)\b/
// Palabras que no dicen de qué trata la pregunta.
const COMMON = new Set(['usted', 'acuerdo', 'cada', 'solo', 'como', 'esta', 'este', 'estos', 'estas', 'para', 'sobre', 'colombia', 'colombianos', 'colombianas', 'afirmacion', 'critica', 'criticos'])

// Sin tildes ni eñes: `plain` ya las quitó.
const lettersOf = (text) => plain(text).replace(/[^a-z\s]/g, ' ').split(/\s+/)

function keywordsOf(question) {
  return [...new Set(lettersOf(question).filter((w) => w.length >= 4 && !COMMON.has(w)).map((w) => w.slice(0, 5)))]
}

/** ¿La primera línea toma postura, usa las palabras de la pregunta y da una razón? `topic` es null si no se puede saber. */
export function checkStance(text, question) {
  const t = plain(text)
  const keys = keywordsOf(question)
  const hits = keys.filter((k) => t.includes(k))
  return {
    stance: STANCE.test(t),
    // «¿Está de acuerdo con esta afirmación?» no deja palabras clave que buscar.
    topic: keys.length < 2 ? null : hits.length >= 2,
    reason: REASON.test(t),
  }
}

function connectorsIn(text) {
  const t = ` ${lettersOf(text).join(' ')} `
  return Object.entries(CONNECTORS)
    .map(([group, list]) => [group, list.filter((c) => t.includes(` ${plain(c)} `))])
    .filter(([, hits]) => hits.length)
}

export function analyzeEssay(text, question) {
  const paragraphs = splitParagraphs(text)
  const lengths = paragraphs.map(countWords)
  const connectors = connectorsIn(text)
  const firstSentence = (paragraphs[0] ?? '').split(/(?<=[.!?])\s/)[0]
  return {
    words: countWords(text),
    lengths,
    connectors,
    longSentences: String(text ?? '').split(/(?<=[.!?])\s+|\n+/).filter((s) => countWords(s) > LONG_SENTENCE_WORDS),
    // Las casillas de la lista rápida que comprueba la app.
    auto: {
      primera: checkStance(firstSentence, question).stance,
      cuatro: paragraphs.length === PARAGRAPHS.length,
      equilibrio: paragraphs.length > 1 && Math.max(...lengths) <= 2.5 * Math.min(...lengths),
      conectores: connectors.reduce((n, [, hits]) => n + hits.length, 0) >= 4,
    },
  }
}

/** Qué le falta al plan antes de escribir. */
export function checkPlan(plan) {
  const has = (id) => (plan[id] ?? '').trim().length >= MIN_PLAN_CHARS
  const wordsOf = (id) => new Set(lettersOf(plan[id]).filter((w) => w.length > 4))
  const [a, b] = [wordsOf('r1'), wordsOf('r2')]
  const shared = [...a].filter((w) => b.has(w)).length
  const both = has('r1') && has('r2')
  return {
    stance: has('postura'),
    sameReason: both && shared >= Math.max(2, Math.min(a.size, b.size) * 0.6),
    reasons: both,
    examples: has('e1') && has('e2'),
    objection: has('obj') && has('resp'),
  }
}

const joinFilled = (fields, values, format, glue) => fields.filter((f) => values[f.id]?.trim()).map((f) => format(f, values[f.id].trim())).join(glue)
export const planText = (plan) => joinFilled(PLAN, plan, (f, v) => `${f.name}: ${v}`, '\n')
export const paragraphsText = (values) => joinFilled(PARAGRAPHS, values, (_, v) => v, '\n\n')

/**
 * Nivel orientativo de la autoevaluación. Los niveles del ICFES son inclusivos (hay que superar los de abajo),
 * así que manda el aspecto más bajo, no el promedio. Null si falta marcar alguno.
 */
export function rubricLevel(marks) {
  const values = RUBRIC.map((c) => marks[c.id])
  if (!values.every((v) => v >= 1 && v <= 4)) return null
  const level = Math.min(...values)
  return { level, range: OFFICIAL_LEVELS[level - 1].rango, weakest: RUBRIC.filter((c) => marks[c.id] === level).map((c) => c.name) }
}

/** Ejercicios de una etapa: primero los que no has visto y luego los demás, con las opciones barajadas. */
export function pickExercises(stageId, seen = [], random = Math.random) {
  const all = EXERCISES.filter((e) => e.stage === stageId)
  const known = new Set(seen)
  const order = [...shuffle(all.filter((e) => !known.has(e.id)), random), ...shuffle(all.filter((e) => known.has(e.id)), random)]
  return order.slice(0, QUIZ_SIZE).map((e) => ({
    ...e,
    // «Sí responde / No responde» conserva su orden: siempre el mismo lugar.
    order: e.options.length === 2 ? [0, 1] : shuffle(e.options.map((_, i) => i), random),
  }))
}

/** Tiempos del módulo según el ICFES. */
export const EXAM_PLAN_MS = 10 * 60_000
export const EXAM_WRITE_MS = 30 * 60_000

/** En qué va el ensayo con reloj. `writingAt`: cuándo empieza la escritura (antes, si terminó de planear). */
export function examClock({ writingAt }, now) {
  if (now < writingAt) return { phase: 'plan', remaining: writingAt - now }
  const remaining = writingAt + EXAM_WRITE_MS - now
  return remaining > 0 ? { phase: 'write', remaining } : { phase: 'over', remaining: 0 }
}
