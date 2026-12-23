const API_URL = '/api/auth'
const TIMEOUT_MS = 8000

async function call(method, body) {
  const response = await fetch(API_URL, {
    method,
    signal: AbortSignal.timeout(TIMEOUT_MS),
    ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'No se pudo completar la solicitud.')
  return data
}

/** The user of the current session, or null (also null when the server cannot be reached). */
export async function fetchSession() {
  try {
    return (await call('GET')).user ?? null
  } catch {
    return null
  }
}

export async function signIn(usuario, password) {
  return (await call('POST', { usuario, password })).user
}

export async function signOut() {
  await call('DELETE')
}
