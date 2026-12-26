import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ESSAYS } from '../../content/saber/index.js'
import { EXAMPLE_QUESTION, EXERCISES, PARAGRAPHS, STAGES } from '../../content/saber/writing.js'
import { createMemoryStorage } from '../storage/memoryStorage.js'
import { SaberRepository } from './SaberRepository.js'
import { clipboardPrompt, tutorPrompt } from './tutorPrompts.js'
import { analyzeEssay, checkPlan, checkStance, EXAM_WRITE_MS, examClock, pickExercises, QUIZ_SIZE, rubricLevel } from './writing.js'

const MODEL = PARAGRAPHS.map((p) => p.ejemplo).join('\n\n')

test('los ejercicios son válidos y cada etapa con ejercicios alcanza para una ronda', () => {
  assert.equal(new Set(EXERCISES.map((e) => e.id)).size, EXERCISES.length)
  for (const e of EXERCISES) {
    assert.ok(e.options[e.answer] && e.why, e.id)
    assert.equal(new Set(e.options).size, e.options.length, e.id)
  }
  for (const s of STAGES.filter((x) => x.kind.includes('quiz'))) assert.equal(pickExercises(s.id).length, QUIZ_SIZE, s.id)
})

test('los ejercicios nuevos salen antes que los vistos', () => {
  const all = EXERCISES.filter((e) => e.stage === 'conectar').map((e) => e.id)
  const fresh = all.slice(0, 3)
  const round = pickExercises('conectar', all.slice(3))
  assert.deepEqual(round.slice(0, 3).map((e) => e.id).sort(), fresh.slice().sort())
  for (const e of round) assert.deepEqual(e.order.slice().sort(), e.options.map((_, i) => i))
})

test('la primera línea: postura, palabras de la pregunta y razón', () => {
  assert.deepEqual(checkStance(PARAGRAPHS[0].ejemplo, EXAMPLE_QUESTION), { stance: true, topic: true, reason: true })
  assert.deepEqual(checkStance('La democracia nació en Grecia.', EXAMPLE_QUESTION), { stance: false, topic: false, reason: false })
  // Hay preguntas sin palabras clave: ahí no se puede saber si responde el tema.
  assert.equal(checkStance('Estoy de acuerdo.', '¿Está de acuerdo con esta afirmación?').topic, null)
})

test('la revisión cuenta párrafos, conectores y oraciones largas', () => {
  const good = analyzeEssay(MODEL, EXAMPLE_QUESTION)
  assert.deepEqual(good.auto, { primera: true, cuatro: true, equilibrio: true, conectores: true })
  assert.equal(good.longSentences.length, 0)
  const bad = analyzeEssay(`${'palabra '.repeat(60)}.`, EXAMPLE_QUESTION)
  assert.deepEqual(bad.auto, { primera: false, cuatro: false, equilibrio: false, conectores: false })
  assert.equal(bad.longSentences.length, 1)
  assert.equal(analyzeEssay('', EXAMPLE_QUESTION).words, 0)
})

test('el plan avisa si las dos razones son la misma', () => {
  const plan = { r1: 'Los estudiantes aprenden mejor con descanso', r2: 'Con descanso los estudiantes aprenden mejor' }
  assert.equal(checkPlan(plan).sameReason, true)
  assert.equal(checkPlan({ ...plan, r2: 'El transporte cuesta menos dinero para las familias' }).sameReason, false)
})

test('el nivel lo da el aspecto más bajo, y solo con la rúbrica completa', () => {
  assert.equal(rubricLevel({ planteamiento: 4 }), null)
  assert.deepEqual(rubricLevel({ planteamiento: 4, organizacion: 2, formaExpresion: 3 }), { level: 2, range: '116 a 149', weakest: ['Organización'] })
})

test('el reloj pasa de planear a escribir y se acaba', () => {
  const exam = { writingAt: 1000 }
  assert.deepEqual(examClock(exam, 400), { phase: 'plan', remaining: 600 })
  assert.equal(examClock(exam, 1000).phase, 'write')
  assert.equal(examClock(exam, 1000 + EXAM_WRITE_MS).phase, 'over')
})

test('los temas de ensayo: oficiales primero y sin el del simulacro', () => {
  assert.equal(ESSAYS.length, 10)
  assert.ok(ESSAYS.every((e) => e.prompt && e.context && !e.id.startsWith('S2-')))
  assert.deepEqual(ESSAYS.map((e) => Boolean(e.generated)), ESSAYS.map((_, i) => i >= 4))
})

test('borradores y lecturas se guardan, y se borran con el progreso', () => {
  const repository = new SaberRepository({ storage: createMemoryStorage() })
  repository.saveWriting({ ...repository.getWriting(), topicId: 'CE-2018-T01', drafts: { 'CE-2018-T01': { essay: 'Hola' } }, done: ['responder'] })
  repository.saveReading('LC26-CTX-01', { tema: 'Drones' })
  repository.saveReading('LC26-CTX-02', { tema: 'Chocolate' })
  assert.equal(repository.getWriting().drafts['CE-2018-T01'].essay, 'Hola')
  assert.deepEqual(Object.keys(repository.getReadings()), ['LC26-CTX-01', 'LC26-CTX-02'])
  repository.clear()
  assert.deepEqual(repository.getWriting().drafts, {})
  assert.deepEqual(repository.getReadings(), {})
})

test('el pedido a la IA lleva los datos, prohíbe escribir el ensayo y no se arma si falta algo', () => {
  const prompt = tutorPrompt('ensayo', { pregunta: EXAMPLE_QUESTION, texto: MODEL })
  assert.ok(prompt.text.includes(MODEL) && prompt.text.includes(EXAMPLE_QUESTION))
  assert.match(clipboardPrompt(prompt), /NUNCA escribas ni reescribas el ensayo/)
  assert.equal(tutorPrompt('ensayo', { pregunta: EXAMPLE_QUESTION, texto: '  ' }), null)
  assert.equal(tutorPrompt('constructor', {}), null)
  assert.equal(tutorPrompt('pregunta', { pregunta: 3, correcta: 'A' }), null)
})
