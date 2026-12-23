import assert from 'node:assert/strict'
import test from 'node:test'
import { apoSays, pick } from './apoVoice.js'

const choice = { id: 'q1', type: 'choice' }

test('the same question always gets the same line; others vary', () => {
  assert.equal(pick(['a', 'b', 'c'], 'q1'), pick(['a', 'b', 'c'], 'q1'))
  const seen = new Set(['q1', 'q2', 'q3', 'q4', 'q5', 'q6'].map((id) => pick(['a', 'b', 'c'], id)))
  assert.ok(seen.size > 1)
})

test('a miss names what was picked, with the «ups» face', () => {
  const said = apoSays({ technique: 'recuperar', answer: { correct: false, value: 'Kilobyte' }, exercise: choice, limitMs: 20_000 })
  assert.equal(said.pose, 'ups')
  assert.match(said.say, /^Elegiste «Kilobyte»\./)
})

test('a fast right answer says so; a streak of three is counted', () => {
  const fast = apoSays({ technique: 'recuperar', answer: { correct: true, elapsedMs: 2_000 }, exercise: choice, limitMs: 20_000 })
  assert.equal(fast.pose, 'celebra')
  assert.match(fast.say, /Rapidísimo|Ni lo pensaste|al instante/)
  const streak = apoSays({ technique: 'conectar', answer: { correct: true, elapsedMs: 10_000 }, exercise: choice, limitMs: 40_000, before: [{ correct: true }, { correct: true }] })
  assert.match(streak.say, /3 seguidas\.$/)
})

test('coming back from a miss is noticed', () => {
  const said = apoSays({ technique: 'detectar', answer: { correct: true, elapsedMs: 10_000 }, exercise: choice, limitMs: 20_000, before: [{ correct: false }] })
  assert.match(said.say, /anterior/)
})

test('calibration talks about the confidence, not the answer', () => {
  const sureWrong = apoSays({ technique: 'calibrar', answer: { correct: false, sure: true, value: 'x' }, exercise: choice, limitMs: 20_000 })
  assert.equal(sureWrong.pose, 'ups')
  assert.match(sureWrong.say, /seguro/i)
  assert.doesNotMatch(sureWrong.say, /Elegiste/)
})

test('no exclamations anywhere in what Apo says', () => {
  const cases = [
    { technique: 'recuperar', answer: { correct: true, elapsedMs: 1 } },
    { technique: 'explicar', answer: { correct: false, value: { verdict: 'miss' } } },
    { technique: 'explicar', answer: { correct: false, value: { verdict: 'partial' } } },
    { technique: 'recuperar', answer: { correct: false, timedOut: true } },
  ]
  for (const { technique, answer } of cases) {
    assert.doesNotMatch(apoSays({ technique, answer, exercise: choice, limitMs: 20_000 }).say, /[!¡]/)
  }
})
