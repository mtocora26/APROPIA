/**
 * Índice de preguntas Saber armado a partir de los bancos (`src/content/saber`).
 * Recibe los datos por parámetro para poder probarlo con bancos chicos.
 *
 * Fuentes de preguntas:
 *  - oficial: cuadernillos ICFES de cada módulo (RC, LC, CC, IN, FP, DS, PC).
 *  - extra:   otros cuadernillos oficiales (Saber Pro 2026, Saber TyT, Saber 11); solo los usa el entrenamiento.
 *  - generado: banco de entrenamiento propio (no es del ICFES).
 *  - simulacro2: simulacro interno 2026-2.
 * El ensayo (CE) no se califica solo y queda fuera de la práctica.
 */
import { buildVariant, isVariantId, newVariantIds } from './variants.js'

/** Oficiales de un nivel más básico que Saber Pro. */
export const BASIC_OFFICIAL_BANKS = ['TYT', 'S11', 'TYTLC', 'S11LC']
export const EXTRA_OFFICIAL_BANKS = ['LC26', ...BASIC_OFFICIAL_BANKS]
/**
 * Lectura Crítica reutiliza un número limitado de textos en sus plantillas: sirven para practicar, pero verlos
 * de nuevo mediría memoria, así que no cuentan para dominar un tema.
 */
const PRACTICE_ONLY_TEMPLATES = ['LC']
const MAX_REPEAT_TRIES = 40

const scored = (q) => q.kind === 'single-select'

export function buildCatalog({ modules, banks, explanations = {}, trainingMeta = {}, topics = {}, templates = {}, duplicates = [] }) {
  const choiceModules = modules.filter((m) => m.kind === 'single-select')
  const questionsById = new Map()
  const contextsById = new Map()
  for (const bank of Object.values(banks)) {
    for (const q of bank.QUESTIONS) questionsById.set(q.id, q)
    for (const c of bank.CONTEXTS) contextsById.set(c.id, c)
  }

  const bank = (key) => (banks[key]?.QUESTIONS ?? []).filter(scored)
  const officialOf = (moduleId) => bank(moduleId).filter((q) => !q.generated)
  const generatedOf = (moduleId) => bank('GEN').filter((q) => q.module === moduleId)
  const simulacro2Of = (moduleId) => bank('S2').filter((q) => q.module === moduleId)
  // El ICFES repite algunas preguntas entre cuadernillos: se practican una sola vez.
  const repeated = new Set(duplicates)
  const extraOf = (moduleId) => EXTRA_OFFICIAL_BANKS.flatMap((key) => bank(key)).filter((q) => q.module === moduleId && !repeated.has(q.id))

  // Saber TyT y Saber 11 sirven para practicar, pero son de un nivel más básico.
  const basicIds = new Set(BASIC_OFFICIAL_BANKS.flatMap((key) => bank(key)).map((q) => q.id))

  const sameCase = (a, b) => a.prompt === b.prompt && JSON.stringify(a.context) === JSON.stringify(b.context)
  /** Preguntas nuevas del tema. Con pocos textos, el azar puede repetir uno en la misma prueba: se sortea otra vez. */
  function newVariants(moduleId, topic, count) {
    const out = []
    for (const id of newVariantIds(templates, moduleId, topic, count)) {
      let question = buildVariant(templates, id)
      const [, , , templateId] = id.split(':')
      for (let i = 0; i < MAX_REPEAT_TRIES && out.some((q) => sameCase(q, question)); i += 1) {
        const [again] = newVariantIds({ [moduleId]: { [topic]: templates[moduleId][topic].filter((t) => t.id === templateId) } }, moduleId, topic, 1)
        question = buildVariant(templates, again)
      }
      out.push(question)
    }
    return out
  }

  return {
    isProLevel: (q) => !basicIds.has(q.id),
    variantsCount: (moduleId) => !PRACTICE_ONLY_TEMPLATES.includes(moduleId),
    modules,
    choiceModules,
    questionsById,
    getModule: (id) => modules.find((m) => m.id === id) ?? null,
    getQuestion: (id) => questionsById.get(id) ?? buildVariant(templates, id),
    /** La pregunta de una entrada de repaso. Si es de plantilla, trae un caso nuevo cada vez. */
    reviewQuestion: (key) =>
      isVariantId(key) ? buildVariant(templates, `${key}:${Math.floor(Math.random() * 2 ** 32).toString(36)}`) : (questionsById.get(key) ?? null),
    getContext: (id) => (id ? contextsById.get(id) ?? null : null),
    explanationFor: (q) => explanations[q.id] ?? q.explanation ?? null,
    trainingMetaFor: (q) => trainingMeta[q.id] ?? q.meta ?? null,
    hasVariants: (moduleId, topic) => Boolean(templates[moduleId]?.[topic]?.length),
    newVariants,
    topics,
    officialOf,
    generatedOf,
    simulacro2Of,
    extraOf,
    simulacro2Areas: () => [...new Set(bank('S2').map((q) => q.module))],
    competenciasOf: (moduleId) => [...new Set(officialOf(moduleId).map((q) => q.competencia).filter(Boolean))],
  }
}
