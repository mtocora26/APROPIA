// The app menu: four sections on top and, beside the page, the few places of the section you are in.
import { APLIKA_ARCADE_PATH, APLIKA_CLASSES_PATH, APLIKA_GAMES_PATH, APLIKA_PATH, APLIKA_STUDENTS_PATH } from '../features/aplika/paths.js'
import { coursePath } from '../features/lessons/paths.js'
import { NOTES_UPLOAD_PATH } from '../features/routes/paths.js'
import { SABER_PATH } from '../features/saber/paths.js'

export const TODAY_PATH = '/hoy'
export const LEARN_PATH = '/aprendo'
export const LANGUAGES_PATH = '/idiomas'
export const LANGUAGE_COURSE_IDS = ['english-tenses', 'italian-a1']

/** `path` is `base` or something under it. */
const under = (path, ...bases) => bases.some((base) => path === base || path.startsWith(`${base}/`))

const LANGUAGE_PATHS = [LANGUAGES_PATH, '/ingles', '/frances', '/cuestionarios', '/flashcards', '/verbos', ...LANGUAGE_COURSE_IDS.map(coursePath)]
const inLanguages = (path) => under(path, ...LANGUAGE_PATHS) || path === '/practica'

const item = (to, label, icon, match = (path) => under(path, to)) => ({ to, label, icon, match })

/** `to` is the page of the section itself; `items` go in the side column. */
const section = (id, label, icon, to, items) => ({
  id,
  label,
  icon,
  to,
  items,
  match: (path) => path === to || items.some((entry) => entry.match(path)),
})

export const SECTIONS = [
  section('hoy', 'Hoy', 'bolt', TODAY_PATH, []),
  section('aprendo', 'Aprendo', 'layers', LEARN_PATH, [
    item(LANGUAGES_PATH, 'Idiomas', 'globe', inLanguages),
    item(SABER_PATH, 'Saber', 'trophy'),
  ]),
  section('enseno', 'Enseño', 'users', APLIKA_PATH, [
    item(APLIKA_CLASSES_PATH, 'Clases', 'file', (path) => under(path, APLIKA_CLASSES_PATH, '/recap', '/tutoria')),
    item(APLIKA_GAMES_PATH, 'Juegos', 'play', (path) => under(path, APLIKA_GAMES_PATH, APLIKA_ARCADE_PATH)),
    item(APLIKA_STUDENTS_PATH, 'Estudiantes', 'users'),
  ]),
  section('biblioteca', 'Biblioteca', 'route', '/inicio', [
    item('/inicio', 'Cursos', 'layers', (path) => under(path, '/inicio', '/curso', '/clase', '/laboratorio') && !inLanguages(path)),
    item(NOTES_UPLOAD_PATH, 'Apuntes', 'upload', (path) => under(path, NOTES_UPLOAD_PATH, '/ruta')),
    item('/reto', 'Reto', 'flag'),
  ]),
]

export const sectionOf = (path) => SECTIONS.find((entry) => entry.match(path))
