import assert from 'node:assert/strict'
import test from 'node:test'
import { mergeDictation } from './useDictation.js'

test('dictation appends to what was written, as it is recognized', () => {
  assert.equal(mergeDictation('', ['porque la luz']), 'porque la luz')
  assert.equal(mergeDictation('Porque ', [' la luz', 'se separa  en colores ']), 'Porque la luz se separa en colores')
  assert.equal(mergeDictation('Ya escrito', []), 'Ya escrito')
})
