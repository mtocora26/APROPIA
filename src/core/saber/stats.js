/** Métricas de velocidad y precisión de una sesión, y consejos por reglas simples (sin IA). Portado de SepsLab. */

export function classify(answer) {
  if (answer.correct == null) return null
  const isFast = answer.targetMs == null || answer.timeMs <= answer.targetMs
  if (isFast) return answer.correct ? 'rapida-correcta' : 'rapida-incorrecta'
  return answer.correct ? 'lenta-correcta' : 'lenta-incorrecta'
}

const average = (nums) => (nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : null)

function median(nums) {
  if (!nums.length) return null
  const sorted = nums.slice().sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

const emptyBucket = () => ({
  total: 0,
  correct: 0,
  times: [],
  classifications: { 'rapida-correcta': 0, 'rapida-incorrecta': 0, 'lenta-correcta': 0, 'lenta-incorrecta': 0 },
})

function addToBucket(bucket, answer, classification) {
  bucket.total += 1
  if (answer.correct) bucket.correct += 1
  bucket.times.push(answer.timeMs)
  if (classification) bucket.classifications[classification] += 1
}

const finalizeBucket = (bucket) => ({
  total: bucket.total,
  correct: bucket.correct,
  accuracy: bucket.total ? bucket.correct / bucket.total : null,
  avgMs: average(bucket.times),
  medianMs: median(bucket.times),
  classifications: bucket.classifications,
})

/** Resume una sesión: general, por módulo y, dentro de cada módulo, por competencia (el nombre se repite entre módulos). */
export function summarizeSession(session) {
  const scored = session.answers.filter((a) => a.correct != null)
  const dontKnow = session.answers.filter((a) => a.dontKnow).length
  if (!scored.length) {
    return { total: 0, dontKnow, overall: finalizeBucket(emptyBucket()), byModule: {}, fastest: [], slowest: [], tips: [] }
  }

  const overall = emptyBucket()
  const raw = {}
  for (const answer of scored) {
    const classification = classify(answer)
    addToBucket(overall, answer, classification)
    raw[answer.module] ??= { bucket: emptyBucket(), byCompetencia: {} }
    addToBucket(raw[answer.module].bucket, answer, classification)
    const comp = answer.competencia || 'Sin competencia'
    raw[answer.module].byCompetencia[comp] ??= emptyBucket()
    addToBucket(raw[answer.module].byCompetencia[comp], answer, classification)
  }

  const byModule = {}
  for (const [moduleId, entry] of Object.entries(raw)) {
    const byCompetencia = Object.fromEntries(Object.entries(entry.byCompetencia).map(([c, b]) => [c, finalizeBucket(b)]))
    byModule[moduleId] = { ...finalizeBucket(entry.bucket), byCompetencia }
  }

  const bySpeed = scored.slice().sort((a, b) => a.timeMs - b.timeMs)
  const summary = {
    total: scored.length,
    dontKnow,
    overall: finalizeBucket(overall),
    byModule,
    fastest: bySpeed.slice(0, 3),
    slowest: bySpeed.slice(-3).reverse(),
  }
  summary.tips = generateTips(summary)
  return summary
}

export function generateTips(summary) {
  const tips = []
  const total = summary.overall.total
  if (total < 3) return tips
  const c = summary.overall.classifications

  if (summary.overall.accuracy != null && summary.overall.accuracy < 0.6) {
    tips.push('Tu precisión global está por debajo del 60 %: antes de entrenar velocidad, refuerza contenido en los módulos con más errores.')
  }
  if (c['rapida-incorrecta'] / total > 0.25) {
    tips.push('Tienes bastantes respuestas rápidas pero incorrectas: puede ser afán. Lee la pregunta completa antes de mirar las opciones.')
  }
  if (c['lenta-correcta'] / total > 0.25) {
    tips.push('Varias respuestas correctas te tomaron más tiempo del objetivo: dominas el contenido, pero te falta fluidez. Practica con cronómetro visible.')
  }
  if (c['lenta-incorrecta'] / total > 0.2) {
    tips.push('Hay un grupo de preguntas lentas e incorrectas: son la prioridad de estudio. Revísalas en el repaso.')
  }
  for (const [moduleId, m] of Object.entries(summary.byModule)) {
    if (m.total < 4) continue
    const slow = m.classifications['lenta-correcta']
    // Al menos 2 casos reales: con muestras chicas una sola lenta ya cruza cualquier umbral.
    if (slow >= 2 && slow / m.total > 0.3) {
      tips.push(`En ${moduleId} superas el tiempo objetivo en varias preguntas que sí respondes bien: practica lectura selectiva o eliminación rápida de opciones antes de decidir.`)
    }
  }
  return tips
}

/** Tiempo promedio de esta sesión frente al de sesiones previas. */
export function computeTrend(current, previousSessions) {
  const previous = (previousSessions ?? []).map(summarizeSession).filter((s) => s.total > 0)
  if (!previous.length) return null
  const previousAvgMs = average(previous.map((s) => s.overall.avgMs))
  const currentAvgMs = current.overall.avgMs
  if (previousAvgMs == null || currentAvgMs == null) return null
  return { previousAvgMs, currentAvgMs, deltaMs: currentAvgMs - previousAvgMs }
}
