import { VERBS, VERB_PATTERNS, VERB_THEMES } from './verbData.js'
import { VERB_LEVELS, levelVerbIds } from './verbLevels.js'
import { VERB_PICTURES } from './verbPictures.js'

/**
 * Los cuatro modos de práctica de verbos salen de UNA sola lista (verbData.js).
 * Cada modo es un mazo con su propio avance de repaso espaciado, y todos
 * comparten los mismos paquetes: primero los niveles (la lista de cada
 * estudiante, verbLevels.js), luego por tema y por patrón.
 *
 *   Pack { id, title, group, cardIds }
 */

const verbsWithIds = (ids) => VERBS.filter((verb) => ids.includes(verb.id))

const LEVEL_PACKS = VERB_LEVELS.flatMap((level) => {
  const group = `Nivel: ${level.title}`
  return [
    { id: `level-${level.id}`, title: `${level.title} · todos mezclados`, group, verbs: verbsWithIds(levelVerbIds(level)) },
    ...level.sections.map((section) => ({
      id: `level-${level.id}-${section.id}`,
      title: section.title,
      group,
      verbs: verbsWithIds(section.verbIds),
    })),
  ]
})

const THEME_PACKS = VERB_THEMES.map((theme) => ({
  id: `theme-${theme.id}`,
  title: theme.title,
  group: 'Por tema',
  verbs: VERBS.filter((verb) => verb.theme === theme.id),
}))

const PATTERN_PACKS = VERB_PATTERNS.map((pattern) => ({
  id: `pattern-${pattern.id}`,
  title: `${pattern.title} · ${pattern.example}`,
  group: 'Por patrón',
  verbs: VERBS.filter((verb) => verb.pattern === pattern.id),
}))

const PACKS = [...LEVEL_PACKS, ...THEME_PACKS, ...PATTERN_PACKS].filter((pack) => pack.verbs.length > 0)

/** Verbo al que pertenece una tarjeta: «go-past» y «go-pp» son del verbo «go». */
export const verbOfCard = (cardId) => cardId.replace(/-(past|pp)$/, '')

// «be» tiene dos formas en pasado; la tarjeta las acepta juntas.
const pastOf = (verb) => verb.past
const participleOf = (verb) => verb.participle

// «Yesterday I ___ (go) to the market.» + went → «Yesterday I went to the market.»
const fill = (sentence, answer) => sentence.replace(/___(?:\s*\([^)]*\))?/, answer)
// «be» guarda «was/were» en la tarjeta, pero la frase de ejemplo lleva una sola forma (la de su sujeto).
const firstForm = (form) => form.split('/')[0].trim()
const examplePast = (verb) => fill(verb.sentencePast, firstForm(pastOf(verb)))
const examplePp = (verb) => fill(verb.sentencePp, firstForm(participleOf(verb)))

function buildDeck({ id, title, description, frontLabel, backLabel, cardsOf }) {
  const cards = VERBS.flatMap(cardsOf)
  const packs = PACKS.map((pack) => {
    const verbIds = new Set(pack.verbs.map((verb) => verb.id))
    const cardIds = cards.filter((card) => verbIds.has(card.verbId)).map((card) => card.id)
    return { id: pack.id, title: pack.title, group: pack.group, cardIds }
  }).filter((pack) => pack.cardIds.length > 0)

  return {
    id,
    title,
    description,
    language: 'en',
    frontLabel,
    backLabel,
    // Cada tarjeta lleva la imagen de su verbo (si tiene una).
    cards: cards.map(({ verbId, ...card }) => ({ ...card, ...(VERB_PICTURES[verbId] && { picture: VERB_PICTURES[verbId] }) })),
    packs,
  }
}

export const VERB_DECKS = [
  buildDeck({
    id: 'verbs-es-base',
    title: 'Verbos: español → inglés',
    description: 'Ves el significado en español y recuerdas el verbo en inglés (forma base).',
    frontLabel: 'Español',
    backLabel: 'English',
    cardsOf: (verb) => [{ id: verb.id, verbId: verb.id, front: verb.es, back: verb.base }],
  }),
  buildDeck({
    id: 'verbs-base-past',
    title: 'Verbos: presente → pasado',
    description: 'Del verbo base a su pasado simple (went, bought, studied…).',
    frontLabel: 'Present',
    backLabel: 'Past simple',
    cardsOf: (verb) => [{ id: verb.id, verbId: verb.id, front: verb.base, back: pastOf(verb), hint: verb.es, example: examplePast(verb) }],
  }),
  buildDeck({
    id: 'verbs-three-forms',
    title: 'Verbos: las 3 formas',
    description: 'Presente, pasado y participio juntos: go → went → gone.',
    frontLabel: 'Present',
    backLabel: 'Past · Participle',
    cardsOf: (verb) => [{
      id: verb.id,
      verbId: verb.id,
      front: verb.base,
      back: `${pastOf(verb)} · ${participleOf(verb)}`,
      hint: verb.es,
      example: `${examplePast(verb)}\n${examplePp(verb)}`,
    }],
  }),
  buildDeck({
    id: 'verbs-sentences',
    title: 'Verbos en contexto: completa la frase',
    description: 'Elige la forma correcta según el marcador de tiempo: Yesterday… (pasado) o have/ever/already… (participio).',
    frontLabel: 'Completa',
    backLabel: 'Respuesta',
    cardsOf: (verb) => [
      { id: `${verb.id}-past`, verbId: verb.id, front: verb.sentencePast, back: pastOf(verb), hint: `${verb.es} · pasado simple`, example: examplePast(verb) },
      { id: `${verb.id}-pp`, verbId: verb.id, front: verb.sentencePp, back: participleOf(verb), hint: `${verb.es} · participio`, example: examplePp(verb) },
    ],
  }),
]
