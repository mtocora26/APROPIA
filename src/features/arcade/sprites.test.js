import assert from 'node:assert/strict'
import test from 'node:test'
import { APO_POSES, apoSprite, CROSS, CUSTOMER, PALETTE, STAR } from './sprites.js'

test('every sprite is a rectangle of known colors, Apo in every pose', () => {
  const sprites = [...APO_POSES.map((pose) => apoSprite(pose)), CUSTOMER, STAR, CROSS]
  for (const rows of sprites) {
    assert.ok(rows.every((row) => row.length === rows[0].length), rows.join('\n'))
    assert.ok(rows.join('').split('').every((pixel) => pixel === '.' || PALETTE[pixel]), rows.join('\n'))
  }
})
