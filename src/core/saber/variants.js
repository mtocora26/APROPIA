/**
 * Preguntas con datos variables. El id (`VAR:RC:tema:plantilla:semilla`) basta para reconstruir la misma
 * pregunta, así que repaso, resultados y progreso las tratan como a las demás.
 */
import { shuffle } from './engine.js'

const PREFIX = 'VAR'
const LETTERS = ['A', 'B', 'C', 'D']
const MAX_TRIES = 50

/** Generador con semilla (mulberry32): la misma semilla da la misma secuencia. */
function seeded(seed) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const isVariantId = (id) => String(id).startsWith(`${PREFIX}:`)

export function buildVariant(templates, id) {
  const [prefix, moduleId, topic, templateId, seed] = String(id).split(':')
  const template = prefix === PREFIX && templates[moduleId]?.[topic]?.find((t) => t.id === templateId)
  if (!template) return null

  const rng = seeded(Number.parseInt(seed, 36))
  let draft
  // Repite el sorteo hasta que las cuatro opciones sean distintas.
  for (let i = 0; i < MAX_TRIES; i += 1) {
    draft = template.build(rng)
    if (new Set([draft.correct, ...draft.wrong.map((w) => w.text)]).size === LETTERS.length) break
  }

  const options = shuffle([{ text: draft.correct }, ...draft.wrong], rng).map((o, i) => ({ ...o, key: LETTERS[i] }))
  const mistakes = options.filter((o) => o.error).map((o) => `• ${o.key}: ${o.error}`)
  return {
    id,
    module: moduleId,
    kind: 'single-select',
    generated: true,
    competencia: template.competencia,
    meta: { topic },
    source: { cuadernillo: 'Plantilla propia', publisher: 'Generado para este proyecto — NO es material del ICFES', url: null },
    context: draft.context,
    prompt: draft.prompt,
    options: options.map(({ key, text }) => ({ key, text })),
    correctOption: options.find((o) => !o.error).key,
    explanation: `${draft.steps.join('\n')}\n\nSi marcaste otra:\n${mistakes.join('\n')}`,
  }
}

/** Ids nuevos, alternando las plantillas del tema para que no se repita la forma. */
export function newVariantIds(templates, moduleId, topic, count, random = Math.random) {
  const list = templates[moduleId]?.[topic] ?? []
  if (!list.length) return []
  const order = shuffle(list, random)
  return Array.from({ length: count }, (_, i) => [PREFIX, moduleId, topic, order[i % order.length].id, Math.floor(random() * 2 ** 32).toString(36)].join(':'))
}
