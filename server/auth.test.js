import assert from 'node:assert/strict'
import test from 'node:test'
import { AuthError, COOKIE_NAME, hashPassword, hashToken, isSameOrigin, newToken, normalizeUser, parseCookies, sessionCookie, verifyPassword } from './auth.js'

const request = (headers = {}, method = 'POST') => new Request('http://localhost/api/auth', { method, headers })

test('a password is stored hashed with its own salt and verifies only when right', async () => {
  const a = await hashPassword('una contraseña larga y buena')
  const b = await hashPassword('una contraseña larga y buena')
  assert.match(a, /^scrypt\$32768\$8\$1\$/)
  assert.notEqual(a, b)
  assert.ok(!a.includes('contraseña'))
  assert.equal(await verifyPassword('una contraseña larga y buena', a), true)
  assert.equal(await verifyPassword('otra contraseña distinta', a), false)
  assert.equal(await verifyPassword('', a), false)
  assert.equal(await verifyPassword('x', 'no-es-un-hash'), false)
})

test('short passwords are refused', async () => {
  await assert.rejects(() => hashPassword('corta'), (error) => error instanceof AuthError && error.status === 400)
})

test('tokens are random and only their hash is meant to be stored', () => {
  const [a, b] = [newToken(), newToken()]
  assert.notEqual(a, b)
  assert.ok(a.length >= 43)
  assert.match(hashToken(a), /^[0-9a-f]{64}$/)
  assert.notEqual(hashToken(a), a)
})

test('cookies are read by name; the session cookie is httpOnly and Lax, Secure over https', () => {
  assert.deepEqual(parseCookies(`a=1; ${COOKIE_NAME}=tok%20en; b=2`), { a: '1', [COOKIE_NAME]: 'tok en', b: '2' })
  assert.deepEqual(parseCookies(null), {})
  const local = sessionCookie(request(), 'abc', 60)
  assert.match(local, /HttpOnly/)
  assert.match(local, /SameSite=Lax/)
  assert.doesNotMatch(local, /Secure/)
  assert.match(sessionCookie(request({ 'x-forwarded-proto': 'https' }), 'abc', 60), /Secure/)
})

test('changes only come from our own pages', () => {
  assert.equal(isSameOrigin(request({ host: 'localhost:5173', origin: 'http://localhost:5173' })), true)
  assert.equal(isSameOrigin(request({ host: 'localhost:5173', origin: 'https://evil.example' })), false)
  assert.equal(isSameOrigin(request({ host: 'localhost:5173', 'sec-fetch-site': 'same-origin' })), true)
  assert.equal(isSameOrigin(request({ host: 'localhost:5173', 'sec-fetch-site': 'cross-site' })), false)
  assert.equal(isSameOrigin(request({ host: 'localhost:5173' })), false)
})

test('user names are compared without case or spaces', () => {
  assert.equal(normalizeUser('  Manuel@Correo.com '), 'manuel@correo.com')
  assert.equal(normalizeUser(undefined), '')
})
