import assert from 'node:assert/strict'
import test from 'node:test'
import { Rating, createEmptyCard, reviewCard } from '../fsrs/fsrs.js'
import {
  answerSession,
  buildSessionQueue,
  formatInterval,
  parseCardKey,
  isSessionDone,
  paceById,
  SESSION_PACES,
  sessionsToIntroduce,
  startSession,
} from './flashcardSession.js'

const NOW = new Date('2026-10-20T10:00:00.000Z')
const LATER = new Date('2026-10-30T10:00:00.000Z')
const deck = (id, ids) => ({ id, cards: ids.map((card) => ({ id: card })) })
const learned = (at = NOW) => reviewCard(createEmptyCard(at), Rating.GOOD, at).card

test('due reviews come before new cards, and cards scheduled for later are skipped', () => {
  const d = deck('d', ['a', 'b', 'c', 'd'])
  const queue = buildSessionQueue([d], { d: { a: learned(), b: learned() } }, LATER, { newGroups: 1 })

  assert.deepEqual(queue.map((key) => parseCardKey(key).cardId), ['a', 'b', 'c'])
  assert.deepEqual(buildSessionQueue([d], { d: { a: learned() } }, NOW).map((key) => parseCardKey(key).cardId), ['b', 'c', 'd'])
})

test('new material is capped so it never crowds out the reviews', () => {
  const ids = Array.from({ length: 30 }, (_, i) => `n${i}`)
  const queue = buildSessionQueue([deck('d', ids)], {}, NOW)

  assert.equal(queue.length, 5)
  const seen = Object.fromEntries(ids.slice(0, 20).map((id) => [id, learned()]))
  const withReviews = buildSessionQueue([deck('d', ids)], { d: seen }, LATER)

  assert.equal(withReviews.filter((key) => seen[parseCardKey(key).cardId]).length, 10)
  assert.equal(withReviews.length, 15)
})

test('a new verb enters with its first modes and its other modes follow later', () => {
  const verbOf = (id) => id.replace(/-pp$/, '')
  const decks = [deck('base', ['go', 'run', 'eat']), deck('context', ['go', 'run-pp', 'eat'])]
  const queue = buildSessionQueue(decks, {}, NOW, { newGroups: 2, cardsPerNewGroup: 1, groupOf: verbOf })

  assert.deepEqual(queue, ['base/go', 'base/run'])

  const seen = { base: { go: learned() } }
  const next = buildSessionQueue(decks, seen, NOW, { newGroups: 1, cardsPerNewGroup: 1, followUpNew: 1, groupOf: verbOf })
  assert.deepEqual(next, ['base/run', 'context/go'])
})

test('answering removes the card and counts it', () => {
  const session = answerSession(startSession(['a', 'b']), Rating.GOOD)

  assert.deepEqual(session, { queue: ['b'], reviewed: 1, forgotten: 0 })
})

test('a forgotten card returns to the back of the queue', () => {
  const session = answerSession(startSession(['a', 'b']), Rating.AGAIN)

  assert.deepEqual(session, { queue: ['b', 'a'], reviewed: 1, forgotten: 1 })
})

test('the session ends once every card was answered without forgetting', () => {
  let session = startSession(['a'])
  session = answerSession(session, Rating.AGAIN)
  assert.equal(isSessionDone(session), false)

  session = answerSession(session, Rating.EASY)

  assert.equal(isSessionDone(session), true)
  assert.equal(answerSession(session, Rating.GOOD), session)
})

test('formats intervals for the rating buttons', () => {
  assert.equal(formatInterval(0), 'ya')
  assert.equal(formatInterval(3), '3 d')
  assert.equal(formatInterval(65), '2 meses')
  assert.equal(formatInterval(540), '1.5 años')
})

test('reviews take turns between decks', () => {
  const ids = ['a', 'b', 'c']
  const cards = { d1: Object.fromEntries(ids.map((id) => [id, learned()])), d2: Object.fromEntries(ids.map((id) => [id, learned()])) }
  const queue = buildSessionQueue([deck('d1', ids), deck('d2', ids)], cards, LATER, { reviewLimit: 4, newGroups: 0, followUpNew: 0 })

  assert.deepEqual(queue.map((key) => parseCardKey(key).deckId), ['d1', 'd2', 'd1', 'd2'])
})

test('paces grow in size, and an unknown pace falls back to the default', () => {
  const sizes = SESSION_PACES.map((pace) => pace.newGroups)
  assert.deepEqual(sizes, [...sizes].sort((a, b) => a - b))
  assert.equal(paceById('intensiva').id, 'intensiva')
  assert.equal(paceById('nope').id, 'normal')
  assert.equal(paceById(null).id, 'normal')
})

test('sessionsToIntroduce rounds up', () => {
  const normal = paceById('normal')
  assert.equal(sessionsToIntroduce(0, normal), 0)
  assert.equal(sessionsToIntroduce(normal.newGroups, normal), 1)
  assert.equal(sessionsToIntroduce(normal.newGroups + 1, normal), 2)
})
