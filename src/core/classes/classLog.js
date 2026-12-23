/**
 * Registro de las clases que da el tutor (para la academia): qué día, cuánto
 * duró, con cuántos estudiantes y cuánto se gana.
 *
 *   ClassEntry { id, date: "YYYY-MM-DD", time: "HH:MM" | "", status, minutes,
 *                students, who, sessions, note, createdAt }
 *
 * `sessions` es lo que cuenta para el pago (una clase normalmente cuenta 1).
 * `status` es 'dada' o 'no-show'. Un no show reportado también se paga, así
 * que suma sesiones igual que una clase dada. Las clases guardadas antes de
 * este campo no lo tienen y cuentan como dadas.
 */

export const CLASS_LOG_VERSION = 1
export const MAX_NOTE_LENGTH = 500

export const CLASS_STATUSES = [
  { id: 'dada', label: 'Clase dada' },
  { id: 'no-show', label: 'No show' },
]

export function isNoShow(entry) {
  return entry.status === 'no-show'
}

/** La academia paga 437.700 COP por 31 sesiones (plan base). */
export const PLANS = [
  { id: 'base', label: 'Plan base', sessions: 31, pay: 437700 },
  { id: 'part-time', label: 'Part time', sessions: 62, pay: 875400 },
]

export const DEFAULT_RATE = Math.round((PLANS[0].pay / PLANS[0].sessions) * 100) / 100

/** Builds a valid entry or throws. */
export function createClassEntry({
  id,
  date,
  time = '',
  status = 'dada',
  minutes = 90,
  students = 1,
  who = '',
  sessions = 1,
  note = '',
  createdAt,
}) {
  const entry = {
    id,
    date,
    time: typeof time === 'string' ? time : '',
    status,
    minutes: Number(minutes),
    students: Number(students),
    who: typeof who === 'string' ? who.trim() : '',
    sessions: Number(sessions),
    note: typeof note === 'string' ? note.trim() : '',
    createdAt,
  }
  return validateClassEntry(entry)
}

/** Returns `entry` if valid, otherwise throws. */
export function validateClassEntry(entry) {
  const fail = (message) => new TypeError(message)

  if (typeof entry !== 'object' || entry === null) throw fail('La clase guardada no es válida')
  if (typeof entry.id !== 'string' || entry.id === '') throw fail('La clase guardada no es válida')
  if (typeof entry.createdAt !== 'string') throw fail('La clase guardada no es válida')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) throw fail('Pon una fecha válida')
  if (entry.time !== '' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(entry.time)) throw fail('Pon una hora válida')
  if (entry.status !== undefined && !CLASS_STATUSES.some((status) => status.id === entry.status)) {
    throw fail('Elige si fue clase dada o no show')
  }
  if (!Number.isInteger(entry.minutes) || entry.minutes < 1 || entry.minutes > 600) {
    throw fail('La duración debe estar entre 1 y 600 minutos')
  }
  if (!Number.isInteger(entry.students) || entry.students < 1 || entry.students > 50) {
    throw fail('Los estudiantes deben ser entre 1 y 50')
  }
  if (!Number.isFinite(entry.sessions) || entry.sessions <= 0 || entry.sessions > 20) {
    throw fail('Las sesiones que cuentan deben ser mayores que 0')
  }
  if (typeof entry.who !== 'string' || typeof entry.note !== 'string') throw fail('La clase guardada no es válida')
  if (entry.note.length > MAX_NOTE_LENGTH) throw fail(`La nota no puede superar ${MAX_NOTE_LENGTH} caracteres`)
  return entry
}

/** "2026-12-02" -> "2026-12" */
export function monthKey(date) {
  return date.slice(0, 7)
}

/** Totals for a list of entries at `rate` COP per session. No shows are paid, so they count. */
export function summarize(entries, rate) {
  const sessions = entries.reduce((sum, entry) => sum + entry.sessions, 0)
  return {
    classes: entries.length,
    noShows: entries.filter(isNoShow).length,
    sessions,
    minutes: entries.reduce((sum, entry) => sum + entry.minutes, 0),
    days: new Set(entries.map((entry) => entry.date)).size,
    earned: Math.round(sessions * rate),
  }
}

/** Entries grouped by month, newest month first, newest class first inside it. */
export function groupByMonth(entries) {
  const sorted = [...entries].sort(
    (a, b) => b.date.localeCompare(a.date) || (b.time ?? '').localeCompare(a.time ?? '') || b.createdAt.localeCompare(a.createdAt),
  )
  const groups = new Map()
  for (const entry of sorted) {
    const key = monthKey(entry.date)
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(entry)
  }
  return [...groups].map(([month, items]) => ({ month, entries: items }))
}

/** How far `sessions` is from each plan: fraction capped at 1 and sessions left. */
export function planProgress(sessions) {
  return PLANS.map((plan) => ({
    ...plan,
    fraction: Math.min(1, sessions / plan.sessions),
    left: Math.max(0, plan.sessions - sessions),
  }))
}

export function formatMoney(amount) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(amount)
}

/** Horas para el selector: de 6:00 a 22:00 cada 30 minutos, más `current` si no cae en la lista. */
export function timeOptions(current = '') {
  const times = []
  for (let minutes = 6 * 60; minutes <= 22 * 60; minutes += 30) {
    times.push(`${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`)
  }
  if (current && !times.includes(current)) times.push(current)
  return times.sort()
}

/** Duraciones para el selector: de 15 en 15 minutos hasta 4 horas, más `current` si no cae en la lista. */
export function durationOptions(current) {
  const durations = []
  for (let minutes = 15; minutes <= 240; minutes += 15) durations.push(minutes)
  const value = Number(current)
  if (Number.isInteger(value) && value > 0 && !durations.includes(value)) durations.push(value)
  return durations.sort((a, b) => a - b)
}

/** "18:30" -> "6:30 p. m." */
export function formatTime(time) {
  const [hours, minutes] = time.split(':').map(Number)
  const suffix = hours < 12 ? 'a. m.' : 'p. m.'
  const hour12 = hours % 12 === 0 ? 12 : hours % 12
  return `${hour12}:${String(minutes).padStart(2, '0')} ${suffix}`
}

/** 90 -> "1 h 30 min", 60 -> "1 h", 45 -> "45 min" */
export function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest} min`
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}

/** "2026-12" + 1 -> "2027-01" */
export function shiftMonth(key, delta) {
  const [year, month] = key.split('-').map(Number)
  const date = new Date(year, month - 1 + delta, 1)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

export function formatHours(minutes) {
  const hours = minutes / 60
  return `${Number.isInteger(hours) ? hours : hours.toFixed(1)} h`
}

/** "2026-12" -> "diciembre de 2026" */
export function formatMonth(key) {
  const [year, month] = key.split('-').map(Number)
  return new Date(year, month - 1, 1).toLocaleDateString('es', { month: 'long', year: 'numeric' })
}
