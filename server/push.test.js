import assert from 'node:assert/strict'
import test from 'node:test'
import { countsByDay, dayKeyIn, goalFrom, reminderFor, validTimeZone } from './push.js'

const answers = (isoList) => JSON.stringify({ version: 1, sessions: [{ answers: isoList.map((answeredAt) => ({ answeredAt })) }] })
// 2026-06-15 20:00 en Bogotá (UTC-5) = 2026-06-16 01:00 UTC.
const NOW = new Date('2026-06-16T01:00:00Z')
const many = (iso, n) => Array.from({ length: n }, () => iso)

test('el día se cuenta en la zona de la persona, no en UTC', () => {
  assert.equal(dayKeyIn('America/Bogota', NOW), '2026-06-15')
  assert.equal(dayKeyIn('UTC', NOW), '2026-06-16')
  // Una respuesta de las 23:00 en Bogotá ya es "mañana" en UTC.
  assert.deepEqual(countsByDay(answers(['2026-06-16T04:00:00Z']), 'America/Bogota'), { '2026-06-15': 1 })
  assert.deepEqual(countsByDay('no es json', 'UTC'), {})
  assert.equal(validTimeZone('Marte/Olimpo'), 'America/Bogota')
})

test('no avisa a quien ya cumplió la meta de hoy', () => {
  const sessionsJson = answers(many('2026-06-15T15:00:00Z', 10))
  assert.equal(reminderFor({ sessionsJson, settingsJson: null, timeZone: 'America/Bogota', now: NOW }), null)
  // Con una meta de 15 sí falta.
  assert.ok(reminderFor({ sessionsJson, settingsJson: JSON.stringify({ goal: 15 }), timeZone: 'America/Bogota', now: NOW }))
})

test('el mensaje cambia según racha y avance', () => {
  const base = { settingsJson: null, timeZone: 'America/Bogota', now: NOW }
  const fresh = reminderFor({ ...base, sessionsJson: null })
  assert.match(fresh.body, /10 preguntas/)
  const partial = reminderFor({ ...base, sessionsJson: answers(many('2026-06-15T15:00:00Z', 4)) })
  assert.match(partial.body, /4 de 10/)
  const streak = reminderFor({ ...base, sessionsJson: answers([...many('2026-06-14T15:00:00Z', 10), ...many('2026-06-13T15:00:00Z', 12)]) })
  assert.match(streak.title, /Racha de 2 días/)
  assert.match(streak.body, /Te faltan 10/)
  assert.equal(streak.url, '/saber?hoy=1')
})

test('goalFrom acepta solo metas razonables', () => {
  assert.equal(goalFrom(JSON.stringify({ goal: 20 })), 20)
  assert.equal(goalFrom(JSON.stringify({ goal: 1 })), 10)
  assert.equal(goalFrom('basura'), 10)
})
