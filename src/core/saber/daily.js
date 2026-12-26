import { currentStreak, localDateKey, previousDateKey } from '../gamification/playerStats.js'

export const DEFAULT_GOAL = 10
export const MIN_GOAL = 5
export const MAX_GOAL = 50

/**
 * Actividades por día local ("YYYY-MM-DD" → n): las respuestas de Saber según su hora, más `extra`
 * (lecciones y flashcards, ya contadas por día).
 */
export function questionsByDay(sessions, extra = {}) {
  const days = { ...extra }
  for (const session of sessions) {
    for (const answer of session.answers) {
      const key = localDateKey(new Date(answer.answeredAt))
      days[key] = (days[key] ?? 0) + 1
    }
  }
  return days
}

/** Avance de la meta de hoy. */
export function todayProgress(sessions, today, goal = DEFAULT_GOAL, extra = {}) {
  const done = questionsByDay(sessions, extra)[today] ?? 0
  return { done, goal, met: done >= goal, remaining: Math.max(0, goal - done) }
}

/** Días seguidos cumpliendo la meta (sigue viva hoy hasta que termine el día). */
export function goalStreak(sessions, today, goal = DEFAULT_GOAL, extra = {}) {
  const days = Object.entries(questionsByDay(sessions, extra)).filter(([, n]) => n >= goal).map(([key]) => key)
  return currentStreak(days, today)
}

/** Los últimos `count` días terminando hoy: `{ key, done, met }`, el más antiguo primero. */
export function lastDays(sessions, today, goal = DEFAULT_GOAL, count = 7, extra = {}) {
  const byDay = questionsByDay(sessions, extra)
  const keys = [today]
  while (keys.length < count) keys.unshift(previousDateKey(keys[0]))
  return keys.map((key) => ({ key, done: byDay[key] ?? 0, met: (byDay[key] ?? 0) >= goal }))
}

/**
 * Preguntas de la sesión «Hoy»: primero el repaso pendiente (hasta la mitad de la meta, lo más fallado antes) y el
 * resto de preguntas oficiales que aún no has respondido, repartidas entre módulos para no practicar siempre lo mismo.
 * Si ya viste todo, vuelve a barajar el banco completo.
 *
 * @param {object[]} pools preguntas oficiales por módulo: `[[q, q…], [q…]]`
 */
export function pickDaily({ goal = DEFAULT_GOAL, dueQuestions, pools, seenIds, shuffle }) {
  const chosen = dueQuestions.slice(0, Math.ceil(goal / 2))
  const taken = new Set(chosen.map((q) => q.id))
  const fresh = (list) => shuffle(list.filter((q) => !taken.has(q.id)))
  let lanes = pools.map((pool) => fresh(pool.filter((q) => !seenIds.has(q.id)))).filter((lane) => lane.length)
  if (!lanes.length) lanes = pools.map(fresh).filter((lane) => lane.length)

  lanes = shuffle(lanes)
  while (chosen.length < goal && lanes.length) {
    for (const lane of lanes) {
      if (chosen.length >= goal) break
      const next = lane.shift()
      if (next && !taken.has(next.id)) {
        chosen.push(next)
        taken.add(next.id)
      }
    }
    lanes = lanes.filter((lane) => lane.length)
  }
  return shuffle(chosen)
}
