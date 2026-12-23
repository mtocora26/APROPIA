import { readJson } from '../server/aiErrors.js'
import { authErrorResponse, requireUser } from '../server/auth.js'
import { StoreRequestError, deleteItem, readAll, writeItems } from '../server/almacen.js'

// Everything needs a session, and each user only sees their own keys (see server/auth.js, server/almacen.js).
// GET    /api/almacen                         → { items: { key: value }, versions: { key: ms } }
// PUT    /api/almacen  { items, bases? }      → { ok, versions, conflicts }  (a conflict: the key changed since `bases[key]`)
// DELETE /api/almacen?key=…&base=…            → { ok, conflict? }
async function handle(request, action) {
  try {
    const user = await requireUser(request)
    return Response.json(await action(user.usuario), { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    if (error instanceof StoreRequestError) {
      return Response.json({ error: error.message }, { status: 400 })
    }
    return authErrorResponse(error, 'almacen')
  }
}

export const GET = (request) => handle(request, (userId) => readAll(userId))

export const DELETE = (request) =>
  handle(request, async (userId) => {
    const params = new URL(request.url).searchParams
    const base = params.get('base')
    const outcome = await deleteItem(userId, params.get('key'), base === null ? undefined : Number(base))
    return { ok: !outcome.conflict, ...outcome }
  })

export async function PUT(request) {
  const body = await readJson(request)
  if (!body) return Response.json({ error: 'La solicitud no es JSON válido.' }, { status: 400 })

  return handle(request, async (userId) => ({ ok: true, ...(await writeItems(userId, body.items, body.bases)) }))
}
