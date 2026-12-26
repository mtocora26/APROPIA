import assert from 'node:assert/strict'
import test from 'node:test'
import { currentStreak, localDateKey, previousDateKey } from './playerStats.js'

test('formats local dates and walks back across months and years', () => {
  assert.equal(localDateKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05')
  assert.equal(previousDateKey('2026-03-01'), '2026-02-28')
  assert.equal(previousDateKey('2026-01-01'), '2025-12-31')
})

test('streak counts consecutive days ending today', () => {
  assert.equal(
    currentStreak(['2026-10-02', '2026-10-03', '2026-10-04'], '2026-10-04'),
    3,
  )
})

test('streak is still alive if the last study day was yesterday', () => {
  assert.equal(currentStreak(['2026-10-02', '2026-10-03'], '2026-10-04'), 2)
})

test('a missed day breaks the streak', () => {
  assert.equal(currentStreak(['2026-10-01', '2026-10-02'], '2026-10-04'), 0)
  assert.equal(
    currentStreak(['2026-09-30', '2026-10-02', '2026-10-03', '2026-10-04'], '2026-10-04'),
    3,
  )
  assert.equal(currentStreak([], '2026-10-04'), 0)
})
