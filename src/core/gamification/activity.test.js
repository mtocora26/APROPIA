import assert from 'node:assert/strict'
import test from 'node:test'
import { reminderFor } from '../../../server/push.js'
import { goalStreak, todayProgress } from '../saber/daily.js'
import { createMemoryStorage } from '../storage/memoryStorage.js'
import { ACTIVITY_KEY, isOwnProfile, readActivity, recordActivity } from './activity.js'

const answers = (n, at) => [{ answers: Array.from({ length: n }, () => ({ answeredAt: at })) }]

test('lecciones, flashcards y Saber suman a la misma meta y la misma racha', () => {
  const storage = createMemoryStorage()
  recordActivity(6, { storage, now: new Date(2026, 5, 14, 12) })
  recordActivity(1, { storage, now: new Date(2026, 5, 15, 12) })
  recordActivity(3, { storage, now: new Date(2026, 5, 15, 13) })
  const extra = readActivity(storage)
  assert.deepEqual(extra, { '2026-06-14': 6, '2026-06-15': 4 })

  const sessions = [...answers(4, new Date(2026, 5, 14, 9).toISOString()), ...answers(6, new Date(2026, 5, 15, 9).toISOString())]
  assert.equal(todayProgress(sessions, '2026-06-15', 10, extra).done, 10)
  assert.equal(goalStreak(sessions, '2026-06-15', 10, extra), 2)
})

test('el recordatorio no avisa si la meta se cumplió con flashcards', () => {
  const activityJson = JSON.stringify({ version: 1, days: { '2026-06-15': 10 } })
  assert.equal(reminderFor({ activityJson, timeZone: 'America/Bogota', now: new Date('2026-06-16T01:00:00Z') }), null)
})

test('un dato dañado no tumba la app, y los estudiantes no suman', () => {
  const storage = createMemoryStorage()
  storage.setItem(ACTIVITY_KEY, 'no es json')
  assert.deepEqual(readActivity(storage), {})
  assert.ok(isOwnProfile('yo') && isOwnProfile('admin'))
  assert.ok(!isOwnProfile('ana'))
})
