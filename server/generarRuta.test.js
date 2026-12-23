import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { activeProvider, GeminiError, generateRoute, ProviderNotConfiguredError, RouteRequestError } from './generarRuta.js'
import { OllamaError, requestJson } from './aiJson.js'
import { aiErrorResponse } from './aiErrors.js'
import { toPreparedTopic } from '../tools/preparar-demo.mjs'

const draft = JSON.parse(await readFile(new URL('../src/content/routes/ejemplo-ciclos.json', import.meta.url), 'utf8'))

function withEnv(env, fn) {
  const saved = { ...process.env }
  delete process.env.GEMINI_API_KEY
  delete process.env.ANTHROPIC_API_KEY
  delete process.env.AI_PROVIDER
  delete process.env.OLLAMA_URL
  delete process.env.OLLAMA_MODEL
  delete process.env.OLLAMA_FALLBACK
  Object.assign(process.env, env)
  return fn().finally(() => {
    process.env = saved
  })
}

function stubFetch(t, status, body) {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    calls.push({ url, init })
    return new Response(JSON.stringify(body), { status })
  })
  return calls
}

test('picks Gemini first, Claude when asked, nothing without keys', () => {
  assert.equal(activeProvider({ AI_PROVIDER: 'ollama', GEMINI_API_KEY: 'g' }), 'ollama')
  assert.equal(activeProvider({ GEMINI_API_KEY: 'g', ANTHROPIC_API_KEY: 'a' }), 'gemini')
  assert.equal(activeProvider({ GEMINI_API_KEY: 'g', ANTHROPIC_API_KEY: 'a', AI_PROVIDER: 'claude' }), 'claude')
  assert.equal(activeProvider({ ANTHROPIC_API_KEY: 'a' }), 'claude')
  assert.equal(activeProvider({}), null)
})

test('prepared rounds preserve the final explanation for live AI feedback', () => {
  const quick = Array.from({ length: 4 }, (_, index) => ({ id: `q${index}`, type: 'choice', prompt: 'Pregunta', options: ['a', 'b'], answer: 'a' }))
  const explanation = { id: 'open', type: 'open', prompt: 'Explica por que.', modelAnswer: 'Porque se comprueba antes.', hints: ['Piensa en el orden.'] }
  const prepared = toPreparedTopic({ title: 'Ciclos', questions: [...quick, explanation] }, 'Ciclos')
  assert.equal(prepared.source, 'gemini')
  assert.equal(prepared.questions.length, 5)
  assert.equal(prepared.questions[4].modelAnswer, explanation.modelAnswer)
  assert.deepEqual(prepared.questions[4].hints, explanation.hints)
  assert.equal(new Set(prepared.questions.map((question) => question.id)).size, 5)
  assert.equal(prepared.id, toPreparedTopic({ title: 'Ciclos', questions: [...quick, explanation] }, ' CICLOS ').id)
  assert.throws(() => toPreparedTopic({ title: 'Ciclos', questions: quick }, 'Ciclos'), /cuatro preguntas/)
  assert.throws(() => toPreparedTopic({ title: 'Ciclos', questions: [...quick, { ...explanation, modelAnswer: '' }] }, 'Ciclos'), /respuesta modelo/)
})

test('Ollama: evaluates locally without keys or cloud fallback', (t) =>
  withEnv({ AI_PROVIDER: 'ollama', GEMINI_API_KEY: 'unused-cloud-key', OLLAMA_URL: 'http://127.0.0.1:11434', OLLAMA_MODEL: 'qwen3:4b' }, async () => {
    const { evaluateExplanation } = await import('./evaluarExplicacion.js')
    const verdict = { verdict: 'partial', good: 'Explicas que repite.', missing: '¿Cuándo se comprueba la condición?' }
    const calls = stubFetch(t, 200, { message: { content: JSON.stringify(verdict) }, done_reason: 'stop' })
    assert.deepEqual(await evaluateExplanation({ question: '¿Por qué?', modelAnswer: 'Antes de entrar.', answer: 'Porque repite.' }), verdict)
    assert.equal(calls.length, 1)
    assert.equal(String(calls[0].url), 'http://127.0.0.1:11434/api/chat')
    assert.equal(calls[0].init.headers['x-goog-api-key'], undefined)
    const body = JSON.parse(calls[0].init.body)
    assert.equal(body.model, 'qwen3:4b')
    assert.equal(body.think, false)
    assert.equal(body.stream, false)
    assert.equal(body.options.num_ctx, 2048)
    assert.ok(body.format.properties.verdict)
    assert.match(body.messages[1].content, /Porque repite/)
  }))

test('Ollama: failures stay local and unsupported PDFs fail before calling the model', (t) =>
  withEnv({ AI_PROVIDER: 'ollama', GEMINI_API_KEY: 'unused-cloud-key' }, async () => {
    const calls = stubFetch(t, 404, { error: 'model not found' })
    await assert.rejects(requestJson({ text: 'x', system: 's', schema: {} }), OllamaError)
    assert.equal(calls.length, 1)
    await assert.rejects(requestJson({ text: 'x', pdfBase64: 'pdf' }), RouteRequestError)
    assert.equal(calls.length, 1)
  }))

test('Ollama: rejects truncated or invalid JSON responses', (t) =>
  withEnv({ AI_PROVIDER: 'ollama' }, async () => {
    stubFetch(t, 200, { message: { content: '{' }, done_reason: 'length' })
    await assert.rejects(requestJson({ text: 'x', system: 's', schema: {} }), /incompleta/)
    t.mock.restoreAll()
    stubFetch(t, 200, { message: { content: 'not JSON' }, done_reason: 'stop' })
    await assert.rejects(requestJson({ text: 'x', system: 's', schema: {} }), /formato esperado/)
  }))

test('Ollama: a disconnected server returns a recoverable local error without calling the cloud', (t) =>
  withEnv({ AI_PROVIDER: 'ollama', GEMINI_API_KEY: 'unused-cloud-key' }, async () => {
    let attempts = 0
    t.mock.method(globalThis, 'fetch', async () => {
      attempts += 1
      throw new TypeError('fetch failed')
    })
    await assert.rejects(requestJson({ text: 'x', system: 's', schema: {} }), asyncError => {
      assert.ok(asyncError instanceof OllamaError)
      assert.match(asyncError.message, /dev:local/)
      assert.equal(aiErrorResponse(asyncError, 'test').status, 503)
      return true
    })
    assert.equal(attempts, 1)
  }))

test('Ollama: a compact challenge becomes exactly five valid exercises without changing context size', (t) =>
  withEnv({ AI_PROVIDER: 'ollama' }, async () => {
    const { generateChallenge } = await import('./generarReto.js')
    const compact = {
      title: 'Ciclos',
      choices: Array.from({ length: 3 }, (_, index) => ({ prompt: `Pregunta ${index + 1}`, options: ['a', 'b', 'c'], answer: 'a', explanation: 'La respuesta es a.' })),
      completion: { sentence: 'El ciclo comprueba la ___.', answer: 'condición', alternatives: ['condicion'], explanation: 'Determina si continúa.' },
      explanation: { prompt: '¿Por qué puede no entrar?', modelAnswer: 'Comprueba la condición antes.', hint: 'Piensa en la primera comprobación.' },
    }
    const calls = stubFetch(t, 200, { message: { content: JSON.stringify(compact) }, done_reason: 'stop' })
    const challenge = await generateChallenge({ topic: 'ciclos' })
    assert.deepEqual(challenge.questions.map((question) => question.type), ['choice', 'choice', 'choice', 'typed', 'open'])
    assert.equal(challenge.questions[3].sentence, compact.completion.sentence)
    assert.deepEqual(challenge.questions[4].hints, [compact.explanation.hint])
    const request = JSON.parse(calls[0].init.body)
    assert.equal(request.options.num_ctx, 2048)
    assert.equal(request.options.num_predict, 1100)
    assert.ok(request.format.properties.choices)
    assert.ok(!request.format.properties.questions)
    assert.ok(request.messages[0].content.length < 1500)

    challenge.questions[0].prompt = 'mutated'
    const cached = await generateChallenge({ topic: 'CICLOS' })
    assert.equal(calls.length, 1)
    assert.equal(cached.questions[0].prompt, compact.choices[0].prompt)

    compact.choices[0].answer = 'invalid'
    t.mock.restoreAll()
    stubFetch(t, 200, { message: { content: JSON.stringify(compact) }, done_reason: 'stop' })
    await assert.rejects(generateChallenge({ topic: 'ciclos diferentes' }), /preguntas válidas/)
  }))

test('Gemini: sends the schema and turns the JSON into a course', (t) =>
  withEnv({ GEMINI_API_KEY: 'test-key' }, async () => {
    const calls = stubFetch(t, 200, {
      candidates: [{ finishReason: 'STOP', content: { parts: [{ text: 'pensando', thought: true }, { text: JSON.stringify(draft) }] } }],
    })
    const course = await generateRoute({ text: 'apuntes de ciclos' })

    assert.equal(course.title, 'Ciclos en PSeInt')
    assert.equal(course.modules.length, 3)
    const { url, init } = calls[0]
    assert.match(url, /:generateContent$/)
    assert.equal(init.headers['x-goog-api-key'], 'test-key')
    const body = JSON.parse(init.body)
    assert.equal(body.generationConfig.responseMimeType, 'application/json')
    assert.ok(body.generationConfig.responseJsonSchema.properties.modules)
    assert.match(body.contents[0].parts.at(-1).text, /apuntes de ciclos/)
  }))

test('Gemini: quota errors keep their status', (t) =>
  withEnv({ GEMINI_API_KEY: 'test-key' }, async () => {
    stubFetch(t, 429, { error: { message: 'Resource exhausted' } })
    await assert.rejects(generateRoute({ text: 'x' }), (error) => error instanceof GeminiError && error.status === 429)
  }))

test('Gemini: a blocked answer is a request error', (t) =>
  withEnv({ GEMINI_API_KEY: 'test-key' }, async () => {
    stubFetch(t, 200, { candidates: [{ finishReason: 'SAFETY', content: { parts: [] } }] })
    await assert.rejects(generateRoute({ text: 'x' }), RouteRequestError)
  }))

test('without keys or material it fails before calling anyone', () =>
  withEnv({}, async () => {
    await assert.rejects(generateRoute({ text: 'x' }), ProviderNotConfiguredError)
    await assert.rejects(generateRoute({ text: '  ' }), RouteRequestError)
  }))

test('Gemini: a saturated model falls through to the next one', (t) =>
  withEnv({ GEMINI_API_KEY: 'test-key' }, async () => {
    const urls = []
    let call = 0
    t.mock.method(globalThis, 'fetch', async (url) => {
      urls.push(url)
      call += 1
      if (call === 1) return new Response(JSON.stringify({ error: { message: 'high demand' } }), { status: 503 })
      return new Response(JSON.stringify({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text: JSON.stringify(draft) }] } }] }), { status: 200 })
    })
    const course = await generateRoute({ text: 'x' })
    assert.equal(course.title, 'Ciclos en PSeInt')
    assert.equal(urls.length, 2)
    assert.notEqual(urls[0], urls[1])
  }))

test('explanations: the verdict comes back and the model answer is only in the prompt', (t) =>
  withEnv({ GEMINI_API_KEY: 'test-key' }, async () => {
    const { evaluateExplanation } = await import('./evaluarExplicacion.js')
    const calls = stubFetch(t, 200, {
      candidates: [{ finishReason: 'STOP', content: { parts: [{ text: JSON.stringify({ verdict: 'partial', good: ' Dices que repite. ', missing: ' ¿Qué pasa con la condición? ' }) }] } }],
    })
    const result = await evaluateExplanation({ question: '¿Por qué?', modelAnswer: 'Porque sí', answer: 'Creo que…' })
    assert.deepEqual(result, { verdict: 'partial', good: 'Dices que repite.', missing: '¿Qué pasa con la condición?' })
    assert.match(JSON.parse(calls[0].init.body).contents[0].parts[0].text, /<explicacion_estudiante>Creo que…/)
    await assert.rejects(evaluateExplanation({ question: 'q', modelAnswer: 'm', answer: '  ' }), RouteRequestError)
  }))

test('a challenge comes back as 4 quick questions and an explanation, from the fast model', (t) =>
  withEnv({ GEMINI_API_KEY: 'test-key' }, async () => {
    const { generateChallenge } = await import('./generarReto.js')
    const q = (type, extra) => ({ type, prompt: 'p', sentence: '', options: [], answer: '', alternatives: [], pairs: [], modelAnswer: '', hints: [], explanation: 'e', ...extra })
    const calls = stubFetch(t, 200, {
      candidates: [{ finishReason: 'STOP', content: { parts: [{ text: JSON.stringify({
        title: 'Derivadas',
        questions: [
          q('choice', { options: ['a', 'b', 'c'], answer: 'a' }),
          q('choice', { options: ['a', 'b'], answer: 'z' }),
          q('typed', { sentence: 'x ___', answer: '2' }),
          q('match', { pairs: [{ left: '1', right: 'uno' }, { left: '2', right: 'dos' }] }),
          q('choice', { options: ['x', 'y'], answer: 'y' }),
          q('open', { modelAnswer: 'porque sí', hints: ['piensa'] }),
        ],
      }) }] } }],
    })
    const challenge = await generateChallenge({ topic: 'derivadas' })
    assert.equal(challenge.title, 'Derivadas')
    assert.deepEqual(challenge.questions.map((item) => item.type), ['choice', 'typed', 'match', 'choice', 'open'])
    assert.match(calls[0].url, /flash-lite/)
    assert.match(JSON.parse(calls[0].init.body).contents[0].parts[0].text, /Tema: derivadas/)
    await assert.rejects(generateChallenge({ topic: 'x' }), RouteRequestError)
  }))

test('Gemini first; when it is saturated a configured local model answers', (t) =>
  withEnv({ GEMINI_API_KEY: 'test-key', OLLAMA_URL: 'http://127.0.0.1:11434', OLLAMA_MODEL: 'qwen3:4b' }, async () => {
    const urls = []
    t.mock.method(globalThis, 'fetch', async (url) => {
      urls.push(String(url))
      if (String(url).includes('generativelanguage')) return new Response(JSON.stringify({ error: { message: 'high demand' } }), { status: 503 })
      return new Response(JSON.stringify({ message: { content: JSON.stringify({ verdict: 'ok', good: 'Explicas la idea.', missing: '' }) } }), { status: 200 })
    })
    const { evaluateExplanation } = await import('./evaluarExplicacion.js')
    const result = await evaluateExplanation({ question: 'q', modelAnswer: 'm', answer: 'mi explicación' })
    assert.equal(result.verdict, 'ok')
    assert.ok(urls.some((url) => url.includes('generativelanguage')))
    assert.ok(urls.at(-1).includes('/api/chat'))
  }))

test('without a local model configured, a Gemini failure is reported, not retried locally', (t) =>
  withEnv({ GEMINI_API_KEY: 'test-key' }, async () => {
    stubFetch(t, 503, { error: { message: 'high demand' } })
    const { evaluateExplanation } = await import('./evaluarExplicacion.js')
    await assert.rejects(evaluateExplanation({ question: 'q', modelAnswer: 'm', answer: 'mi explicación' }), GeminiError)
  }))

test('a dropped connection tries the next Gemini model before giving up', (t) =>
  withEnv({ GEMINI_API_KEY: 'test-key' }, async () => {
    let call = 0
    t.mock.method(globalThis, 'fetch', async () => {
      call += 1
      if (call === 1) throw new TypeError('fetch failed')
      return new Response(JSON.stringify({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text: JSON.stringify({ verdict: 'ok', good: 'Explicas «menos denso».', missing: '' }) }] } }] }), { status: 200 })
    })
    const { evaluateExplanation } = await import('./evaluarExplicacion.js')
    const result = await evaluateExplanation({ question: 'q', modelAnswer: 'm', answer: 'porque es menos denso' })
    assert.equal(result.verdict, 'ok')
    assert.equal(call, 2)
  }))
