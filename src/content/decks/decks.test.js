import assert from 'node:assert/strict'
import test from 'node:test'
import { deckPack, validateDeck } from '../../domain/deck.js'
import { DECKS, getDeck } from './index.js'
import { VERBS } from './verbData.js'
import { VERB_LEVELS, levelVerbIds } from './verbLevels.js'
import { VERB_PICTURES } from './verbPictures.js'

test('every registered deck is valid and has a unique id', () => {
  for (const deck of DECKS) validateDeck(deck)
  assert.equal(new Set(DECKS.map((deck) => deck.id)).size, DECKS.length)
})

test('finds a deck by id', () => {
  assert.equal(getDeck('verbs-base-past').id, 'verbs-base-past')
  assert.equal(getDeck('nope'), null)
})

test('rejects malformed decks', () => {
  const ok = { id: 'd', title: 't', language: 'en', frontLabel: 'a', backLabel: 'b' }

  assert.throws(() => validateDeck({ ...ok, cards: [] }), /no tiene tarjetas/)
  assert.throws(
    () => validateDeck({ ...ok, cards: [{ id: 'x', front: 'a', back: 'b' }, { id: 'x', front: 'c', back: 'd' }] }),
    /repetido/,
  )
  assert.throws(() => validateDeck({ ...ok, cards: [{ id: 'x', front: 'a' }] }), /front y back/)
})

test('verb decks share one verb list and every pack points to real cards', () => {
  const decks = DECKS.filter((deck) => deck.id.startsWith('verbs-'))

  assert.equal(decks.length, 4)
  for (const deck of decks) {
    assert.ok(deck.packs.length > 0, deck.id)
    assert.ok(deck.packs.some((pack) => pack.group === 'Por tema'))
    assert.ok(deck.packs.some((pack) => pack.group === 'Por patrón'))
  }
  assert.equal(getDeck('verbs-sentences').cards.length, getDeck('verbs-base-past').cards.length * 2)
})

test('deckPack narrows a deck to one pack and falls back to the whole deck', () => {
  const deck = getDeck('verbs-three-forms')
  const pack = deck.packs[0]

  assert.equal(deckPack(deck, pack.id).deck.cards.length, pack.cardIds.length)
  assert.equal(deckPack(deck, 'nope').deck, deck)
})

test('rejects packs that reference unknown cards', () => {
  const deck = { id: 'd', title: 't', language: 'en', frontLabel: 'a', backLabel: 'b', cards: [{ id: 'x', front: 'a', back: 'b' }] }

  assert.throws(() => validateDeck({ ...deck, packs: [{ id: 'p', title: 'P', group: 'g', cardIds: ['y'] }] }), /no existe/)
})

test('no two verbs share a Spanish meaning, so a Spanish → English card has one answer', () => {
  const owners = new Map()
  for (const verb of VERBS) {
    for (const meaning of verb.es.split('/').map((part) => part.trim().toLowerCase())) {
      assert.ok(!owners.has(meaning), `«${meaning}» is the meaning of both ${owners.get(meaning)} and ${verb.base}`)
      owners.set(meaning, verb.base)
    }
  }
})

test('each verb picture belongs to a real verb and is not shared with another verb', () => {
  const ids = new Set(VERBS.map((verb) => verb.id))
  const pictures = Object.entries(VERB_PICTURES)

  for (const [id] of pictures) assert.ok(ids.has(id), `${id} is not a verb`)
  const repeated = pictures.filter(([, emoji], index) => pictures.findIndex(([, other]) => other === emoji) !== index)
  assert.deepEqual(repeated, [])
})

test('verb cards carry their verb picture and a complete example sentence', () => {
  for (const deck of DECKS.filter((item) => item.id.startsWith('verbs-'))) {
    for (const card of deck.cards) {
      const id = card.id.replace(/-(past|pp)$/, '')
      assert.equal(card.picture, VERB_PICTURES[id], `${deck.id}/${card.id}`)
      if (deck.id !== 'verbs-es-base') assert.ok(card.example && !card.example.includes('___'), `${deck.id}/${card.id}: ${card.example}`)
    }
  }
  assert.equal(getDeck('verbs-sentences').cards.find((card) => card.id === 'go-past').example, 'Yesterday I went to the market.')
})

test('rejects a card with an empty picture or example', () => {
  const deck = { id: 'd', title: 't', language: 'en', frontLabel: 'a', backLabel: 'b' }

  assert.throws(() => validateDeck({ ...deck, cards: [{ id: 'x', front: 'a', back: 'b', picture: '' }] }), /picture/)
  assert.throws(() => validateDeck({ ...deck, cards: [{ id: 'x', front: 'a', back: 'b', example: 3 }] }), /example/)
})

test('a level only references real verbs and its sections match their spelling rule', () => {
  const byId = new Map(VERBS.map((verb) => [verb.id, verb]))

  for (const level of VERB_LEVELS) {
    const section = (id) => level.sections.find((item) => item.id === id).verbIds.map((verbId) => byId.get(verbId))
    for (const verbId of level.sections.flatMap((item) => item.verbIds)) {
      assert.ok(byId.has(verbId), `${level.id}: «${verbId}» is not in verbData.js`)
    }
    assert.ok(section('irregular').every((verb) => !verb.regular), 'irregular section has a regular verb')
    for (const id of ['regular', 'vowel-y', 'double', 'no-double']) {
      assert.ok(section(id).every((verb) => verb.regular), `${id} section has an irregular verb`)
    }
    assert.ok(section('vowel-y').every((verb) => /[aeiou]y$/.test(verb.base) && verb.past === `${verb.base}ed`))
    assert.ok(section('no-double').every((verb) => /[wxy]$/.test(verb.base) && verb.past === `${verb.base}ed`))
    assert.ok(section('double').every((verb) => verb.past === `${verb.base}${verb.base.at(-1)}ed`))
  }
})

test("a level pack practises only that student's verbs, in every verb deck", () => {
  const sara = VERB_LEVELS.find((level) => level.id === 'sara')

  for (const deck of DECKS.filter((item) => item.id.startsWith('verbs-'))) {
    const all = deck.packs.find((pack) => pack.id === 'level-sara')
    assert.equal(deck.packs[0].group, 'Nivel: Verbos de Sara', 'level packs come first')
    assert.equal(deckPack(deck, 'level-sara').deck.cards.length, all.cardIds.length)
    assert.ok(all.cardIds.length < deck.cards.length)
    if (deck.id === 'verbs-base-past') assert.equal(all.cardIds.length, levelVerbIds(sara).length)
  }
})
