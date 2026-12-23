import Anthropic from '@anthropic-ai/sdk'

/**
 * One JSON answer from the configured model. Runs only on the server: the API
 * key never reaches the browser. Both providers fill a fixed JSON schema
 * (structured outputs), so the answer is always parseable.
 *
 *   GEMINI_API_KEY     → Gemini (GEMINI_MODEL: comma-separated, tried in order)
 *   ANTHROPIC_API_KEY  → Claude (APROPIA_MODEL, default claude-opus-5-5)
 *   AI_PROVIDER=gemini|claude|ollama picks one when several are set.
 *
 * Gemini goes first. When it fails (saturated, out of quota, slow or offline)
 * and a local Ollama is configured (OLLAMA_URL or OLLAMA_MODEL), the same
 * request falls back to it; OLLAMA_FALLBACK=false turns that off.
 */

const CLAUDE_MODEL = process.env.APROPIA_MODEL || 'claude-opus-5-5'
const CLAUDE_EFFORT = process.env.APROPIA_EFFORT || 'low'
// Free-tier models get saturated (503) at peak hours: the next one is tried.
const GEMINI_MODELS = modelList(process.env.GEMINI_MODEL, 'gemini-3.6-flash,gemini-3.5-flash-lite')
// Short answers (a 5-question round, judging an explanation) go to the lighter
// model first: it answers in a few seconds.
export const GEMINI_FAST_MODELS = modelList(process.env.GEMINI_FAST_MODEL, 'gemini-3.5-flash-lite,gemini-3.6-flash')

function modelList(value, fallback) {
  return (value || fallback)
    .split(',')
    .map((model) => model.trim())
    .filter(Boolean)
}
const GEMINI_ATTEMPT_MS = Number(process.env.GEMINI_TIMEOUT_MS) || 75_000
const GEMINI_RETRY_STATUSES = new Set([429, 500, 503, 504])
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models'

/** The request or the material cannot be processed; the message is for the student. */
export class AiRequestError extends Error {
  constructor(message) {
    super(message)
    this.name = 'AiRequestError'
  }
}

export class ProviderNotConfiguredError extends Error {
  constructor() {
    super('No hay GEMINI_API_KEY ni ANTHROPIC_API_KEY')
    this.name = 'ProviderNotConfiguredError'
  }
}

/** Gemini answered with an HTTP error; `status` 429 means the free quota ran out. */
export class GeminiError extends Error {
  constructor(status, message) {
    super(`Gemini ${status}: ${message}`)
    this.name = 'GeminiError'
    this.status = status
  }
}

export class OllamaError extends Error {
  constructor(message) {
    super(message)
    this.name = 'OllamaError'
  }
}

const BLOCKED = 'No pudimos procesar este material. Prueba con otro.'

export function activeProvider(env = process.env) {
  const wanted = env.AI_PROVIDER?.toLowerCase()
  if (wanted === 'ollama') return 'ollama'
  if (wanted === 'gemini' && env.GEMINI_API_KEY) return 'gemini'
  if (wanted === 'claude' && env.ANTHROPIC_API_KEY) return 'claude'
  if (env.GEMINI_API_KEY) return 'gemini'
  if (env.ANTHROPIC_API_KEY) return 'claude'
  return null
}

/** A local Ollama to fall back to when Gemini fails. Never on a deploy without one. */
export function hasOllamaFallback(env = process.env) {
  return env.OLLAMA_FALLBACK !== 'false' && Boolean(env.OLLAMA_URL || env.OLLAMA_MODEL)
}

// Gemini failures worth retrying locally: saturation, quota, server errors,
// timeouts and no connection. A bad key or a blocked answer is not.
function shouldFallBack(error) {
  if (error instanceof GeminiError) return error.status === 429 || error.status >= 500
  return error.name === 'TimeoutError' || error instanceof TypeError
}

/**
 * @param {object} request
 * @param {string} request.system
 * @param {string} request.text
 * @param {object} request.schema       JSON Schema of the answer
 * @param {string} [request.pdfBase64]
 * @param {string} [request.fileName]
 * @param {number} [request.maxTokens]
 * @param {number} [request.attemptMs]  per-model timeout (Gemini)
 * @param {string[]} [request.models]   Gemini models to try, in order
 * @param {string} [request.tag]        name used in the server logs
 * @param {object} [request.local]      { system, schema, maxTokens } for the local model
 */
export async function requestJson(request) {
  return (await requestJsonFrom(request)).data
}

/** Like `requestJson`, plus which provider answered: the local model can answer in its own shape. */
export async function requestJsonFrom(request) {
  const provider = activeProvider()
  if (provider === 'ollama') return { provider, data: await requestFromOllama({ ...request, ...request.local }) }
  if (provider === 'claude') return { provider, data: await requestFromClaude(request) }
  if (provider !== 'gemini') throw new ProviderNotConfiguredError()

  try {
    return { provider, data: await requestFromGemini(request) }
  } catch (error) {
    if (!hasOllamaFallback() || !shouldFallBack(error)) throw error
    console.warn(`${request.tag ?? 'ia'}: Gemini falló (${error.message}); respondo con el modelo local`)
    return { provider: 'ollama', data: await requestFromOllama({ ...request, ...request.local }) }
  }
}

async function requestFromOllama({ system, text, schema, pdfBase64, maxTokens = 4096, tag }) {
  if (pdfBase64) throw new AiRequestError('El modelo local acepta texto, no PDF. Pega el contenido de tus apuntes.')

  const explanation = tag === 'evaluar-explicacion'
  const challenge = tag === 'generar-reto'
  let response
  try {
    response = await fetch(new URL('/api/chat', process.env.OLLAMA_URL || 'http://127.0.0.1:11434'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(Number(process.env.OLLAMA_TIMEOUT_MS) || 120_000),
      body: JSON.stringify({
        model: process.env.OLLAMA_MODEL || 'qwen3:4b',
        stream: false,
        think: false,
        keep_alive: -1,
        format: schema,
        options: {
          temperature: 0,
          num_ctx: explanation || challenge ? 2048 : 4096,
          num_predict: Math.min(maxTokens, explanation ? 400 : 4096),
        },
        messages: [{ role: 'system', content: system }, { role: 'user', content: text }],
      }),
    })
  } catch (error) {
    throw new OllamaError(error.name === 'TimeoutError'
      ? 'El modelo local tardó demasiado. Intenta de nuevo.'
      : 'No pudimos conectar con Ollama. Inicia la demo con npm run dev:local.')
  }

  const data = await response.json().catch(() => null)
  if (!response.ok) {
    throw new OllamaError(response.status === 404
      ? 'No encontramos el modelo local. Revisa OLLAMA_MODEL y descarga el modelo en Ollama.'
      : 'Ollama no pudo completar la respuesta. Revisa el servidor local e intenta de nuevo.')
  }
  if (data?.done_reason === 'length') throw new OllamaError('La respuesta local quedó incompleta. Prueba con un tema o unos apuntes más breves.')
  try {
    return JSON.parse(data.message.content)
  } catch {
    throw new OllamaError('La respuesta del modelo local no tiene el formato esperado. Intenta de nuevo.')
  }
}

async function requestFromGemini({ system, text, schema, pdfBase64, maxTokens = 32000, attemptMs = GEMINI_ATTEMPT_MS, models = GEMINI_MODELS, tag = 'ia' }) {
  const parts = []
  if (pdfBase64) parts.push({ inline_data: { mime_type: 'application/pdf', data: pdfBase64 } })
  parts.push({ text })

  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: 'user', parts }],
    generationConfig: {
      responseMimeType: 'application/json',
      responseJsonSchema: schema,
      maxOutputTokens: maxTokens,
    },
  })

  let lastError
  for (const model of models) {
    try {
      return await callGemini(model, body, attemptMs)
    } catch (error) {
      // A dropped connection is worth one more try too: the next model may get through.
      const retryable = error.name === 'TimeoutError' || error instanceof TypeError || (error instanceof GeminiError && GEMINI_RETRY_STATUSES.has(error.status))
      if (!retryable) throw error
      console.warn(`${tag}: ${model} no respondió (${error.message}), probando el siguiente`)
      lastError = error
    }
  }
  throw lastError.name === 'TimeoutError' ? new GeminiError(504, lastError.message) : lastError
}

async function callGemini(model, body, attemptMs) {
  const response = await fetch(`${GEMINI_URL}/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body,
    signal: AbortSignal.timeout(attemptMs),
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new GeminiError(response.status, data.error?.message ?? response.statusText)

  const candidate = data.candidates?.[0]
  if (!candidate) throw new AiRequestError(BLOCKED)
  if (candidate.finishReason === 'MAX_TOKENS') throw new Error('La respuesta quedó incompleta (MAX_TOKENS).')
  if (candidate.finishReason && candidate.finishReason !== 'STOP') throw new AiRequestError(BLOCKED)

  // Thinking models may add thought parts; the JSON is in the regular text parts.
  const json = (candidate.content?.parts ?? [])
    .filter((part) => typeof part.text === 'string' && !part.thought)
    .map((part) => part.text)
    .join('')
  if (!json) throw new Error('La respuesta llegó vacía.')
  return JSON.parse(json)
}

async function requestFromClaude({ system, text, schema, pdfBase64, fileName, maxTokens = 32000 }) {
  const content = []
  if (pdfBase64) {
    content.push({
      type: 'document',
      source: { type: 'base64', media_type: 'application/pdf', data: pdfBase64 },
      ...(fileName && { title: fileName }),
    })
  }
  content.push({ type: 'text', text })

  const message = await new Anthropic().beta.messages
    .stream({
      model: CLAUDE_MODEL,
      max_tokens: maxTokens,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: CLAUDE_EFFORT, format: { type: 'json_schema', schema } },
      system,
      messages: [{ role: 'user', content }],
    })
    .finalMessage()

  if (message.stop_reason === 'refusal') throw new AiRequestError(BLOCKED)
  if (message.stop_reason === 'max_tokens') throw new Error('La respuesta quedó incompleta (max_tokens).')

  const json = message.content.find((block) => block.type === 'text')?.text
  if (!json) throw new Error('La respuesta llegó vacía.')
  return JSON.parse(json)
}
