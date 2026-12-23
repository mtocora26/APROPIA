import { State, isDue } from '../fsrs/fsrs.js'

/** A card is «dominada» once its memory is expected to last this many days. */
export const MASTERED_STABILITY_DAYS = 21

/**
 * Where a set of verbs (or any grouped cards) stands for one student. Cards are
 * grouped by `groupOf` (a verb has one card per mode), so the counts are in
 * verbs, not cards: a group is new until one of its cards is seen, mastered when
 * all of them are, due when any seen card came due, and learning otherwise.
 *
 * @param {{ cardIds: string[], cards: Record<string, object> }[]} entries cards to count and their saved FSRS state, per deck
 * @param {Date} [now]
 * @param {(cardId: string) => string} [groupOf] which group a card belongs to (default: each card is its own)
 * @returns {{ total: number, newCount: number, learningCount: number, masteredCount: number, dueCount: number }}
 *   `dueCount` counts groups with a review that came due; a due group is also counted as learning or mastered.
 */
export function packProgress(entries, now = new Date(), groupOf = (cardId) => cardId) {
  const groups = new Map()

  for (const { cardIds, cards } of entries) {
    for (const id of cardIds) {
      const card = cards[id]
      const group = groups.get(groupOf(id)) ?? { seen: false, allMastered: true, due: false }
      groups.set(groupOf(id), group)

      if (!card || card.state === State.NEW) {
        group.allMastered = false
        continue
      }
      group.seen = true
      if (isDue(card, now)) group.due = true
      if (card.state !== State.REVIEW || card.stability < MASTERED_STABILITY_DAYS) group.allMastered = false
    }
  }

  const progress = { total: groups.size, newCount: 0, learningCount: 0, masteredCount: 0, dueCount: 0 }
  for (const group of groups.values()) {
    if (!group.seen) progress.newCount += 1
    else if (group.allMastered) progress.masteredCount += 1
    else progress.learningCount += 1
    if (group.due) progress.dueCount += 1
  }

  return progress
}
