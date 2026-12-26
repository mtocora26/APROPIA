import { useEffect, useState } from 'react'
import { APP_EVENTS } from '../core/events/eventBus.js'
import { readActivity } from '../core/gamification/activity.js'
import { localDateKey } from '../core/gamification/playerStats.js'
import { goalStreak, todayProgress } from '../core/saber/daily.js'
import { SaberRepository } from '../core/saber/SaberRepository.js'

const repository = new SaberRepository()

/** Los temas dominados de RC. El contenido de Saber es grande: se carga aparte. */
async function loadMastery(sessions) {
  const [{ SABER }, { buildRoute }] = await Promise.all([import('../content/saber/index.js'), import('../core/saber/route.js')])
  const route = buildRoute(SABER, 'RC', { sessions })
  return { mastered: route.masteredCount, topics: route.topics.length }
}

/**
 * La racha, la meta de hoy y lo dominado, iguales en toda la app. Se recalcula cuando `events` avisa que se
 * guardó progreso. `events` debe ser estable entre renders.
 *
 * @returns {{ streak: number, done: number, goal: number, studiedToday: boolean, mastery: object | null } | null}
 */
export function usePlayerStats({ events }) {
  const [stats, setStats] = useState(null)
  const [version, setVersion] = useState(0)

  useEffect(
    () => events.on(APP_EVENTS.PROGRESS_SAVED, () => setVersion((value) => value + 1)),
    [events],
  )

  useEffect(() => {
    let ignore = false

    async function load() {
      const sessions = repository.getSessions()
      const { goal } = repository.getSettings()
      const extra = readActivity()
      const today = localDateKey(new Date())
      const { done, met } = todayProgress(sessions, today, goal, extra)
      const base = { streak: goalStreak(sessions, today, goal, extra), done, goal, studiedToday: met }
      if (!ignore) setStats((previous) => ({ ...base, mastery: previous?.mastery ?? null }))
      const mastery = await loadMastery(sessions)
      if (!ignore) setStats({ ...base, mastery })
    }
    // La racha es informativa: si no se puede leer, no se muestra.
    load().catch(() => {})

    return () => {
      ignore = true
    }
  }, [version])

  return stats
}
