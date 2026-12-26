/** Avance de una semana. `answers`: `{ [questionId]: boolean }` con el primer intento de cada pregunta. */
export function weekProgress(week, answers) {
  const done = week.questions.filter((q) => q.id in answers)
  const right = done.filter((q) => answers[q.id]).length
  const total = week.questions.length
  return { done: done.length, right, total, mastered: done.length === total && right >= total * 0.8 }
}
