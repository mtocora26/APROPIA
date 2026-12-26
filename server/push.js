import { sendNotification, setVapidDetails } from 'web-push'
import { currentStreak } from '../src/core/gamification/playerStats.js'
import { getDb } from './db.js'

/**
 * Recordatorio diario de Saber (Web Push).
 *
 * Colección `push_subscriptions`: una suscripción por navegador, `{ _id: endpoint, userId, subscription, timeZone }`.
 * El cron revisa, por cada suscripción, si esa persona ya cumplió su meta de hoy (lee `apropia.saber.sessions` y
 * `apropia.saber.settings` y `apropia.actividad` del almacén, que la app ya sincroniza) y solo avisa a quien no.
 *
 * Variables: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT (mailto: o https:), y CRON_SECRET para el cron.
 */

export class PushRequestError extends Error {}

const DEFAULT_GOAL = 10
const DEFAULT_TIME_ZONE = 'America/Bogota'
const SESSIONS_KEY = 'apropia.saber.sessions'
const SETTINGS_KEY = 'apropia.saber.settings'
const ACTIVITY_KEY = 'apropia.actividad'

export const vapidPublicKey = () => process.env.VAPID_PUBLIC_KEY || null
export const isConfigured = () => Boolean(process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY && process.env.VAPID_SUBJECT)

// ---------- Cálculo (sin base de datos) ----------

export function validTimeZone(value) {
  try {
    new Intl.DateTimeFormat('en-CA', { timeZone: value })
    return typeof value === 'string' ? value : DEFAULT_TIME_ZONE
  } catch {
    return DEFAULT_TIME_ZONE
  }
}

/** "YYYY-MM-DD" de un instante en una zona horaria. */
export function dayKeyIn(timeZone, date) {
  return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date)
}

/** Preguntas respondidas por día en esa zona, a partir del JSON guardado de las sesiones. */
export function countsByDay(sessionsJson, timeZone) {
  const counts = {}
  let sessions
  try {
    sessions = JSON.parse(sessionsJson ?? 'null')?.sessions ?? []
  } catch {
    return counts
  }
  for (const session of sessions) {
    for (const answer of session.answers ?? []) {
      const at = new Date(answer.answeredAt)
      if (Number.isNaN(at.getTime())) continue
      const key = dayKeyIn(timeZone, at)
      counts[key] = (counts[key] ?? 0) + 1
    }
  }
  return counts
}

/** Lecciones y flashcards por día (la app ya las guarda contadas). */
function activityDays(json) {
  try {
    return JSON.parse(json ?? 'null')?.days ?? {}
  } catch {
    return {}
  }
}

export function goalFrom(settingsJson) {
  try {
    const goal = Number(JSON.parse(settingsJson ?? 'null')?.goal)
    return Number.isInteger(goal) && goal >= 5 && goal <= 50 ? goal : DEFAULT_GOAL
  } catch {
    return DEFAULT_GOAL
  }
}

/**
 * Qué avisar a una persona hoy, o null si ya cumplió su meta.
 * @returns {{ title: string, body: string, url: string } | null}
 */
export function reminderFor({ sessionsJson, settingsJson, activityJson, timeZone, now = new Date() }) {
  const zone = validTimeZone(timeZone)
  const goal = goalFrom(settingsJson)
  const counts = countsByDay(sessionsJson, zone)
  for (const [day, n] of Object.entries(activityDays(activityJson))) counts[day] = (counts[day] ?? 0) + n
  const today = dayKeyIn(zone, now)
  const done = counts[today] ?? 0
  if (done >= goal) return null

  const metDays = Object.entries(counts).filter(([, n]) => n >= goal).map(([key]) => key)
  const streak = currentStreak(metDays, today)
  const url = '/saber?hoy=1'
  if (streak > 0) {
    return { title: `Racha de ${streak} ${streak === 1 ? 'día' : 'días'}`, body: `Te faltan ${goal - done} preguntas hoy para no perderla.`, url }
  }
  if (done > 0) return { title: 'Casi', body: `Llevas ${done} de ${goal}. Termina tu meta de hoy.`, url }
  return { title: 'Tu práctica de hoy', body: `${goal} preguntas de Saber, unos 10 minutos.`, url }
}

// ---------- Base de datos ----------

let indexReady
async function collection() {
  const col = (await getDb()).collection('push_subscriptions')
  indexReady ??= col.createIndex({ userId: 1 }).catch((error) => {
    indexReady = undefined
    throw error
  })
  await indexReady
  return col
}

function assertSubscription(subscription) {
  const endpoint = subscription?.endpoint
  if (typeof endpoint !== 'string' || !endpoint.startsWith('https://') || endpoint.length > 2000) throw new PushRequestError('Suscripción no válida.')
  if (typeof subscription.keys?.p256dh !== 'string' || typeof subscription.keys?.auth !== 'string') throw new PushRequestError('Suscripción no válida.')
}

export async function saveSubscription(userId, subscription, timeZone) {
  assertSubscription(subscription)
  const col = await collection()
  const { endpoint, keys } = subscription
  await col.updateOne(
    { _id: endpoint },
    { $set: { userId, subscription: { endpoint, keys: { p256dh: keys.p256dh, auth: keys.auth } }, timeZone: validTimeZone(timeZone), updatedAt: new Date() } },
    { upsert: true },
  )
}

export async function removeSubscription(userId, endpoint) {
  if (typeof endpoint !== 'string') throw new PushRequestError('Suscripción no válida.')
  await (await collection()).deleteOne({ _id: endpoint, userId })
}

async function storeValues(userId) {
  const docs = await (await getDb()).collection('store').find({ userId, key: { $in: [SESSIONS_KEY, SETTINGS_KEY, ACTIVITY_KEY] } }).toArray()
  return Object.fromEntries(docs.map((doc) => [doc.key, doc.value]))
}

/**
 * Manda el recordatorio a quien aún no cumplió su meta. Quita las suscripciones que el navegador ya dio de baja.
 * @returns {Promise<{ sent: number, skipped: number, removed: number, failed: number }>}
 */
export async function sendDailyReminders({ now = new Date(), send = (subscription, payload) => sendNotification(subscription, payload, { TTL: 6 * 3600, urgency: 'normal' }) } = {}) {
  if (!isConfigured()) throw new PushRequestError('Faltan las claves VAPID.')
  setVapidDetails(process.env.VAPID_SUBJECT, process.env.VAPID_PUBLIC_KEY, process.env.VAPID_PRIVATE_KEY)

  const col = await collection()
  const result = { sent: 0, skipped: 0, removed: 0, failed: 0 }
  const cache = new Map()
  for (const doc of await col.find({}).toArray()) {
    if (!cache.has(doc.userId)) cache.set(doc.userId, await storeValues(doc.userId))
    const values = cache.get(doc.userId)
    const message = reminderFor({ sessionsJson: values[SESSIONS_KEY], settingsJson: values[SETTINGS_KEY], activityJson: values[ACTIVITY_KEY], timeZone: doc.timeZone, now })
    if (!message) {
      result.skipped += 1
      continue
    }
    try {
      await send(doc.subscription, JSON.stringify(message))
      result.sent += 1
    } catch (error) {
      if (error?.statusCode === 404 || error?.statusCode === 410) {
        await col.deleteOne({ _id: doc._id })
        result.removed += 1
      } else {
        console.error('push:', error?.statusCode ?? error?.message)
        result.failed += 1
      }
    }
  }
  return result
}
