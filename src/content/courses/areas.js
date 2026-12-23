import { COURSES } from './index.js'

// Áreas de estudio de la pantalla de inicio. Un curso nuevo se asigna en
// COURSE_AREA; si no aparece ahí cae en «Otros» y no se pierde.
export const AREAS = Object.freeze([
  { id: 'idiomas', title: 'Idiomas', icon: 'globe', blurb: 'Vocabulario, gramática y práctica' },
  { id: 'programacion', title: 'Programación', icon: 'terminal', blurb: 'Lógica, código y herramientas' },
  { id: 'otros', title: 'Otros', icon: 'layers', blurb: 'Más cursos' },
])

const COURSE_AREA = {
  'italian-a1': { area: 'idiomas', icon: 'flag' },
  'english-tenses': { area: 'idiomas', icon: 'chat' },
  'pseint-fundamentos': { area: 'programacion', icon: 'flow' },
  'python-bucles': { area: 'programacion', icon: 'loop' },
  'winforms-csharp': { area: 'programacion', icon: 'window' },
}

export function courseIcon(courseId) {
  return COURSE_AREA[courseId]?.icon ?? 'layers'
}

/** @returns {{ id: string, title: string, icon: string, blurb: string, courses: object[] }[]} only areas that have courses */
export function groupCoursesByArea(courses = COURSES) {
  return AREAS.map((area) => ({
    ...area,
    courses: courses.filter((course) => (COURSE_AREA[course.id]?.area ?? 'otros') === area.id),
  })).filter((area) => area.courses.length > 0)
}
