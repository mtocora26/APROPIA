/**
 * La actividad propia fuera de Saber (lecciones y flashcards), contada por día. Junto con las respuestas de Saber
 * (que ya guardan su fecha) forma la única racha de la app.
 */
import { localDateKey } from './playerStats.js'

export const ACTIVITY_KEY = 'apropia.actividad'
/** Perfiles que son del tutor: lo que practiquen los estudiantes no suma a la racha. */
const OWN_PROFILES = new Set(['yo', 'admin'])

export const isOwnProfile = (studentId) => OWN_PROFILES.has(studentId)

/** `{ 'YYYY-MM-DD': n }`; vacío si no hay nada o el dato no se puede leer. */
export function readActivity(storage = globalThis.localStorage) {
  try {
    const data = JSON.parse(storage.getItem(ACTIVITY_KEY) ?? 'null')
    return data?.version === 1 ? data.days : {}
  } catch {
    return {}
  }
}

/** Suma `count` actividades a hoy. Si no se puede guardar, la práctica sigue igual. */
export function recordActivity(count = 1, { storage = globalThis.localStorage, now = new Date() } = {}) {
  const days = readActivity(storage)
  const today = localDateKey(now)
  try {
    storage.setItem(ACTIVITY_KEY, JSON.stringify({ version: 1, days: { ...days, [today]: (days[today] ?? 0) + count } }))
  } catch {
    // Sin almacenamiento no hay racha, pero tampoco se interrumpe la tarea.
  }
}
