import { Rating, State, getDueItems } from '../fsrs/fsrs.js'

/**
 * What one sitting contains: reviews that came due come first (they are what
 * the schedule protects), then a few cards of verbs never seen, so the new
 * material never starves the old.
 * `newGroups` are never-seen verbs, each entering with its first `cardsPerNewGroup`
 * cards (its first modes); `followUpNew` adds cards of verbs that are already
 * known but have modes not yet practised.
 */
export const SESSION_LIMITS = Object.freeze({ reviewLimit: 10, newGroups: 5, cardsPerNewGroup: 2, followUpNew: 2 })

/**
 * Ritmos de sesión para elegir según el tiempo que haya en la tutoría. Con 2 o 3 sesiones por semana el
 * ritmo estándar no alcanza a cubrir una lista de ~100 verbos: «normal» y «intensiva» meten más verbos nuevos.
 */
export const SESSION_PACES = Object.freeze([
  { id: 'tranquila', label: 'Tranquila', reviewLimit: 8, newGroups: 4, cardsPerNewGroup: 2, followUpNew: 2 },
  { id: 'normal', label: 'Normal', reviewLimit: 15, newGroups: 8, cardsPerNewGroup: 2, followUpNew: 4 },
  { id: 'intensiva', label: 'Intensiva', reviewLimit: 25, newGroups: 12, cardsPerNewGroup: 2, followUpNew: 8 },
])

export const DEFAULT_PACE_ID = 'normal'

/** The pace with that id, or the default one if it is missing or unknown. */
export function paceById(id) {
  return SESSION_PACES.find((pace) => pace.id === id) ?? SESSION_PACES.find((pace) => pace.id === DEFAULT_PACE_ID)
}

/** How many sessions it takes to introduce `unseenVerbs` verbs at `pace` (new verbs per session). */
export const sessionsToIntroduce = (unseenVerbs, pace) => Math.ceil(unseenVerbs / pace.newGroups)

/** Identifies a card across decks in a mixed session. */
export function cardKey(deckId, cardId) {
  return `${deckId}/${cardId}`
}

export function parseCardKey(key) {
  const split = key.indexOf('/')
  return { deckId: key.slice(0, split), cardId: key.slice(split + 1) }
}

/**
 * Cards to practise now across one or several decks: due reviews (the most
 * forgotten first, taking turns between decks so a verb is seen in different
 * ways), then the new material (see `SESSION_LIMITS`).
 *
 * @param {object[]} decks
 * @param {Record<string, Record<string, object>>} cardsByDeck FSRS cards by deck id, then card id
 * @param {object} [options] overrides of `SESSION_LIMITS`, plus `groupOf(cardId)`: which verb a card belongs to
 * @returns {string[]} card keys (see `cardKey`)
 */
export function buildSessionQueue(decks, cardsByDeck, now, options = {}) {
  const { reviewLimit, newGroups, cardsPerNewGroup, followUpNew, groupOf = (cardId) => cardId } = { ...SESSION_LIMITS, ...options }

  const reviewQueues = decks.map((deck) => {
    const saved = cardsByDeck[deck.id] ?? {}
    return getDueItems(deck.cards.map((card) => card.id), saved, now)
      .filter((item) => !item.isNew)
      .map((item) => cardKey(deck.id, item.id))
  })

  const introduced = new Set()
  const fresh = []
  for (const deck of decks) {
    for (const card of deck.cards) {
      const saved = cardsByDeck[deck.id]?.[card.id]
      if (saved && saved.state !== State.NEW) introduced.add(groupOf(card.id))
      else fresh.push({ key: cardKey(deck.id, card.id), group: groupOf(card.id) })
    }
  }

  const unseenGroups = [...new Set(fresh.map((item) => item.group).filter((group) => !introduced.has(group)))].slice(0, newGroups)
  const firstModes = unseenGroups.flatMap((group) => fresh.filter((item) => item.group === group).slice(0, cardsPerNewGroup))
  const followUps = fresh.filter((item) => introduced.has(item.group)).slice(0, followUpNew)

  return [...takeTurns(reviewQueues, reviewLimit), ...firstModes.map((item) => item.key), ...followUps.map((item) => item.key)]
}

function takeTurns(queues, limit) {
  const taken = []
  const pending = queues.map((queue) => [...queue])

  while (taken.length < limit && pending.some((queue) => queue.length > 0)) {
    for (const queue of pending) {
      if (taken.length < limit && queue.length > 0) taken.push(queue.shift())
    }
  }

  return taken
}

export function startSession(queue) {
  return { queue, reviewed: 0, forgotten: 0 }
}

export function isSessionDone(session) {
  return session.queue.length === 0
}

/**
 * Rates the card at the head of the queue. A forgotten card goes to the back
 * of the queue and must be answered again before the session ends.
 */
export function answerSession(session, rating) {
  if (isSessionDone(session)) return session

  const [head, ...rest] = session.queue
  const forgot = rating === Rating.AGAIN

  return {
    queue: forgot ? [...rest, head] : rest,
    reviewed: session.reviewed + 1,
    forgotten: session.forgotten + (forgot ? 1 : 0),
  }
}

/** Short label for a review interval in days, e.g. "ya", "3 d", "2 meses". */
export function formatInterval(days) {
  if (days <= 0) return 'ya'
  if (days < 30) return `${days} d`
  if (days < 365) return `${Math.round(days / 30)} meses`
  return `${Math.round((days / 365) * 10) / 10} años`
}
