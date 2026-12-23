import { CLASS_LOG_VERSION, DEFAULT_RATE, validateClassEntry } from './classLog.js'

export const CLASS_LOG_KEY = 'apropia.classes'

export class ClassLogStorageError extends Error {
  constructor(message, options) {
    super(message, options)
    this.name = 'ClassLogStorageError'
  }
}

/**
 * Registro de clases del tutor: `{ version, rate, classes: ClassEntry[] }`.
 * Es del tutor, no de un estudiante, así que vive en una clave global.
 */
export class ClassLogRepository {
  constructor({ storage = globalThis.localStorage, storageKey = CLASS_LOG_KEY } = {}) {
    this.storage = storage
    this.storageKey = storageKey
  }

  read() {
    let serialized
    try {
      serialized = this.storage.getItem(this.storageKey)
    } catch (error) {
      throw new ClassLogStorageError('No se pudieron leer las clases', { cause: error })
    }
    if (serialized === null) return { version: CLASS_LOG_VERSION, rate: DEFAULT_RATE, classes: [] }

    try {
      const data = JSON.parse(serialized)
      if (data?.version !== CLASS_LOG_VERSION || !Array.isArray(data.classes)) {
        throw new TypeError('formato desconocido')
      }
      data.classes.forEach(validateClassEntry)
      const rate = Number.isFinite(data.rate) && data.rate >= 0 ? data.rate : DEFAULT_RATE
      return { version: CLASS_LOG_VERSION, rate, classes: data.classes }
    } catch (error) {
      throw new ClassLogStorageError('Las clases guardadas no son válidas', { cause: error })
    }
  }

  add(entry) {
    validateClassEntry(entry)
    const data = this.read()
    return this.#write({ ...data, classes: [...data.classes, entry] })
  }

  remove(id) {
    const data = this.read()
    return this.#write({ ...data, classes: data.classes.filter((entry) => entry.id !== id) })
  }

  setRate(rate) {
    if (!Number.isFinite(rate) || rate < 0) throw new TypeError('La tarifa debe ser un número mayor o igual a 0')
    return this.#write({ ...this.read(), rate })
  }

  #write(data) {
    try {
      this.storage.setItem(this.storageKey, JSON.stringify(data))
    } catch (error) {
      throw new ClassLogStorageError('No se pudo guardar', { cause: error })
    }
    return data
  }
}
