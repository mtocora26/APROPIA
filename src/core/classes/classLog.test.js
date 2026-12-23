import assert from 'node:assert/strict'
import test from 'node:test'
import { ClassLogRepository } from './ClassLogRepository.js'
import {
  createClassEntry,
  DEFAULT_RATE,
  durationOptions,
  formatDuration,
  formatHours,
  formatTime,
  isNoShow,
  shiftMonth,
  timeOptions,
  groupByMonth,
  monthKey,
  planProgress,
  summarize,
} from './classLog.js'

function entry(overrides = {}) {
  return createClassEntry({ id: 'a', date: '2026-12-02', createdAt: '2026-12-02T23:00:00.000Z', ...overrides })
}

function memoryStorage() {
  const data = new Map()
  return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }
}

test('the default rate is the base plan split by its sessions', () => {
  assert.equal(DEFAULT_RATE, 14119.35)
})

test('creates an entry with sensible defaults', () => {
  const created = entry({ students: '4', who: ' Sara, Luz ' })
  assert.equal(created.minutes, 90)
  assert.equal(created.sessions, 1)
  assert.equal(created.students, 4)
  assert.equal(created.who, 'Sara, Luz')
})

test('rejects invalid data', () => {
  assert.throws(() => entry({ date: '02/12/2026' }), /fecha/)
  assert.throws(() => entry({ time: '25:00' }), /hora/)
  assert.throws(() => entry({ minutes: 0 }), /duración/)
  assert.throws(() => entry({ students: 0 }), /estudiantes/)
  assert.throws(() => entry({ sessions: 0 }), /sesiones/)
})

test('summarizes sessions, days, minutes and earnings', () => {
  const entries = [entry({ id: '1' }), entry({ id: '2', date: '2026-12-04', students: 1 }), entry({ id: '3', date: '2026-12-04', minutes: 60 })]
  assert.deepEqual(summarize(entries, 14000), { classes: 3, noShows: 0, sessions: 3, minutes: 240, days: 2, earned: 42000 })
  assert.equal(summarize([], 14000).earned, 0)
})

test('groups by month, newest first', () => {
  const groups = groupByMonth([
    entry({ id: '1', date: '2026-11-30' }),
    entry({ id: '2', date: '2026-12-04' }),
    entry({ id: '3', date: '2026-12-02' }),
  ])
  assert.deepEqual(groups.map((group) => group.month), ['2026-12', '2026-11'])
  assert.deepEqual(groups[0].entries.map((item) => item.id), ['2', '3'])
  assert.equal(monthKey('2026-12-02'), '2026-12')
})

test('measures progress toward each plan', () => {
  const [base, partTime] = planProgress(40)
  assert.equal(base.fraction, 1)
  assert.equal(base.left, 0)
  assert.equal(partTime.left, 22)
  assert.equal(formatHours(90), '1.5 h')
})

test('the repository saves, removes and keeps the rate', () => {
  const repo = new ClassLogRepository({ storage: memoryStorage() })
  assert.deepEqual(repo.read().classes, [])
  repo.add(entry({ id: 'x' }))
  repo.add(entry({ id: 'y', date: '2026-12-04' }))
  repo.setRate(15000)
  assert.equal(repo.read().rate, 15000)
  assert.equal(repo.remove('x').classes.length, 1)
  assert.throws(() => repo.setRate(-1), /tarifa/)
})

test('a reported no show is paid like a class', () => {
  const noShow = entry({ id: 'n', status: 'no-show' })
  assert.equal(isNoShow(noShow), true)
  assert.equal(entry().status, 'dada')
  const totals = summarize([entry({ id: '1' }), noShow], 14000)
  assert.equal(totals.sessions, 2)
  assert.equal(totals.noShows, 1)
  assert.equal(totals.earned, 28000)
  assert.throws(() => entry({ status: 'cancelada' }), /no show/)
})

test('classes saved before the status field still load as given', () => {
  const storage = memoryStorage()
  const legacy = { ...entry({ id: 'old' }) }
  delete legacy.status
  storage.setItem('apropia.classes', JSON.stringify({ version: 1, rate: 14000, classes: [legacy] }))
  const [loaded] = new ClassLogRepository({ storage }).read().classes
  assert.equal(isNoShow(loaded), false)
})

test('time and duration pickers', () => {
  const times = timeOptions()
  assert.equal(times[0], '06:00')
  assert.equal(times.at(-1), '22:00')
  assert.ok(timeOptions('18:10').includes('18:10'))
  assert.equal(formatTime('18:30'), '6:30 p. m.')
  assert.equal(formatTime('00:00'), '12:00 a. m.')
  assert.equal(formatTime('12:00'), '12:00 p. m.')
  assert.ok(durationOptions(90).includes(90))
  assert.ok(durationOptions(100).includes(100))
  assert.equal(formatDuration(90), '1 h 30 min')
  assert.equal(formatDuration(45), '45 min')
  assert.equal(shiftMonth('2026-12', 1), '2027-01')
  assert.equal(shiftMonth('2026-01', -1), '2025-12')
})
