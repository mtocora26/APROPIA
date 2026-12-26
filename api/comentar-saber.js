import { aiErrorResponse, readJson } from '../server/aiErrors.js'
import { authErrorResponse, requireUser } from '../server/auth.js'
import { commentSaber } from '../server/comentarSaber.js'

// POST /api/comentar-saber  { tipo: 'ensayo' | 'lectura' | 'pregunta', datos }  →  { partes: [{ titulo, texto }] }
export async function POST(request) {
  try {
    await requireUser(request)
  } catch (error) {
    return authErrorResponse(error, 'comentar-saber')
  }
  const input = await readJson(request)
  if (!input) return Response.json({ error: 'La solicitud no es JSON válido.' }, { status: 400 })

  try {
    return Response.json(await commentSaber(input))
  } catch (error) {
    return aiErrorResponse(error, 'comentar-saber')
  }
}
