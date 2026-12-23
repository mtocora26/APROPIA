import { readJson } from '../server/aiErrors.js'
import { authErrorResponse, requireUser } from '../server/auth.js'
import { PushRequestError, isConfigured, removeSubscription, saveSubscription, vapidPublicKey } from '../server/push.js'

// GET    /api/push                                  → { configured, publicKey }   (sin sesión: solo dice si hay claves)
// POST   /api/push  { subscription, timeZone }      → { ok }                       (guarda este navegador)
// DELETE /api/push  { endpoint }                    → { ok }                       (lo quita)
export const GET = () => Response.json({ configured: isConfigured(), publicKey: vapidPublicKey() }, { headers: { 'Cache-Control': 'no-store' } })

async function handle(request, action) {
  const body = await readJson(request)
  if (!body) return Response.json({ error: 'La solicitud no es JSON válido.' }, { status: 400 })
  try {
    const user = await requireUser(request)
    await action(user.usuario, body)
    return Response.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    if (error instanceof PushRequestError) return Response.json({ error: error.message }, { status: 400 })
    return authErrorResponse(error, 'push')
  }
}

export const POST = (request) => handle(request, (userId, body) => saveSubscription(userId, body.subscription, body.timeZone))
export const DELETE = (request) => handle(request, (userId, body) => removeSubscription(userId, body.endpoint))
