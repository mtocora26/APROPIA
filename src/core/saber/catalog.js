/**
 * Índice de preguntas Saber armado a partir de los bancos (`src/content/saber`).
 * Recibe los datos por parámetro para poder probarlo con bancos chicos.
 *
 * Fuentes de preguntas:
 *  - oficial: cuadernillos ICFES de cada módulo (RC, LC, CC, IN, FP, DS, PC).
 *  - extra:   bancos oficiales de otros exámenes (Saber TyT, Saber 11); solo los usa el entrenamiento.
 *  - generado: banco de entrenamiento propio (no es del ICFES).
 *  - simulacro2: simulacro interno 2026-2.
 * El ensayo (CE) no se califica solo y queda fuera de la práctica.
 */
import { buildVariant, newVariantIds } from './variants.js'

export const EXTRA_OFFICIAL_BANKS = ['TYT', 'S11']

const scored = (q) => q.kind === 'single-select'

export function buildCatalog({ modules, banks, explanations = {}, trainingMeta = {}, topics = {}, templates = {} }) {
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
  const extraOf = (moduleId) => EXTRA_OFFICIAL_BANKS.flatMap((key) => bank(key)).filter((q) => q.module === moduleId)

  // Saber TyT y Saber 11 sirven para practicar, pero son de un nivel más básico.
  const basicIds = new Set(EXTRA_OFFICIAL_BANKS.flatMap((key) => bank(key)).map((q) => q.id))

  return {
    isProLevel: (q) => !basicIds.has(q.id),
    modules,
    choiceModules,
    questionsById,
    getModule: (id) => modules.find((m) => m.id === id) ?? null,
    getQuestion: (id) => questionsById.get(id) ?? buildVariant(templates, id),
    getContext: (id) => (id ? contextsById.get(id) ?? null : null),
    explanationFor: (q) => explanations[q.id] ?? q.explanation ?? null,
    trainingMetaFor: (q) => trainingMeta[q.id] ?? q.meta ?? null,
    hasVariants: (moduleId, topic) => Boolean(templates[moduleId]?.[topic]?.length),
    newVariants: (moduleId, topic, count) => newVariantIds(templates, moduleId, topic, count).map((id) => buildVariant(templates, id)),
    topics,
    officialOf,
    generatedOf,
    simulacro2Of,
    extraOf,
    simulacro2Areas: () => [...new Set(bank('S2').map((q) => q.module))],
    competenciasOf: (moduleId) => [...new Set(officialOf(moduleId).map((q) => q.competencia).filter(Boolean))],
  }
}
