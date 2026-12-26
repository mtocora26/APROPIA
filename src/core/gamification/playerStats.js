const DAY_MS = 24 * 60 * 60 * 1000

/** Local calendar day as "YYYY-MM-DD" (streaks follow the user's clock). */
export function localDateKey(date) {
  const pad = (value) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function previousDateKey(key) {
  const [year, month, day] = key.split('-').map(Number)
  const previous = new Date(Date.UTC(year, month - 1, day) - DAY_MS)
  return previous.toISOString().slice(0, 10)
}

/**
 * Consecutive study days ending today, or ending yesterday if today has no
 * activity yet (the streak is still alive until the day ends).
 *
 * @param {Iterable<string>} days "YYYY-MM-DD" keys
 * @param {string} today
 */
export function currentStreak(days, today) {
  const studied = new Set(days)
  let day = studied.has(today) ? today : previousDateKey(today)
  let streak = 0

  while (studied.has(day)) {
    streak += 1
    day = previousDateKey(day)
  }
  return streak
}
