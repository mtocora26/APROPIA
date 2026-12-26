import assert from 'node:assert/strict'
import test from 'node:test'
import { PRONUNCIATION_SETS } from '../../content/english/pronunciation.js'
import { isLearned, pickSession, recordAnswer } from './pronunciation.js'

const [ed, the] = PRONUNCIATION_SETS

test('los ítems son únicos y usan un sonido de su grupo', () => {
  const ids = PRONUNCIATION_SETS.flatMap((set) => set.items.map((item) => item.id))
  assert.equal(new Set(ids).size, ids.length)
  for (const set of PRONUNCIATION_SETS) {
    for (const item of set.items) {
      assert.ok(set.sounds.some((sound) => sound.id === item.sound), item.id)
      assert.ok(item.sentence.toLowerCase().includes(item.say.toLowerCase()), item.id)
    }
  }
})

test('-ed: /ɪd/ solo tras t o d', () => {
  for (const item of ed.items) assert.equal(/[td]e?$/.test(item.base), item.sound === 'id', item.base)
})

test('the: la letra solo engaña donde se explica', () => {
  for (const item of the.items) {
    if (!item.note) assert.equal(/^[aeiou]/i.test(item.word), item.sound === 'di', item.word)
  }
})

test('tres días distintos para aprender y un fallo devuelve a cero', () => {
  let progress = {}
  for (const day of ['2026-01-01', '2026-01-01', '2026-01-02']) progress = recordAnswer(progress, 'a', true, day)
  assert.equal(isLearned(progress.a), false)
  progress = recordAnswer(progress, 'a', true, '2026-01-03')
  assert.equal(isLearned(progress.a), true)
  assert.equal(isLearned(recordAnswer(progress, 'a', false, '2026-01-04').a), false)
})

test('primero lo fallado, al final lo aprendido', () => {
  const items = [{ id: 'aprendida' }, { id: 'nueva' }, { id: 'fallada' }]
  const progress = { aprendida: { days: ['1', '2', '3'], missed: false }, fallada: { days: [], missed: true } }
  assert.deepEqual(pickSession(items, progress, '4').map((item) => item.id), ['fallada', 'nueva', 'aprendida'])
})
