/**
 * La ruta de estudio de un módulo: área → tema. Cada tema tiene dos marcas:
 *  - estudiado: la pones tú al terminar la ficha;
 *  - dominado: sale del primer intento de cada pregunta, en cualquier modo. Repetir sirve para estudiar pero
 *    no cuenta, porque ya conoces la respuesta. Se miran las últimas preguntas nuevas, así un mal comienzo no pesa siempre.
 *    Solo cuentan las de nivel Saber Pro (no las de Saber 11 ni TyT). En Lectura Crítica tampoco cuentan los casos
 *    de plantilla, porque reutilizan textos (ver catalog.js).
 */
import { trainingPool } from './modes.js'
import { isVariantId } from './variants.js'

export const MASTERY_MIN_QUESTIONS = 5
export const MASTERY_ACCURACY = 0.8
export const MASTERY_WINDOW = 10

export const topicKey = (moduleId, topicId) => `${moduleId}:${topicId}`

/** La primera respuesta a cada pregunta, en orden. «No lo sé» cuenta como fallo. */
function firstAttempts(sessions) {
  const answers = sessions.flatMap((s) => s.answers).sort((a, b) => a.answeredAt.localeCompare(b.answeredAt))
  const first = new Map()
  for (const a of answers) if (!first.has(a.questionId)) first.set(a.questionId, a.correct === true)
  return first
}

function attemptsByTopic(catalog, moduleId, first) {
  const byTopic = new Map()
  const variantsCount = catalog.variantsCount(moduleId)
  for (const [id, correct] of first) {
    if (!variantsCount && isVariantId(id)) continue
    const question = catalog.getQuestion(id)
    const topic = question?.module === moduleId && catalog.isProLevel(question) && catalog.trainingMetaFor(question)?.topic
    if (!topic) continue
    byTopic.set(topic, [...(byTopic.get(topic) ?? []), correct])
  }
  return byTopic
}

function topicProgress(catalog, moduleId, topic, attempts, studied, first) {
  const pool = trainingPool(catalog, { moduleId, topic: topic.id })
  const total = pool.length
  const proTotal = pool.filter(catalog.isProLevel).length
  const variants = catalog.hasVariants(moduleId, topic.id)
  const recent = attempts.slice(-MASTERY_WINDOW)
  const correct = recent.filter(Boolean).length
  const inPool = new Set(pool.map((q) => q.id))
  // Aciertos y fallos de las preguntas del tema, en el orden en que las respondiste.
  const results = [...first].filter(([id]) => inPool.has(id)).map(([, ok]) => ok)
  const variantsCount = variants && catalog.variantsCount(moduleId)
  const needed = variantsCount ? MASTERY_MIN_QUESTIONS : Math.min(MASTERY_MIN_QUESTIONS, proTotal)
  return {
    ...topic,
    total,
    results,
    variants,
    variantsCount,
    tried: recent.length,
    correct,
    needed,
    studied: studied.has(topicKey(moduleId, topic.id)),
    mastered: needed > 0 && recent.length >= needed && correct / recent.length >= MASTERY_ACCURACY,
  }
}

/** Módulos que ya tienen fichas. */
export const routeModules = (catalog) => catalog.choiceModules.filter((m) => catalog.topics[m.id]?.list.length)

export function buildRoute(catalog, moduleId, { sessions = [], studied = [] } = {}) {
  const data = catalog.topics[moduleId]
  if (!data) return null
  const first = firstAttempts(sessions)
  const attempts = attemptsByTopic(catalog, moduleId, first)
  const marks = new Set(studied)
  const topics = data.list.map((t) => topicProgress(catalog, moduleId, t, attempts.get(t.id) ?? [], marks, first))
  return {
    topics,
    areas: data.areas.map((area) => ({ ...area, topics: topics.filter((t) => t.area === area.id) })),
    studiedCount: topics.filter((t) => t.studied).length,
    masteredCount: topics.filter((t) => t.mastered).length,
  }
}
