import { toRecord } from './engine.js'
import { DEFAULT_GOAL, MAX_GOAL, MIN_GOAL } from './daily.js'
import { applyAnswers, boxSummary, dueQuestionIds } from './review.js'

export const SABER_SESSIONS_KEY = 'apropia.saber.sessions'
export const SABER_REVIEW_KEY = 'apropia.saber.review'
export const SABER_SETTINGS_KEY = 'apropia.saber.settings'
export const SABER_STUDIED_KEY = 'apropia.saber.studied'
export const SABER_WRITING_KEY = 'apropia.saber.writing'
export const SABER_READING_KEY = 'apropia.saber.reading'
export const SABER_VERSION = 1
export const MAX_SABER_SESSIONS = 200
export const MAX_WRITING_REVIEWS = 60

export class SaberStorageError extends Error {
  constructor(message, options) {
    super(message, options)
    this.name = 'SaberStorageError'
  }
}

/**
 * Historial de sesiones y cola de repaso de la práctica Saber.
 * Las claves empiezan por `apropia.` y por eso se sincronizan con la base de datos como el resto.
 * Es del tutor, no de un estudiante: clave global.
 */
export class SaberRepository {
  constructor({ storage = globalThis.localStorage } = {}) {
    this.storage = storage
  }

  #read(key, fallback) {
    let raw
    try {
      raw = this.storage.getItem(key)
    } catch (error) {
      throw new SaberStorageError('No se pudo leer el progreso de Saber', { cause: error })
    }
    if (raw === null) return fallback
    try {
      const data = JSON.parse(raw)
      if (data?.version !== SABER_VERSION) throw new TypeError('formato desconocido')
      return data
    } catch (error) {
      throw new SaberStorageError('El progreso de Saber guardado no es válido', { cause: error })
    }
  }

  #write(key, data) {
    try {
      this.storage.setItem(key, JSON.stringify(data))
    } catch (error) {
      throw new SaberStorageError('No se pudo guardar el progreso de Saber', { cause: error })
    }
  }

  getSessions() {
    return this.#read(SABER_SESSIONS_KEY, { version: SABER_VERSION, sessions: [] }).sessions
  }

  getReviewState() {
    return this.#read(SABER_REVIEW_KEY, { version: SABER_VERSION, entries: {} }).entries
  }

  /**
   * Guarda la sesión, terminada o a medias, y actualiza la cola de repaso. Se llama tras cada respuesta, así nada
   * se pierde al salir. Una sesión con el mismo id no se duplica y cada respuesta entra al repaso una sola vez.
   */
  recordSession(session) {
    const record = toRecord(session)
    const sessions = this.getSessions()
    const saved = sessions.find((s) => s.id === record.id)
    const fresh = record.answers.slice(saved?.answers.length ?? 0)
    if (saved && !fresh.length && saved.endedAt === record.endedAt) return record
    const next = saved ? sessions.map((s) => (s === saved ? record : s)) : [...sessions, record].slice(-MAX_SABER_SESSIONS)
    this.#write(SABER_SESSIONS_KEY, { version: SABER_VERSION, sessions: next })
    this.#write(SABER_REVIEW_KEY, { version: SABER_VERSION, entries: applyAnswers(this.getReviewState(), fresh) })
    return record
  }

  /** Temas de la ruta que marcaste como estudiados (`RC:porcentajes`). */
  getStudied() {
    return this.#read(SABER_STUDIED_KEY, { version: SABER_VERSION, topics: [] }).topics
  }

  setStudied(key, studied) {
    const rest = this.getStudied().filter((k) => k !== key)
    this.#write(SABER_STUDIED_KEY, { version: SABER_VERSION, topics: studied ? [...rest, key] : rest })
  }

  /** Meta de preguntas por día. */
  getSettings() {
    const saved = this.#read(SABER_SETTINGS_KEY, null)
    const goal = Number(saved?.goal)
    return { goal: Number.isInteger(goal) && goal >= MIN_GOAL && goal <= MAX_GOAL ? goal : DEFAULT_GOAL }
  }

  saveSettings(settings) {
    const next = { ...this.getSettings(), ...settings }
    this.#write(SABER_SETTINGS_KEY, { version: SABER_VERSION, ...next })
    return this.getSettings()
  }

  /**
   * Comunicación Escrita: tema elegido, borradores por tema (`{ plan, paragraphs, essay, checks, marks }`),
   * ejercicios vistos, etapas hechas, revisiones guardadas y el ensayo con reloj en curso.
   */
  getWriting() {
    return { topicId: null, drafts: {}, seen: [], done: [], reviews: [], exam: null, ...this.#read(SABER_WRITING_KEY, {}) }
  }

  saveWriting(writing) {
    this.#write(SABER_WRITING_KEY, { ...writing, version: SABER_VERSION, reviews: writing.reviews.slice(-MAX_WRITING_REVIEWS) })
  }

  /** Lecturas con plantilla: `{ [contextId]: { tema, tesis, partes, intencion, done } }`. */
  getReadings() {
    return this.#read(SABER_READING_KEY, { version: SABER_VERSION, texts: {} }).texts
  }

  saveReading(contextId, answers) {
    this.#write(SABER_READING_KEY, { version: SABER_VERSION, texts: { ...this.getReadings(), [contextId]: answers } })
  }

  /** Ids de las preguntas que ya respondiste alguna vez. */
  answeredIds() {
    return new Set(this.getSessions().flatMap((s) => s.answers.map((a) => a.questionId)))
  }

  dueQuestionIds(moduleFilter = null) {
    return dueQuestionIds(this.getReviewState(), moduleFilter)
  }

  boxSummary() {
    return boxSummary(this.getReviewState())
  }

  clear() {
    this.storage.removeItem(SABER_SESSIONS_KEY)
    this.storage.removeItem(SABER_REVIEW_KEY)
    this.storage.removeItem(SABER_STUDIED_KEY)
    this.storage.removeItem(SABER_WRITING_KEY)
    this.storage.removeItem(SABER_READING_KEY)
  }
}
