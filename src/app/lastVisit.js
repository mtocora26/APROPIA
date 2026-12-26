// Where the tutor was last studying, to continue from "Hoy". It stays on this device (`apropia.__` is never synced):
// it changes on every page and two devices would only fight over it.
import { LANGUAGES_PATH, LEARN_PATH, sectionOf } from './navigation.js'

const KEY = 'apropia.__ultimo'

/** A page where something is studied: not the menu pages that only lead to one. */
const isStudy = (path) => path !== LEARN_PATH && path !== LANGUAGES_PATH && ['aprendo', 'biblioteca'].includes(sectionOf(path)?.id)

export function rememberVisit(path, storage = globalThis.localStorage) {
  if (!isStudy(path)) return
  try {
    storage.setItem(KEY, path)
  } catch {
    // Without storage "Hoy" just has nothing to continue.
  }
}

export function lastVisit(storage = globalThis.localStorage) {
  try {
    const path = storage.getItem(KEY)
    return path && isStudy(path) ? path : null
  } catch {
    return null
  }
}
