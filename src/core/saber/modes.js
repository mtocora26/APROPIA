import { DEFAULT_GOAL, pickDaily } from './daily.js'
import { REVIEW_BATCH } from './review.js'
import { advance as advanceSession, buildModuleTimers, createSession, getCurrentQuestion, shuffle, start } from './engine.js'

export const SOURCES = ['oficial', 'generado', 'simulacro2']
export const EXPRESS_DURATIONS = [15, 30, 60]
export const VARIANTS_PER_TEST = 5

/** Modos de práctica, en el orden en que se ofrecen. */
export const MODES = [
  { id: 'today', title: 'Hoy', text: 'Tu meta del día: repaso pendiente y preguntas nuevas de todos los módulos.' },
  { id: 'review', title: 'Repaso', text: 'Lo que fallaste o respondiste lento, cuando toca y en tandas cortas.' },
  { id: 'practice', title: 'Práctica libre', text: 'Un módulo, con el reloj como referencia y sin corte.' },
  { id: 'simulation', title: 'Simulacro', text: 'Un módulo completo contra el reloj, al ritmo del examen.' },
  { id: 'express', title: 'Exprés', text: '15, 30 o 60 minutos mezclando las áreas que elijas.' },
  { id: 'training', title: 'Entrenamiento', text: 'Por tema, con pista y «No lo sé». Sin presión de tiempo.' },
  { id: 'simulacro2', title: 'Simulacro 2026-2', text: 'El simulacro interno, por área o todo junto.' },
]

function pool(catalog, moduleIds, sources) {
  return moduleIds.flatMap((id) => [
    ...(sources.includes('oficial') ? catalog.officialOf(id) : []),
    ...(sources.includes('generado') ? catalog.generatedOf(id) : []),
    ...(sources.includes('simulacro2') ? catalog.simulacro2Of(id) : []),
  ])
}

/** Cuántas preguntas quedarían con esa selección (la pantalla lo avisa antes de empezar). */
export const expressCount = (catalog, modules, sources) => pool(catalog, modules, sources).length

/** Oficiales de un módulo para entrenar: su cuadernillo más los bancos extra (TyT, Saber 11). */
function trainingOfficial(catalog, moduleId) {
  return [...catalog.officialOf(moduleId), ...catalog.extraOf(moduleId)]
}

/** Módulos con banco de entrenamiento propio. */
export const trainingModules = (catalog) => catalog.choiceModules.filter((m) => catalog.generatedOf(m.id).length > 0)

export function trainingPool(catalog, { moduleId = 'Todas', source = 'todas', topic = null, competencia = null, contextId = null } = {}) {
  const ids = moduleId === 'Todas' ? trainingModules(catalog).map((m) => m.id) : [moduleId]
  let list = ids.flatMap((id) => [...trainingOfficial(catalog, id), ...catalog.generatedOf(id)])
  if (source === 'oficial') list = list.filter((q) => !q.generated)
  else if (source === 'propio') list = list.filter((q) => q.generated)
  if (topic) list = list.filter((q) => catalog.trainingMetaFor(q)?.topic === topic)
  if (competencia) list = list.filter((q) => q.competencia === competencia)
  if (contextId) list = list.filter((q) => q.contextId === contextId)
  return list
}

export const simulacro2Count = (catalog, area = 'Todas') =>
  area === 'Todas' ? catalog.simulacro2Areas().reduce((n, id) => n + catalog.simulacro2Of(id).length, 0) : catalog.simulacro2Of(area).length

function empty(message) {
  throw new Error(message)
}

/**
 * Arma y arranca una sesión. `options` según el modo:
 *  practice {moduleId, competencia?} · simulation {moduleId} · express {durationMinutes, modules, sources}
 *  review {moduleFilter?, dueIds} · training {moduleId?, source?, topic?, competencia?, contextId?, seenIds?} · simulacro2 {area?}
 */
export function startMode(catalog, mode, options = {}, now = Date.now()) {
  const timers = buildModuleTimers(catalog.modules)
  const begin = (config) => start(createSession(config, now), now)

  switch (mode) {
    case 'today': {
      const goal = options.goal ?? DEFAULT_GOAL
      const dueQuestions = (options.dueIds ?? []).map((id) => catalog.reviewQuestion(id)).filter(Boolean)
      const pools = catalog.choiceModules.map((m) => catalog.officialOf(m.id)).filter((p) => p.length)
      const list = pickDaily({ goal, dueQuestions, pools, seenIds: new Set(options.seenIds ?? []), shuffle })
      if (!list.length) empty('No hay preguntas para la meta de hoy.')
      return begin({ mode, moduleTimers: timers, areaFilter: 'Hoy', questions: list })
    }
    case 'practice': {
      let list = catalog.officialOf(options.moduleId)
      if (options.competencia) list = list.filter((q) => q.competencia === options.competencia)
      if (!list.length) empty('No hay preguntas para ese filtro.')
      return begin({ mode, moduleFilter: options.moduleId, moduleTimers: timers, questions: shuffle(list) })
    }
    case 'simulation': {
      const meta = catalog.getModule(options.moduleId)
      const list = catalog.officialOf(options.moduleId)
      if (!meta || !list.length) empty('No hay preguntas para ese módulo.')
      // Tiempo del bloque: todas las preguntas del módulo al ritmo objetivo.
      return begin({ mode, moduleFilter: options.moduleId, moduleTimers: timers, totalTimeLimitMs: list.length * meta.targetSeconds * 1000, questions: shuffle(list) })
    }
    case 'express': {
      if (!EXPRESS_DURATIONS.includes(options.durationMinutes)) empty('La duración debe ser 15, 30 o 60 minutos.')
      const modules = options.modules ?? []
      const sources = options.sources ?? []
      if (!modules.length) empty('Marca al menos un área para practicar.')
      if (!sources.length) empty('Marca al menos una fuente de preguntas.')
      const list = pool(catalog, modules, sources)
      if (!list.length) empty('No hay preguntas con esa combinación de áreas y fuentes.')
      const all = catalog.choiceModules.map((m) => m.id)
      const session = begin({
        mode,
        areaFilter: modules.length === all.length && all.every((id) => modules.includes(id)) ? 'Todas' : modules.join('+'),
        durationMinutes: options.durationMinutes,
        moduleTimers: timers,
        totalTimeLimitMs: options.durationMinutes * 60_000,
        questions: shuffle(list),
      })
      session.pool = list // para rebarajar si se agota antes del tiempo
      return session
    }
    case 'review': {
      // Vienen por prioridad: la tanda son las primeras.
      const list = (options.dueIds ?? []).map((id) => catalog.reviewQuestion(id)).filter(Boolean).slice(0, REVIEW_BATCH)
      if (!list.length) return null // nada pendiente
      return begin({ mode, moduleFilter: options.moduleFilter ?? null, moduleTimers: timers, questions: shuffle(list) })
    }
    case 'training': {
      // Prueba del tema: datos nuevos cada vez, sin pista.
      if (options.variants) {
        const fresh = catalog.newVariants(options.moduleId, options.topic, VARIANTS_PER_TEST)
        if (!fresh.length) empty('Ese tema todavía no tiene preguntas con datos variables.')
        return begin({ mode, moduleFilter: options.moduleId, topic: options.topic, moduleTimers: {}, questions: fresh })
      }
      const list = trainingPool(catalog, options)
      if (!list.length) empty('No hay preguntas de entrenamiento para ese filtro. Prueba con otra fuente o tema.')
      // Con tema se continúa donde quedaste: solo las que faltan. Si ya respondiste todas, se repasan completas.
      const seen = new Set(options.topic ? options.seenIds ?? [] : [])
      const pending = list.filter((q) => !seen.has(q.id))
      const left = pending.length ? pending : list
      // Con un texto elegido: en el orden del cuadernillo. Con tema: primero las oficiales (la referencia de cómo pregunta el ICFES) y luego las propias.
      const questions = options.contextId ? left : options.topic ? [...shuffle(left.filter((q) => !q.generated)), ...shuffle(left.filter((q) => q.generated))] : shuffle(left)
      const session = begin({ mode, moduleFilter: !options.moduleId || options.moduleId === 'Todas' ? null : options.moduleId, topic: options.topic ?? null, moduleTimers: {}, questions })
      session.offset = list.length - left.length // ya respondidas, para numerar sobre el total del tema
      return session
    }
    case 'simulacro2': {
      const area = options.area ?? 'Todas'
      const list = area === 'Todas' ? catalog.simulacro2Areas().flatMap((id) => catalog.simulacro2Of(id)) : catalog.simulacro2Of(area)
      if (!list.length) empty('No hay preguntas para ese filtro.')
      return begin({ mode, moduleFilter: area === 'Todas' ? null : area, areaFilter: `S2-${area}`, moduleTimers: timers, questions: shuffle(list) })
    }
    default:
      return empty(`Modo desconocido: ${mode}`)
  }
}

/**
 * Avanza a la siguiente pregunta. Devuelve false si no hay más. En exprés, si el banco se agota antes
 * del tiempo, lo rebaraja evitando repetir la que se acaba de responder.
 */
export function nextQuestion(session, now = Date.now()) {
  const last = session.currentIndex >= session.questions.length - 1
  if (last) {
    if (session.mode !== 'express' || !session.pool?.length) return false
    const current = getCurrentQuestion(session)
    const again = shuffle(session.pool)
    if (again.length > 1 && again[0].id === current.id) [again[0], again[1]] = [again[1], again[0]]
    session.questions = session.questions.concat(again)
  }
  advanceSession(session, now)
  return true
}
