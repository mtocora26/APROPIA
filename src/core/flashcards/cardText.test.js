import assert from 'node:assert/strict'
import { test } from 'node:test'
import { hasBlank, highlightParts, spokenExample } from './cardText.js'

test('highlights the answer inside the example sentence', () => {
  assert.deepEqual(highlightParts('Yesterday I went home.', 'went'), ['Yesterday I ', 'went', ' home.'])
})

test('highlights every form of a three-forms card', () => {
  assert.deepEqual(
    highlightParts('I went there.\nI have never gone there.', 'went · gone'),
    ['I ', 'went', ' there.\nI have never ', 'gone', ' there.'],
  )
})

test('matches whole words only and leaves the example whole when nothing matches', () => {
  assert.deepEqual(highlightParts('She wentworth home.', 'went'), ['She wentworth home.'])
  assert.deepEqual(highlightParts('I read it.', 'saw'), ['I read it.'])
})

test('does not break on regular-expression characters in the answer', () => {
  assert.deepEqual(highlightParts('Is it (a) test?', '(a)'), ['Is it (a) test?'])
})

test('a blank cannot be read aloud and several sentences are read in a row', () => {
  assert.equal(hasBlank('I ___ (go) home.'), true)
  assert.equal(hasBlank('I went home.'), false)
  assert.equal(spokenExample('I went.\nI have gone.'), 'I went. I have gone.')
})
