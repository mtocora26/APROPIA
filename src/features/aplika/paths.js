/** Aplika: the tutor's private area (classes and the games taught in them). Everything under it needs a session. */
export const APLIKA_PATH = '/aplika'
export const APLIKA_CLASSES_PATH = '/aplika/clases'
export const APLIKA_GAMES_PATH = '/aplika/juegos'
export const APLIKA_GAMES_HISTORY_PATH = '/aplika/juegos/historial'
export const APLIKA_ARCADE_PATH = '/aplika/arcade'
export const APLIKA_STUDENTS_PATH = '/aplika/estudiantes'

/** Material and games of one topic. It is a view of the games page, so it needs no route of its own. */
export const aplikaTopicPath = (id) => `${APLIKA_GAMES_PATH}?tema=${id}`
export const aplikaGamePath = (id) => `${APLIKA_GAMES_PATH}/${id}`
export const aplikaArcadePath = (id) => `${APLIKA_ARCADE_PATH}/${id}`

/** Old addresses (before Aplika) and where they lead now. */
export const LEGACY_REDIRECTS = [
  ['/mis-clases', APLIKA_CLASSES_PATH],
  ['/estudiantes', APLIKA_STUDENTS_PATH],
  ['/juegos/historial', APLIKA_GAMES_HISTORY_PATH],
  ['/juegos/:gameId', `${APLIKA_GAMES_PATH}/:gameId`],
  ['/juegos', APLIKA_GAMES_PATH],
  ['/arcade/:gameId', `${APLIKA_ARCADE_PATH}/:gameId`],
  ['/arcade', APLIKA_ARCADE_PATH],
]
