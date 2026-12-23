import assert from 'node:assert/strict'
import test from 'node:test'
import { GameResultsRepository } from './GameResultsRepository.js'
import { newestFirst, NO_NAME, resultsOf, studentsIn } from './history.js'

const memory = () => {
  const data = new Map()
  return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }
}

const session = (id, fecha, ...names) => ({ id, juego: 'so-or-such', fecha, resultados: names.map((quien) => ({ id: 'x', etiqueta: 'so', ok: true, quien })) })

test('upsert replaces the session with the same id and keeps its place', () => {
  const repository = new GameResultsRepository({ storage: memory() })
  repository.upsert(session('a', '2026-12-09T10:00:00Z', 'Juana Moreno'))
  repository.upsert(session('b', '2026-12-09T11:00:00Z', 'Yireth Ortiz'))
  repository.upsert(session('a', '2026-12-09T10:00:00Z', 'Juana Moreno', 'Juana Moreno'))
  const sessions = repository.read().sessions
  assert.deepEqual(sessions.map((item) => item.id), ['a', 'b'])
  assert.equal(sessions[0].resultados.length, 2)
})

test('history lists students by full name and sessions newest first', () => {
  const sessions = [session('a', '2026-12-09T10:00:00Z', 'Juana Moreno', ''), session('b', '2026-12-09T11:00:00Z', 'Yireth Ortiz')]
  assert.deepEqual(studentsIn(sessions), ['Juana Moreno', NO_NAME, 'Yireth Ortiz'])
  assert.deepEqual(newestFirst(sessions).map((item) => item.id), ['b', 'a'])
  assert.equal(resultsOf(sessions[0], 'Juana Moreno').length, 1)
  assert.equal(resultsOf(sessions[0], '').length, 2)
})
