/**
 * Progreso de una ruta. Por actividad: `{ done: 'YYYY-MM-DD', days: [...], best }`.
 * `days` son los días distintos en que salió bien (80 % al primer intento).
 *  - completado: todas las actividades del tema hechas;
 *  - dominado: cada actividad con respuesta salió bien en dos días distintos. No hace falta para seguir.
 */
import { isReady, isScored } from './topic.js'

export const ROUTES_KEY = 'apropia.rutas'
export const PASS = 0.8
export const DAYS_TO_MASTER = 2

const EMPTY = { activities: {}, notes: {} }

export function readRoutes(storage = globalThis.localStorage) {
  try {
    const data = JSON.parse(storage.getItem(ROUTES_KEY) ?? 'null')
    return data?.version === 1 ? data.students : {}
  } catch {
    return {}
  }
}

export const entryOf = (students, studentId, language) => ({ ...EMPTY, ...students[studentId]?.[language] })

/** Relee antes de escribir, para no pisar lo que otra pestaña guardó. Lanza si no se puede guardar. */
export function saveEntry(studentId, language, change, storage = globalThis.localStorage) {
  const students = readRoutes(storage)
  const next = { ...students, [studentId]: { ...students[studentId], [language]: change(entryOf(students, studentId, language)) } }
  storage.setItem(ROUTES_KEY, JSON.stringify({ version: 1, students: next }))
  return next
}

/** `result`: `{ right, total }` en las que tienen respuesta; sin él, solo queda hecha. */
export function completeActivity(entry, id, today, result = null) {
  const before = entry.activities[id] ?? { days: [], best: null }
  const accuracy = result && result.total > 0 ? result.right / result.total : null
  const days = accuracy !== null && accuracy >= PASS ? [...new Set([...before.days, today])] : before.days
  return { ...entry, activities: { ...entry.activities, [id]: { done: today, days, best: accuracy === null ? before.best : Math.max(before.best ?? 0, accuracy) } } }
}

export const writeNote = (entry, id, value) => ({ ...entry, notes: { ...entry.notes, [id]: value } })

export function topicProgress(topic, entry) {
  const done = topic.activities.filter((activity) => entry.activities[activity.id])
  const scored = topic.activities.filter(isScored)
  const complete = isReady(topic) && done.length === topic.activities.length
  return {
    done: done.length,
    total: topic.activities.length,
    complete,
    mastered: complete && scored.every((activity) => entry.activities[activity.id].days.length >= DAYS_TO_MASTER),
    next: topic.activities.find((activity) => !entry.activities[activity.id]) ?? null,
  }
}

/** El tema donde se sigue: el primero listo que no está completo. */
export const currentTopic = (topics, entry) => topics.find((topic) => isReady(topic) && !topicProgress(topic, entry).complete) ?? null
