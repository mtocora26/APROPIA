import assert from 'node:assert/strict'
import test from 'node:test'
import { AiRequestError } from './aiJson.js'
import { commentSaber } from './comentarSaber.js'

const KEYS = ['GEMINI_API_KEY', 'ANTHROPIC_API_KEY', 'AI_PROVIDER', 'OLLAMA_URL', 'OLLAMA_MODEL', 'OLLAMA_FALLBACK']

function setup(t, answer) {
  const saved = Object.fromEntries(KEYS.map((k) => [k, process.env[k]]))
  KEYS.forEach((k) => delete process.env[k])
  process.env.GEMINI_API_KEY = 'test-key'
  t.after(() => KEYS.forEach((k) => (saved[k] === undefined ? delete process.env[k] : (process.env[k] = saved[k]))))
  return t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text: JSON.stringify(answer) }] } }] }))
}

const essay = { tipo: 'ensayo', datos: { pregunta: '¿Está de acuerdo?', texto: 'Estoy de acuerdo porque sí.' } }

test('devuelve las partes del comentario y descarta las vacías', async (t) => {
  const fetch = setup(t, { partes: [{ titulo: 'Planteamiento', texto: 'Bien.' }, { titulo: 'Vacía', texto: ' ' }] })
  assert.deepEqual(await commentSaber(essay), { partes: [{ titulo: 'Planteamiento', texto: 'Bien.' }] })
  const body = JSON.parse(fetch.mock.calls[0].arguments[1].body)
  assert.ok(body.contents[0].parts[0].text.includes(essay.datos.texto))
})

test('sin texto, con un tipo desconocido o demasiado largo no llama a la IA', async (t) => {
  const fetch = setup(t, {})
  await assert.rejects(commentSaber({ tipo: 'ensayo', datos: { pregunta: 'x' } }), AiRequestError)
  await assert.rejects(commentSaber({ tipo: 'otro', datos: {} }), AiRequestError)
  await assert.rejects(commentSaber(), AiRequestError)
  await assert.rejects(commentSaber({ tipo: 'ensayo', datos: { pregunta: 'x', texto: 'a'.repeat(20_001) } }), AiRequestError)
  assert.equal(fetch.mock.callCount(), 0)
})

test('una respuesta sin partes es un error, no un comentario vacío', async (t) => {
  setup(t, { partes: [] })
  await assert.rejects(commentSaber(essay), /formato/)
})
