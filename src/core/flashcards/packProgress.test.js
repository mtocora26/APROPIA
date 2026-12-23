import assert from 'node:assert/strict'
import test from 'node:test'
import { Rating, createEmptyCard, reviewCard } from '../fsrs/fsrs.js'
import { packProgress } from './packProgress.js'

const NOW = new Date('2026-10-20T10:00:00.000Z')
const seen = reviewCard(createEmptyCard(NOW), Rating.GOOD, NOW).card

test('counts verbs, not cards: new until one card is seen, mastered when all are', () => {
  const mastered = { ...seen, state: 2, stability: 40, due: '2026-12-01T00:00:00.000Z' }
  const verbOf = (id) => id.replace(/-pp$/, '')
  const entries = [
    { cardIds: ['go', 'run', 'eat', 'sit'], cards: { go: mastered, run: seen } },
    { cardIds: ['go-pp', 'run-pp', 'eat-pp', 'sit-pp'], cards: { go: mastered, 'go-pp': mastered } },
  ]

  assert.deepEqual(packProgress(entries, NOW, verbOf), { total: 4, newCount: 2, learningCount: 1, masteredCount: 1, dueCount: 0 })
})

test('without a grouping every card counts on its own', () => {
  assert.equal(packProgress([{ cardIds: ['a', 'b'], cards: {} }], NOW).total, 2)
})

test('a verb with a learned card comes due once its interval passes', () => {
  const later = new Date('2026-11-30T10:00:00.000Z')

  assert.equal(packProgress([{ cardIds: ['a'], cards: { a: seen } }], later).dueCount, 1)
})
