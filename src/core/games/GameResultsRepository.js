export const GAME_RESULTS_KEY = 'apropia.gameResults'
export const GAME_RESULTS_VERSION = 1
export const MAX_SESSIONS = 300

export class GameResultsStorageError extends Error {
  constructor(message, options) {
    super(message, options)
    this.name = 'GameResultsStorageError'
  }
}

/**
 * Rondas jugadas, para repasar qué se falló: `{ version, sessions: Session[] }`
 *   Session { id, juego, fecha: ISO, resultados: Result[] }
 * Es del tutor (como el registro de clases), no de un estudiante: clave global.
 */
export class GameResultsRepository {
  constructor({ storage = globalThis.localStorage, storageKey = GAME_RESULTS_KEY } = {}) {
    this.storage = storage
    this.storageKey = storageKey
  }

  read() {
    let serialized
    try {
      serialized = this.storage.getItem(this.storageKey)
    } catch (error) {
      throw new GameResultsStorageError('No se pudieron leer los resultados', { cause: error })
    }
    if (serialized === null) return { version: GAME_RESULTS_VERSION, sessions: [] }
    try {
      const data = JSON.parse(serialized)
      if (data?.version !== GAME_RESULTS_VERSION || !Array.isArray(data.sessions)) throw new TypeError('formato desconocido')
      return data
    } catch (error) {
      throw new GameResultsStorageError('Los resultados guardados no son válidos', { cause: error })
    }
  }

  add(session) {
    if (!session?.id || !session.juego || !Array.isArray(session.resultados)) throw new TypeError('La sesión no es válida')
    const data = this.read()
    return this.#write({ ...data, sessions: [...data.sessions, session].slice(-MAX_SESSIONS) })
  }

  /** Adds the session, or replaces the one with the same id (a game saves after every answer). */
  upsert(session) {
    if (!session?.id || !session.juego || !Array.isArray(session.resultados)) throw new TypeError('La sesión no es válida')
    const data = this.read()
    const at = data.sessions.findIndex((item) => item.id === session.id)
    const sessions = at === -1 ? [...data.sessions, session] : data.sessions.map((item, i) => (i === at ? session : item))
    return this.#write({ ...data, sessions: sessions.slice(-MAX_SESSIONS) })
  }

  /** Sessions of one game, newest last. */
  byGame(juego) {
    return this.read().sessions.filter((session) => session.juego === juego)
  }

  clear() {
    return this.#write({ version: GAME_RESULTS_VERSION, sessions: [] })
  }

  #write(data) {
    try {
      this.storage.setItem(this.storageKey, JSON.stringify(data))
    } catch (error) {
      throw new GameResultsStorageError('No se pudo guardar', { cause: error })
    }
    return data
  }
}
