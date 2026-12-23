/**
 * Máquina de estados de una sesión de práctica Saber: pregunta actual, cronómetro y respuestas.
 * No conoce el DOM ni el almacenamiento. Portado de SepsLab (core/engine.js), sin ensayo (CE).
 */

export function shuffle(list, random = Math.random) {
  const result = list.slice()
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/** `{ RC: ms, LC: ms… }` a partir de los módulos con `targetSeconds`. */
export function buildModuleTimers(modules) {
  const timers = {}
  for (const m of modules) if (m.targetSeconds != null) timers[m.id] = m.targetSeconds * 1000
  return timers
}

/** config: { mode, questions, moduleTimers, totalTimeLimitMs, moduleFilter, areaFilter, durationMinutes } */
export function createSession(config, now = Date.now()) {
  return {
    id: `saber-${now}-${Math.random().toString(36).slice(2, 7)}`,
    mode: config.mode,
    moduleFilter: config.moduleFilter ?? null,
    areaFilter: config.areaFilter ?? null,
    durationMinutes: config.durationMinutes ?? null,
    topic: config.topic ?? null,
    moduleTimers: config.moduleTimers ?? {},
    totalTimeLimitMs: config.totalTimeLimitMs ?? null,
    questions: config.questions.slice(),
    currentIndex: 0,
    answers: [],
    marked: [],
    startedAt: null,
    endedAt: null,
    currentQuestionStartedAt: null,
  }
}

export function start(session, now = Date.now()) {
  session.startedAt = now
  session.currentQuestionStartedAt = now
  return session
}

export const getCurrentQuestion = (session) => session.questions[session.currentIndex] ?? null

export function getElapsedForCurrentQuestionMs(session, now = Date.now()) {
  return session.currentQuestionStartedAt == null ? 0 : now - session.currentQuestionStartedAt
}

export function getTotalElapsedMs(session, now = Date.now()) {
  return session.startedAt == null ? 0 : now - session.startedAt
}

export function getRemainingTotalMs(session, now = Date.now()) {
  if (session.totalTimeLimitMs == null) return null
  return Math.max(0, session.totalTimeLimitMs - getTotalElapsedMs(session, now))
}

export const isTimeUp = (session, now = Date.now()) => session.totalTimeLimitMs != null && getRemainingTotalMs(session, now) <= 0

export const hasMoreQuestions = (session) => session.currentIndex < session.questions.length - 1

/**
 * Registra la respuesta a la pregunta actual. `selectedOption` null = «No lo sé» (no se califica,
 * pero el repaso la trata como fallo).
 */
export function submitAnswer(session, selectedOption, now = Date.now()) {
  const question = getCurrentQuestion(session)
  if (!question) throw new Error('No hay pregunta actual para responder.')
  const targetMs = session.moduleTimers[question.module] ?? null
  const dontKnow = selectedOption === null
  const scorable = !dontKnow && question.kind === 'single-select' && question.correctOption != null
  const answer = {
    questionId: question.id,
    module: question.module,
    competencia: question.competencia ?? null,
    selectedOption,
    correct: scorable ? selectedOption === question.correctOption : null,
    timeMs: now - session.currentQuestionStartedAt,
    targetMs,
    answeredAt: new Date(now).toISOString(),
    ...(dontKnow && { dontKnow: true }),
  }
  session.answers.push(answer)
  return answer
}

export function advance(session, now = Date.now()) {
  session.currentIndex += 1
  session.currentQuestionStartedAt = now
  return getCurrentQuestion(session)
}

export function finish(session, now = Date.now()) {
  session.endedAt = now
  return session
}

/** Lo que se guarda de una sesión terminada: sin las preguntas (se reconstruyen por id). */
export function toRecord(session) {
  const { id, mode, moduleFilter, areaFilter, durationMinutes, topic, startedAt, endedAt, answers } = session
  return { id, mode, moduleFilter, areaFilter, durationMinutes, topic, startedAt, endedAt, answers }
}
