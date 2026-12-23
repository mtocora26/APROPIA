import { readJson } from '../server/aiErrors.js'
import { assertSameOrigin, authErrorResponse, COOKIE_NAME, currentUser, login, logout, SESSION_DAYS, sessionCookie } from '../server/auth.js'

// GET    /api/auth                       → { user } (user is null without a session)
// POST   /api/auth  { usuario, password } → { user } and the session cookie
// DELETE /api/auth                       → { ok } and the cookie is cleared
export async function GET(request) {
  try {
    return Response.json({ user: await currentUser(request) }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    return authErrorResponse(error, 'auth')
  }
}

export async function POST(request) {
  try {
    assertSameOrigin(request)
    const body = await readJson(request)
    if (!body) return Response.json({ error: 'La solicitud no es JSON válido.' }, { status: 400 })
    const { token, user } = await login(request, body)
    return Response.json({ user }, { headers: { 'Set-Cookie': sessionCookie(request, token, SESSION_DAYS * 24 * 60 * 60), 'Cache-Control': 'no-store' } })
  } catch (error) {
    return authErrorResponse(error, 'auth')
  }
}

export async function DELETE(request) {
  try {
    assertSameOrigin(request)
    await logout(request)
    return Response.json({ ok: true }, { headers: { 'Set-Cookie': `${COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`, 'Cache-Control': 'no-store' } })
  } catch (error) {
    return authErrorResponse(error, 'auth')
  }
}
