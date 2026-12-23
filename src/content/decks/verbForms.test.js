import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ingOf } from './verbForms.js'

test('builds the -ing form', () => {
  const expected = { make: 'making', stop: 'stopping', run: 'running', sit: 'sitting', swim: 'swimming', study: 'studying', play: 'playing', die: 'dying', read: 'reading', cut: 'cutting', open: 'opening', fix: 'fixing', begin: 'beginning', forget: 'forgetting' }

  for (const [base, ing] of Object.entries(expected)) assert.equal(ingOf(base), ing, base)
})
