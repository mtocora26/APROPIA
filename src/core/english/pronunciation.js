/**
 * Qué toca practicar. Una palabra queda aprendida al acertarla en tres días distintos; un fallo la devuelve a cero.
 * Solo cuenta el primer intento de cada sesión.
 * `progress`: `{ [itemId]: { days: ['YYYY-MM-DD'], missed: boolean } }`
 */
export const DAYS_TO_LEARN = 3

export const isLearned = (entry) => (entry?.days.length ?? 0) >= DAYS_TO_LEARN

export function recordAnswer(progress, id, ok, today) {
  const days = ok ? [...new Set([...(progress[id]?.days ?? []), today])] : []
  return { ...progress, [id]: { days, missed: !ok } }
}

/** 0 fallada, 1 nueva, 2 empezada y sin practicar hoy, 3 ya acertada hoy, 4 aprendida. */
function priority(entry, today) {
  if (!entry) return 1
  if (entry.missed) return 0
  if (isLearned(entry)) return 4
  return entry.days.includes(today) ? 3 : 2
}

export function pickSession(items, progress, today, { size = 10, rng = Math.random } = {}) {
  return items
    .map((item) => ({ item, rank: priority(progress[item.id], today), tie: rng() }))
    .sort((a, b) => a.rank - b.rank || a.tie - b.tie)
    .slice(0, size)
    .map(({ item }) => item)
}
