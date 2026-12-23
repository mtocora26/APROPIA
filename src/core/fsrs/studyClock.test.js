import assert from 'node:assert/strict'
import test from 'node:test'
import { STUDY_CLOCK_START, STUDY_DAY_REAL_DAYS, realDays, studyNow } from './studyClock.js'

const DAY_MS = 24 * 60 * 60 * 1000

test('the study clock starts at its anchor and runs slower than the real one', () => {
  assert.equal(studyNow(STUDY_CLOCK_START).getTime(), STUDY_CLOCK_START.getTime())

  const later = new Date(STUDY_CLOCK_START.getTime() + 3 * DAY_MS)
  assert.equal((studyNow(later) - STUDY_CLOCK_START) / DAY_MS, 3 / STUDY_DAY_REAL_DAYS)
})

test('two sessions two days apart are at least one study day apart', () => {
  const monday = new Date(STUDY_CLOCK_START.getTime() + 10 * DAY_MS)
  const wednesday = new Date(monday.getTime() + 2 * DAY_MS)
  assert.ok((studyNow(wednesday) - studyNow(monday)) / DAY_MS >= 1)
})

test('realDays converts study days to real days for display', () => {
  assert.equal(realDays(0), 0)
  assert.equal(realDays(2), 3)
  assert.equal(realDays(10), 15)
})
