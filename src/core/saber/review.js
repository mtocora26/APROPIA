/**
 * Repetición espaciada por cajas (Leitner), portada de SepsLab. Cada pregunta sube de caja si se
 * responde bien y dentro del tiempo objetivo; cada error la devuelve a la primera.
 *   caja 0 → 1 día · 1 → 3 · 2 → 7 · 3 → 16 · 4 → consolidada, cada 30 días.
 */
export const REVIEW_BOX_DAYS = [1, 3, 7, 16, 30]
const MASTER_BOX = REVIEW_BOX_DAYS.length - 1
const DAY_MS = 86_400_000
/** Cuántas preguntas trae una tanda de Repaso. */
export const REVIEW_BATCH = 10

/** Una pregunta con datos variables se repasa por su plantilla (`VAR:módulo:tema:plantilla`): cada vez con otro caso. */
export const reviewKey = (id) => (String(id).startsWith('VAR:') ? String(id).split(':').slice(0, 4).join(':') : id)

/** Junta las entradas guardadas con semilla (una por caso) en la de su plantilla; manda la vista más reciente. */
function byTemplate(state) {
  const merged = {}
  for (const entry of Object.values(state)) {
    const key = reviewKey(entry.questionId)
    if (!merged[key] || String(entry.lastSeenAt) > String(merged[key].lastSeenAt)) merged[key] = { ...entry, questionId: key }
  }
  return merged
}

export const reviewIntervalDays = (box) => REVIEW_BOX_DAYS[Math.max(0, Math.min(MASTER_BOX, box || 0))]

/** Devuelve un estado nuevo con la respuesta aplicada (no muta el recibido). */
export function applyAnswer(state, answer, now = Date.now()) {
  const prev = state[answer.questionId] ?? {
    questionId: answer.questionId,
    module: answer.module,
    wrongCount: 0,
    fastCorrectStreak: 0,
    box: 0,
    dueForReview: false,
    nextDueAt: null,
    lastSeenAt: null,
  }
  const entry = { ...prev, box: prev.box ?? 0 }
  const isFast = answer.targetMs == null || answer.timeMs <= answer.targetMs

  if (!answer.correct) {
    entry.wrongCount += 1
    entry.fastCorrectStreak = 0
    entry.box = 0
  } else if (!isFast) {
    entry.fastCorrectStreak = 0 // acierto lento: no consolida
  } else {
    entry.fastCorrectStreak += 1
    entry.box = Math.min(MASTER_BOX, entry.box + 1)
  }

  entry.lastSeenAt = answer.answeredAt
  entry.nextDueAt = new Date(now + reviewIntervalDays(entry.box) * DAY_MS).toISOString()
  // Solo un fallo vuelve de inmediato; lo acertado espera su plazo.
  entry.dueForReview = !answer.correct
  return { ...state, [answer.questionId]: entry }
}

/** «No lo sé» no califica, pero cuenta como fallo para el repaso; lo que no se corrige no entra. */
export function applyAnswers(state, answers, now = Date.now()) {
  let next = byTemplate(state)
  for (const original of answers) {
    const answer = { ...original, questionId: reviewKey(original.questionId) }
    if (answer.dontKnow) next = applyAnswer(next, { ...answer, correct: false }, now)
    else if (answer.correct != null) next = applyAnswer(next, answer, now)
  }
  return next
}

const isDue = (entry, now) => (entry.dueForReview && !entry.box) || (entry.nextDueAt != null && new Date(entry.nextDueAt).getTime() <= now)

/** Ids pendientes de repaso, los más fallados primero. */
export function dueQuestionIds(state, moduleFilter = null, now = Date.now()) {
  return Object.values(byTemplate(state))
    .filter((entry) => (!moduleFilter || entry.module === moduleFilter) && isDue(entry, now))
    .sort(
      (a, b) =>
        (b.wrongCount || 0) - (a.wrongCount || 0) ||
        String(a.nextDueAt || '9999').localeCompare(String(b.nextDueAt || '9999')) ||
        String(a.lastSeenAt).localeCompare(String(b.lastSeenAt)),
    )
    .map((entry) => entry.questionId)
}

export function boxSummary(state, now = Date.now()) {
  const summary = { total: 0, byBox: REVIEW_BOX_DAYS.map(() => 0), dueNow: 0 }
  for (const entry of Object.values(byTemplate(state))) {
    summary.total += 1
    summary.byBox[Math.max(0, Math.min(MASTER_BOX, entry.box || 0))] += 1
    if (isDue(entry, now)) summary.dueNow += 1
  }
  return summary
}
