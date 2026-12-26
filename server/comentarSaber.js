import { tutorPrompt } from '../src/core/saber/tutorPrompts.js'
import { AiRequestError, GEMINI_FAST_MODELS, requestJson } from './aiJson.js'

/** Comentario del tutor sobre un ensayo, una lectura o una pregunta de Saber. Nunca escribe el ensayo. */

const MAX_CHARS = 20_000
const ATTEMPT_MS = 25_000

const SCHEMA = {
  type: 'object',
  properties: {
    partes: {
      type: 'array',
      items: {
        type: 'object',
        properties: { titulo: { type: 'string' }, texto: { type: 'string' } },
        required: ['titulo', 'texto'],
        additionalProperties: false,
      },
    },
  },
  required: ['partes'],
  additionalProperties: false,
}

/**
 * @param {{ tipo: 'ensayo' | 'lectura' | 'pregunta', datos: Record<string, string> }} input
 * @returns {Promise<{ partes: { titulo: string, texto: string }[] }>}
 */
export async function commentSaber({ tipo, datos } = {}) {
  const prompt = tutorPrompt(tipo, datos)
  if (!prompt) throw new AiRequestError('Falta el texto para comentar.')
  if (prompt.text.length > MAX_CHARS) throw new AiRequestError('El texto es muy largo para comentarlo.')

  const result = await requestJson({
    system: `${prompt.system}\n\nCada parte va en «partes», con su «titulo» y su «texto» sin Markdown.`,
    text: prompt.text,
    schema: SCHEMA,
    maxTokens: 3000,
    attemptMs: ATTEMPT_MS,
    models: GEMINI_FAST_MODELS,
    tag: 'comentar-saber',
  })
  const partes = (Array.isArray(result?.partes) ? result.partes : []).filter((p) => typeof p?.titulo === 'string' && typeof p?.texto === 'string' && p.texto.trim())
  if (!partes.length) throw new Error('El comentario no trajo el formato esperado.')
  return { partes }
}
