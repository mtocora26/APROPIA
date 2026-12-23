import { ACADEMY_RESOURCES } from '../../content/aplika/resources.js'
import { ResourceRepository } from '../../core/resources/ResourceRepository.js'

export const resourceRepository = new ResourceRepository()

/** The academy's material plus the tutor's links (`own: true`), and the error when the saved ones cannot be read. */
export function loadResources(repository = resourceRepository) {
  try {
    return { resources: [...ACADEMY_RESOURCES, ...repository.read().resources.map((item) => ({ ...item, own: true }))], error: null }
  } catch (error) {
    return { resources: ACADEMY_RESOURCES, error }
  }
}
