import assert from 'node:assert/strict'
import { test } from 'node:test'
import { emojiParts, isEmojiOnly } from './emoji.js'

test('splits several emoji but keeps joined sequences whole', () => {
  assert.deepEqual(emojiParts('🕗📞'), ['🕗', '📞'])
  assert.deepEqual(emojiParts('🧑‍⚕️'), ['🧑‍⚕️'])
  assert.deepEqual(emojiParts('🌧️☂️'), ['🌧️', '☂️'])
  assert.deepEqual(emojiParts('🏖️ 🌴'), ['🏖️', '🌴'])
})

test('tells a picture option from a text option', () => {
  assert.equal(isEmojiOnly('🍳'), true)
  assert.equal(isEmojiOnly('🧑‍🤝‍🧑'), true)
  assert.equal(isEmojiOnly('🕗 📞'), true)
  assert.equal(isEmojiOnly('He is cooking 🍳'), false)
  assert.equal(isEmojiOnly('1'), false)
  assert.equal(isEmojiOnly(''), false)
  assert.equal(isEmojiOnly(undefined), false)
})
