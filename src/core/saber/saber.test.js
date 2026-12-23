import assert from 'node:assert/strict'
import test from 'node:test'
import { SABER } from '../../content/saber/index.js'
import { createMemoryStorage } from '../storage/memoryStorage.js'
import { advance, createSession, finish, start, submitAnswer, toRecord } from './engine.js'
import { expressCount, nextQuestion, startMode, trainingPool } from './modes.js'
import { applyAnswer, boxSummary, dueQuestionIds } from './review.js'
import { SaberRepository } from './SaberRepository.js'
import { classify, computeTrend, summarizeSession } from './stats.js'

const T0 = Date.UTC(2026, 0, 1)
const q = (id, correct = 'A', module = 'RC') => ({ id, module, kind: 'single-select', correctOption: correct, competencia: 'C' })

function play(answers, { target = 1000 } = {}) {
  const s = start(createSession({ mode: 'practice', moduleTimers: { RC: target }, questions: answers.map(([id]) => q(id)) }, T0), T0)
  let t = T0
  answers.forEach(([, pick, ms], i) => {
    t += ms
    submitAnswer(s, pick, t)
    if (i < answers.length - 1) advance(s, t)
  })
  return finish(s, t)
}

test('los bancos: ids únicos, clave dentro de las opciones y contexto existente', () => {
  const seen = new Set()
  for (const question of SABER.questionsById.values()) {
    assert.ok(!seen.has(question.id), `id repetido ${question.id}`)
    seen.add(question.id)
    if (question.kind !== 'single-select') continue
    const keys = question.options.map((o) => o.key)
    assert.equal(new Set(keys).size, keys.length, `opciones repetidas en ${question.id}`)
    if (question.correctOption != null) assert.ok(keys.includes(question.correctOption), `clave fuera de opciones en ${question.id}`)
    if (question.contextId) assert.ok(SABER.getContext(question.contextId), `falta el contexto de ${question.id}`)
  }
})

test('submitAnswer califica, mide el tiempo y registra «No lo sé» sin calificar', () => {
  const s = play([['a', 'A', 500], ['b', 'B', 2500], ['c', null, 100]])
  assert.deepEqual(s.answers.map((a) => a.correct), [true, false, null])
  assert.deepEqual(s.answers.map((a) => a.timeMs), [500, 2500, 100])
  assert.equal(s.answers[2].dontKnow, true)
  assert.equal(toRecord(s).questions, undefined)
})

test('classify cruza rapidez y acierto', () => {
  assert.equal(classify({ correct: true, timeMs: 10, targetMs: 100 }), 'rapida-correcta')
  assert.equal(classify({ correct: false, timeMs: 10, targetMs: 100 }), 'rapida-incorrecta')
  assert.equal(classify({ correct: true, timeMs: 200, targetMs: 100 }), 'lenta-correcta')
  assert.equal(classify({ correct: false, timeMs: 200, targetMs: 100 }), 'lenta-incorrecta')
  assert.equal(classify({ correct: null, timeMs: 1, targetMs: 100 }), null)
})

test('summarizeSession cuenta solo lo calificado y da consejos con muestra suficiente', () => {
  const s = play([['a', 'B', 200], ['b', 'B', 200], ['c', 'B', 200], ['d', 'A', 200], ['e', null, 50]], { target: 1000 })
  const sum = summarizeSession(s)
  assert.equal(sum.total, 4)
  assert.equal(sum.dontKnow, 1)
  assert.equal(sum.overall.accuracy, 0.25)
  assert.ok(sum.tips.some((t) => t.includes('60 %')))
  assert.equal(summarizeSession({ answers: [] }).total, 0)
})

test('computeTrend compara el tiempo promedio con sesiones anteriores', () => {
  const before = play([['a', 'A', 1000], ['b', 'A', 1000]])
  const now = summarizeSession(play([['a', 'A', 500], ['b', 'A', 500]]))
  assert.equal(computeTrend(now, [before]).deltaMs, -500)
  assert.equal(computeTrend(now, []), null)
})

test('repaso Leitner: el fallo vuelve a la caja 0, el acierto rápido sube, el lento no consolida', () => {
  const at = new Date(T0).toISOString()
  const base = { questionId: 'x', module: 'RC', answeredAt: at, targetMs: 100 }
  let state = applyAnswer({}, { ...base, correct: true, timeMs: 50 }, T0)
  assert.equal(state.x.box, 1)
  state = applyAnswer(state, { ...base, correct: true, timeMs: 500 }, T0)
  assert.equal(state.x.box, 1)
  state = applyAnswer(state, { ...base, correct: true, timeMs: 50 }, T0)
  assert.equal(state.x.box, 2)
  assert.equal(state.x.dueForReview, false)
  state = applyAnswer(state, { ...base, correct: false, timeMs: 50 }, T0)
  assert.equal(state.x.box, 0)
  assert.equal(state.x.wrongCount, 1)
  assert.deepEqual(dueQuestionIds(state, null, T0), ['x'])
  assert.deepEqual(dueQuestionIds(state, 'LC', T0), [])
  assert.equal(boxSummary(state, T0).dueNow, 1)
})

test('SaberRepository guarda la sesión una sola vez y alimenta el repaso', () => {
  const repo = new SaberRepository({ storage: createMemoryStorage() })
  const s = play([['a', 'B', 100], ['b', 'A', 100], ['c', null, 100]])
  repo.recordSession(s)
  repo.recordSession(s)
  assert.equal(repo.getSessions().length, 1)
  // Lo acertado rápido sube a la caja 1, que aún es de repaso inmediato; los fallos van primero.
  assert.deepEqual(repo.dueQuestionIds().slice(0, 2).sort(), ['a', 'c'])
  assert.equal(repo.getReviewState().b.box, 1)
  repo.clear()
  assert.equal(repo.getSessions().length, 0)
})

test('SaberRepository rechaza datos con formato desconocido', () => {
  const storage = createMemoryStorage()
  storage.setItem('apropia.saber.sessions', '{"version":9}')
  assert.throws(() => new SaberRepository({ storage }).getSessions(), /no es válido/)
})

test('modos: práctica, simulacro, exprés, entrenamiento y simulacro 2026-2 arman su cola', () => {
  assert.equal(startMode(SABER, 'practice', { moduleId: 'RC' }).questions.length, SABER.officialOf('RC').length)
  const sim = startMode(SABER, 'simulation', { moduleId: 'LC' })
  assert.equal(sim.totalTimeLimitMs, SABER.officialOf('LC').length * SABER.getModule('LC').targetSeconds * 1000)
  const express = startMode(SABER, 'express', { durationMinutes: 15, modules: ['RC'], sources: ['oficial'] })
  assert.equal(express.totalTimeLimitMs, 900_000)
  assert.equal(expressCount(SABER, ['RC'], ['oficial']), SABER.officialOf('RC').length)
  assert.ok(startMode(SABER, 'training', {}).questions.length > 0)
  assert.ok(startMode(SABER, 'simulacro2', { area: 'LC' }).questions.every((x) => x.module === 'LC'))
  assert.equal(startMode(SABER, 'review', { dueIds: [] }), null)
  assert.throws(() => startMode(SABER, 'express', { durationMinutes: 20, modules: ['RC'], sources: ['oficial'] }), /15, 30 o 60/)
  assert.throws(() => startMode(SABER, 'express', { durationMinutes: 15, modules: [], sources: ['oficial'] }), /área/)
})

test('exprés rebaraja el banco al agotarse y no repite la pregunta recién respondida', () => {
  const s = startMode(SABER, 'express', { durationMinutes: 15, modules: ['FP'], sources: ['oficial'] })
  const n = s.questions.length
  s.currentIndex = n - 1
  const last = s.questions[n - 1].id
  assert.equal(nextQuestion(s), true)
  assert.equal(s.questions.length, n * 2)
  assert.notEqual(s.questions[n].id, last)
  const p = startMode(SABER, 'practice', { moduleId: 'FP' })
  p.currentIndex = p.questions.length - 1
  assert.equal(nextQuestion(p), false)
})

test('entrenamiento filtra por fuente y tema', () => {
  const own = trainingPool(SABER, { moduleId: 'RC', source: 'propio' })
  assert.ok(own.length > 0 && own.every((x) => x.generated))
  const official = trainingPool(SABER, { moduleId: 'RC', source: 'oficial' })
  assert.ok(official.every((x) => !x.generated))
  const topic = SABER.trainingMetaFor(own[0]).topic
  assert.ok(trainingPool(SABER, { moduleId: 'RC', topic }).every((x) => SABER.trainingMetaFor(x)?.topic === topic))
})

test('meta diaria: cuenta por día local, racha y los últimos 7 días', async () => {
  const { goalStreak, lastDays, pickDaily, todayProgress } = await import('./daily.js')
  const day = (offset, n) => ({ answers: Array.from({ length: n }, () => ({ answeredAt: new Date(2026, 5, 15 - offset, 12).toISOString() })) })
  const sessions = [day(0, 4), day(1, 10), day(2, 12), day(4, 10)]
  assert.deepEqual(todayProgress(sessions, '2026-06-15', 10), { done: 4, goal: 10, met: false, remaining: 6 })
  // Hoy aún no cumple, pero la racha sigue viva hasta que termine el día: ayer y antier sí.
  assert.equal(goalStreak(sessions, '2026-06-15', 10), 2)
  assert.equal(goalStreak(sessions, '2026-06-15', 4), 3)
  const week = lastDays(sessions, '2026-06-15', 10)
  assert.equal(week.length, 7)
  assert.equal(week.at(-1).key, '2026-06-15')
  assert.deepEqual(week.map((d) => d.met), [false, false, true, false, true, true, false])

  const mk = (m, n) => Array.from({ length: n }, (_, i) => ({ id: `${m}${i}`, module: m }))
  const pools = [mk('A', 8), mk('B', 8), mk('C', 8)]
  const due = [{ id: 'A0', module: 'A' }, { id: 'B0', module: 'B' }]
  const keep = (list) => list
  const picked = pickDaily({ goal: 10, dueQuestions: due, pools, seenIds: new Set(['C1']), shuffle: keep })
  assert.equal(picked.length, 10)
  assert.equal(new Set(picked.map((q) => q.id)).size, 10)
  assert.ok(picked.slice(0, 2).every((q) => ['A0', 'B0'].includes(q.id)))
  assert.ok(!picked.some((q) => q.id === 'C1'))
  assert.ok(new Set(picked.map((q) => q.module)).size === 3)
  // Si ya viste todo, vuelve a barajar el banco completo en vez de quedarse sin preguntas.
  const all = new Set(pools.flat().map((q) => q.id))
  assert.equal(pickDaily({ goal: 5, dueQuestions: [], pools, seenIds: all, shuffle: keep }).length, 5)
})

test('ajustes: meta con valor por defecto y límites', () => {
  const repo = new SaberRepository({ storage: createMemoryStorage() })
  assert.deepEqual(repo.getSettings(), { goal: 10 })
  assert.deepEqual(repo.saveSettings({ goal: 15 }), { goal: 15 })
  assert.equal(repo.saveSettings({ goal: 999 }).goal, 10)
  const s = start(createSession({ mode: 'practice', questions: [q('x')] }, T0), T0)
  submitAnswer(s, 'A', T0 + 10)
  repo.recordSession(finish(s, T0 + 10))
  assert.ok(repo.answeredIds().has('x'))
})

test('modo Hoy arma la meta con repaso primero y sin repetir', () => {
  const s = startMode(SABER, 'today', { goal: 10, dueIds: [], seenIds: [] })
  assert.equal(s.questions.length, 10)
  assert.equal(new Set(s.questions.map((x) => x.id)).size, 10)
  assert.ok(new Set(s.questions.map((x) => x.module)).size > 1)
})
