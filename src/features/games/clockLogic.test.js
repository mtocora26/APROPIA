import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  digital, handAngles, minuteFromAngle, moveMinute, numericPhrase, randomTime, routineAnswer, shuffled, spokenPhrase,
} from './clockLogic.js'

describe('how a time is said', () => {
  it('uses o’clock, half and quarter forms', () => {
    assert.equal(spokenPhrase(3, 0), 'three o’clock')
    assert.equal(spokenPhrase(7, 30), 'half past seven')
    assert.equal(spokenPhrase(9, 15), 'quarter past nine')
    assert.equal(spokenPhrase(11, 45), 'quarter to twelve')
    assert.equal(spokenPhrase(12, 45), 'quarter to one')
  })

  it('always has the numeric way too', () => {
    assert.equal(numericPhrase(7, 30), 'seven thirty')
    assert.equal(numericPhrase(6, 5), 'six oh five')
    assert.equal(spokenPhrase(6, 5), 'six oh five')
  })

  it('writes the digital time with two minute digits', () => {
    assert.equal(digital(7, 5), '7:05')
    assert.equal(digital(12, 30), '12:30')
  })

  it('builds the model answer of a routine', () => {
    assert.equal(routineAnswer('get up', 6, 30), 'I get up at six thirty.')
  })
})

describe('clock hands', () => {
  it('puts the hour hand between hours as minutes pass', () => {
    assert.deepEqual(handAngles(3, 0), { hour: 90, minute: 0 })
    assert.deepEqual(handAngles(6, 30), { hour: 195, minute: 180 })
  })

  it('snaps an angle to the nearest five minutes', () => {
    assert.equal(minuteFromAngle(0), 0)
    assert.equal(minuteFromAngle(92), 15)
    assert.equal(minuteFromAngle(358), 0)
    assert.equal(minuteFromAngle(-90), 45)
  })

  it('carries the hour when the minute hand crosses 12', () => {
    assert.deepEqual(moveMinute({ h: 7, m: 45 }, 0), { h: 8, m: 0 })
    assert.deepEqual(moveMinute({ h: 12, m: 50 }, 5), { h: 1, m: 5 })
    assert.deepEqual(moveMinute({ h: 8, m: 0 }, 45), { h: 7, m: 45 })
    assert.deepEqual(moveMinute({ h: 1, m: 5 }, 55), { h: 12, m: 55 })
    assert.deepEqual(moveMinute({ h: 4, m: 15 }, 30), { h: 4, m: 30 })
  })
})

describe('random time', () => {
  it('respects the level and never repeats the previous time', () => {
    for (let i = 0; i < 200; i += 1) {
      const time = randomTime(1, { h: 3, m: 0 })
      assert.ok([0, 30].includes(time.m))
      assert.ok(time.h >= 1 && time.h <= 12)
      assert.notDeepEqual(time, { h: 3, m: 0 })
    }
  })

  it('still answers when the random source is stuck', () => {
    const time = randomTime(1, { h: 1, m: 0 }, () => 0)
    assert.notDeepEqual(time, { h: 1, m: 0 })
  })
})

describe('shuffled', () => {
  it('keeps the same items without touching the original', () => {
    const items = [1, 2, 3, 4, 5]
    const result = shuffled(items)
    assert.deepEqual([...result].sort(), items)
    assert.deepEqual(items, [1, 2, 3, 4, 5])
  })
})
