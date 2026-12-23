/** Helpers of the game history: who answered, and sessions newest first. */

export const NO_NAME = 'Sin nombre'

/** Sessions newest first (by last answer, or by start). */
export function newestFirst(sessions) {
  return [...sessions].sort((a, b) => String(b.actualizada ?? b.fecha).localeCompare(String(a.actualizada ?? a.fecha)))
}

/** Names of who answered (full names as typed in the class menu), in order of appearance. */
export function studentsIn(sessions) {
  const names = sessions.flatMap((session) => session.resultados.map((result) => result.quien || NO_NAME))
  return [...new Set(names)]
}

/** Results of one student in a session; with no student, all of them. */
export function resultsOf(session, student) {
  return session.resultados.filter((result) => !student || (result.quien || NO_NAME) === student)
}
