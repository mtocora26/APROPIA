import { VERBS } from '../../decks/verbData.js'
import { ingOf } from '../../decks/verbForms.js'

// Menos escritura: la mayoría de ejercicios `typed` pasan a elección (reconocer es menos
// cansado que recordar y escribir). Se conserva uno por lección como recuerdo activo.
// En los repasos (`reviewExercises`) no se conserva ninguno, y la escritura libre (`open`)
// pasa a `writingExercises`: solo entra a la práctica si el estudiante la pide.
const KEPT_TYPED_PER_LESSON = 1
const DISTRACTORS = 2

const norm = (text) => String(text).toLowerCase()

function hash(text) {
  return [...text].reduce((total, char) => (total * 31 + char.codePointAt(0)) >>> 0, 7)
}

const byHash = (seed) => (a, b) => hash(seed + a) - hash(seed + b)

// «isn't» y «is not» son la misma respuesta: nunca deben aparecer como opciones distintas.
const meaning = (text) => norm(text).replace(/n't\b/g, ' not')

// Auxiliares que se confunden entre sí. La polaridad no se mezcla: «She ___ studying» admite
// was y wasn't, así que mezclarlas dejaría dos respuestas posibles.
const FAMILIES = [
  ['am', 'is', 'are'],
  ['am not', 'is not', 'are not'],
  ['was', 'were'],
  ['was not', 'were not'],
  ['do', 'does', 'did'],
  ['do not', 'does not', 'did not'],
  ['have', 'has', 'had'],
  ['have not', 'has not', 'had not'],
]
// was/were solo tiene dos formas: did/didn't es el error típico («I did was…»).
const NEIGHBOR = new Map([
  [FAMILIES[2], ['did']],
  [FAMILIES[3], ['did not']],
])
const familyOf = (phrase) => FAMILIES.find((family) => family.includes(meaning(phrase)))

// Escribe el auxiliar como la respuesta: con contracción (wasn't) o sin ella (was not), y con su mayúscula.
function styled(member, answer) {
  const contracted = /n't\b/.test(answer) && member !== 'am not'
  const result = contracted ? member.replace(' not', "n't") : member
  return /^[A-Z]/.test(answer) ? result[0].toUpperCase() + result.slice(1) : result
}

// La forma «lógica» pero incorrecta (goed, studyed): el error típico de quien aplica la regla a todo.
const regularPast = (verb) => (verb.endsWith('e') ? `${verb}d` : `${verb}ed`)

// Opciones del mismo aspecto que la respuesta (misma cantidad de palabras y mismo final).
const shape = (text) => `${text.trim().split(/\s+/).length}:${/ing$/.test(text) ? 'ing' : /ed$/.test(text) ? 'ed' : ''}`
const isAuxiliary = (text) => FAMILIES.some((family) => family.includes(meaning(text)))

const BASE_BY_ING = new Map(VERBS.map((verb) => [ingOf(verb.base), verb.base]))
const VERB_BY_PARTICIPLE = new Map(VERBS.map((verb) => [verb.participle, verb]))

// El resto de «was reading» / «has gone», mal conjugado: «was read», «has went».
function wrongRest(rest) {
  if (BASE_BY_ING.has(rest)) return [BASE_BY_ING.get(rest)]
  const verb = VERB_BY_PARTICIPLE.get(rest)
  if (!verb) return []
  return [verb.past, verb.base].filter((form) => form !== rest)
}

function auxiliaryDistractors(answer) {
  const direct = familyOf(answer)
  if (direct) {
    const same = direct.filter((member) => member !== meaning(answer))
    const extra = (NEIGHBOR.get(direct) ?? []).filter((member) => member !== meaning(answer))
    return [...same, ...extra].map((member) => styled(member, answer))
  }

  // «was reading» → «were reading» (otro auxiliar) y «was read» (verbo mal conjugado).
  const [first, ...rest] = answer.trim().split(/\s+/)
  const family = rest.length > 0 && familyOf(first)
  if (!family) return null
  const swapped = [...family, ...(NEIGHBOR.get(family) ?? [])]
    .filter((member) => member !== meaning(first))
    .map((member) => styled(member, first))
  const options = swapped.map((aux) => [aux, ...rest].join(' '))
  const misconjugated = rest.length === 1 ? wrongRest(rest[0]).map((form) => `${first} ${form}`) : []
  return [options[0], misconjugated[0], ...options.slice(1), ...misconjugated.slice(1)].filter(Boolean)
}

// Respuesta suelta que es una forma de un verbo conocido (gone, ate, studying): sus otras formas.
function otherFormsOf(answer) {
  const word = norm(answer)
  const verb = VERBS.find((item) => [item.past, item.participle, ingOf(item.base)].includes(word))
  if (!verb) return []
  const wrong = word.endsWith('ing') ? `${verb.base}ed` : regularPast(verb.base)
  return [verb.past, verb.participle, verb.base, wrong].filter((form) => form !== word)
}

function verbFormDistractors(exercise) {
  const base = exercise.sentence?.match(/^(\w+)\s*→/)?.[1]
  const verb = VERBS.find((item) => item.base === base)
  if (!verb) return base ? [regularPast(base)] : otherFormsOf(exercise.answer)
  // Error típico (goed, studyed) y las otras formas del verbo (gone, go).
  return [regularPast(verb.base), verb.participle, verb.past, verb.base]
}

function distractorsFor(exercise, pool) {
  const taken = new Set([exercise.answer, ...(exercise.alternatives ?? [])].map(meaning))
  const picked = []
  const add = (option) => {
    if (option && !taken.has(meaning(option))) {
      taken.add(meaning(option))
      picked.push(option)
    }
  }

  verbFormDistractors(exercise).forEach((option) => picked.length < DISTRACTORS && add(option))

  const auxiliaries = auxiliaryDistractors(exercise.answer)
  if (auxiliaries) {
    auxiliaries.forEach((option) => picked.length < DISTRACTORS && add(option))
    return picked.slice(0, DISTRACTORS)
  }

  // Resto de respuestas del módulo con el mismo aspecto; nunca un auxiliar suelto.
  const wanted = shape(exercise.answer)
  pool
    .filter((option) => shape(option) === wanted && !isAuxiliary(option))
    .sort(byHash(exercise.id))
    .forEach((option) => picked.length < DISTRACTORS && add(option))

  return picked.slice(0, DISTRACTORS)
}

/** A `typed` exercise as a 3-option `choice`, or null if no believable wrong options exist. */
function toChoice(exercise, pool, minDistractors) {
  const distractors = distractorsFor(exercise, pool)
  if (distractors.length < minDistractors) return null

  return {
    ...exercise,
    alternatives: undefined,
    type: 'choice',
    prompt: exercise.prompt.replace(/^Escribe\b/, 'Elige').replace(/^Forma negativa\./, 'Elige la forma negativa.'),
    options: [exercise.answer, ...distractors],
  }
}

function lightenLesson(lesson, pool) {
  let keptTyped = 0
  const exercises = lesson.exercises.map((exercise, index, all) => {
    if (exercise.type !== 'typed') return exercise

    const isLastTyped = !all.slice(index + 1).some((item) => item.type === 'typed')
    if (isLastTyped && keptTyped < KEPT_TYPED_PER_LESSON) {
      keptTyped += 1
      return exercise
    }

    return toChoice(exercise, pool, DISTRACTORS) ?? exercise
  })

  return { ...lesson, exercises }
}

const isWritingExercise = (exercise) => exercise.type === 'typed' || exercise.type === 'open'

// Repaso sin escritura: cada lección conserva al menos un ejercicio (si solo tenía de escribir, se queda uno).
function lightenReview(module, pool) {
  if (!module.reviewExercises) return module

  const converted = module.reviewExercises.map((exercise) =>
    exercise.type === 'typed' ? (toChoice(exercise, pool, 1) ?? exercise) : exercise,
  )
  const writing = converted.filter(isWritingExercise)
  const review = converted.filter((exercise) => !isWritingExercise(exercise))

  for (const lesson of module.lessons) {
    if (!review.some((exercise) => exercise.from === lesson.id)) {
      const spare = writing.find((exercise) => exercise.from === lesson.id)
      if (spare) review.push(spare)
    }
  }

  const rest = writing.filter((exercise) => !review.includes(exercise))
  return { ...module, reviewExercises: review, writingExercises: rest.length > 0 ? rest : undefined }
}

export function lightenWriting(module) {
  const typed = (exercises) => exercises.filter((item) => item.type === 'typed').map((item) => item.answer)
  const pool = [
    ...new Set([
      ...module.lessons.flatMap((lesson) => typed(lesson.exercises)),
      ...typed(module.reviewExercises ?? []),
    ]),
  ]

  const lessons = module.lessons.map((lesson) => lightenLesson(lesson, pool))
  return lightenReview({ ...module, lessons }, pool)
}
