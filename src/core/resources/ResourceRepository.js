import { validateResource } from './resource.js'

export const RESOURCES_KEY = 'apropia.aplikaResources'
export const RESOURCES_VERSION = 1

export class ResourceStorageError extends Error {
  constructor(message, options) {
    super(message, options)
    this.name = 'ResourceStorageError'
  }
}

/** Links the tutor added to the topics: `{ version, resources: Resource[] }`. Global key, like the class log. */
export class ResourceRepository {
  constructor({ storage = globalThis.localStorage, storageKey = RESOURCES_KEY } = {}) {
    this.storage = storage
    this.storageKey = storageKey
  }

  read() {
    let serialized
    try {
      serialized = this.storage.getItem(this.storageKey)
    } catch (error) {
      throw new ResourceStorageError('No se pudieron leer tus recursos', { cause: error })
    }
    if (serialized === null) return { version: RESOURCES_VERSION, resources: [] }
    try {
      const data = JSON.parse(serialized)
      if (data?.version !== RESOURCES_VERSION || !Array.isArray(data.resources)) throw new TypeError('formato desconocido')
      data.resources.forEach(validateResource)
      return data
    } catch (error) {
      throw new ResourceStorageError('Tus recursos guardados no son válidos', { cause: error })
    }
  }

  add(resource) {
    validateResource(resource)
    const data = this.read()
    if (data.resources.some((item) => item.tema === resource.tema && item.url === resource.url)) {
      throw new TypeError('Ese enlace ya está en este tema')
    }
    return this.#write({ ...data, resources: [...data.resources, resource] })
  }

  remove(id) {
    const data = this.read()
    return this.#write({ ...data, resources: data.resources.filter((item) => item.id !== id) })
  }

  #write(data) {
    try {
      this.storage.setItem(this.storageKey, JSON.stringify(data))
    } catch (error) {
      throw new ResourceStorageError('No se pudo guardar', { cause: error })
    }
    return data
  }
}
