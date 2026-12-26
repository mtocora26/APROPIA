import { ACADEMY_RESOURCES, EXTERNAL_RESOURCES } from '../../content/aplika/resources.js'
import { ResourceRepository } from '../../core/resources/ResourceRepository.js'

export const resourceRepository = new ResourceRepository()

const BUILT_IN = [...ACADEMY_RESOURCES, ...EXTERNAL_RESOURCES.map((item) => ({ ...item, external: true }))]

/** The academy's material, the picked external one (`external: true`) plus the tutor's links (`own: true`), and the error when the saved ones cannot be read. */
export function loadResources(repository = resourceRepository) {
  try {
    return { resources: [...BUILT_IN, ...repository.read().resources.map((item) => ({ ...item, own: true }))], error: null }
  } catch (error) {
    return { resources: BUILT_IN, error }
  }
}
