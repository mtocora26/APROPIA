import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { getDb } from './db.js'

/**
 * Login and sessions.
 *  - Passwords: scrypt with a random salt per user. Only `scrypt$N$r$p$salt$hash` is stored.
 *  - Sessions: a random 256-bit token in an httpOnly cookie. The database keeps only its SHA-256, so a leaked
 *    database cannot be used to open sessions. Idle sessions expire after SESSION_DAYS; use renews them.
 *  - Login attempts are limited per user and per address (collection `login_attempts`, with TTL).
 */

const scryptAsync = promisify(scrypt)

export const COOKIE_NAME = 'apropia_sesion'
export const SESSION_DAYS = 30
export const MIN_PASSWORD_LENGTH = 12
const SCRYPT = { N: 2 ** 15, r: 8, p: 1, keylen: 64 }
const SCRYPT_MAXMEM = 128 * SCRYPT.N * SCRYPT.r * 2
const RENEW_AFTER_MS = 24 * 60 * 60 * 1000
const DAY_MS = 24 * 60 * 60 * 1000
const MAX_FAILED_PER_USER = 5
const MAX_FAILED_PER_ADDRESS = 20
const LOCK_MS = 15 * 60 * 1000

export class AuthError extends Error {
  constructor(message, status = 401, extra = {}) {
    super(message)
    this.status = status
    Object.assign(this, extra)
  }
}

// ---------- Passwords ----------

export async function hashPassword(password) {
  if (typeof password !== 'string' || password.length < MIN_PASSWORD_LENGTH) {
    throw new AuthError(`La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`, 400)
  }
  const salt = randomBytes(16)
  const hash = await scryptAsync(password.normalize('NFKC'), salt, SCRYPT.keylen, { N: SCRYPT.N, r: SCRYPT.r, p: SCRYPT.p, maxmem: SCRYPT_MAXMEM })
  return ['scrypt', SCRYPT.N, SCRYPT.r, SCRYPT.p, salt.toString('base64'), hash.toString('base64')].join('$')
}

export async function verifyPassword(password, stored) {
  const [scheme, N, r, p, salt, hash] = String(stored).split('$')
  if (scheme !== 'scrypt' || !hash || typeof password !== 'string') return false
  const expected = Buffer.from(hash, 'base64')
  const actual = await scryptAsync(password.normalize('NFKC'), Buffer.from(salt, 'base64'), expected.length, { N: Number(N), r: Number(r), p: Number(p), maxmem: SCRYPT_MAXMEM })
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

// Compared against when the user does not exist, so a wrong user and a wrong password take the same time.
let decoyHash
const decoy = () => (decoyHash ??= hashPassword('decoy-password-not-used'))

export const normalizeUser = (value) => String(value ?? '').trim().toLowerCase()

// ---------- Tokens and cookies ----------

export const newToken = () => randomBytes(32).toString('base64url')
export const hashToken = (token) => createHash('sha256').update(token).digest('hex')

export function parseCookies(header) {
  const cookies = {}
  for (const part of String(header ?? '').split(';')) {
    const index = part.indexOf('=')
    if (index > 0) cookies[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim())
  }
  return cookies
}

const isHttps = (request) => request.headers.get('x-forwarded-proto') === 'https' || Boolean(process.env.VERCEL)

export function sessionCookie(request, token, maxAgeSeconds) {
  const parts = [`${COOKIE_NAME}=${token}`, 'HttpOnly', 'SameSite=Lax', 'Path=/', `Max-Age=${maxAgeSeconds}`]
  if (isHttps(request)) parts.push('Secure')
  return parts.join('; ')
}

/** Requests that change data must come from our own pages (the cookie is also SameSite=Lax). */
export function isSameOrigin(request) {
  const origin = request.headers.get('origin')
  if (origin) {
    try {
      return new URL(origin).host === request.headers.get('host')
    } catch {
      return false
    }
  }
  return request.headers.get('sec-fetch-site') === 'same-origin'
}

export function assertSameOrigin(request) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) return
  if (!isSameOrigin(request)) throw new AuthError('Solicitud no permitida.', 403)
}

// ---------- Database ----------

let indexesReady
function ensureIndexes(db) {
  indexesReady ??= Promise.all([
    db.collection('sessions').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    db.collection('login_attempts').createIndex({ resetAt: 1 }, { expireAfterSeconds: 0 }),
  ]).catch((error) => {
    indexesReady = undefined
    throw error
  })
  return indexesReady
}

async function database() {
  const db = await getDb()
  await ensureIndexes(db)
  return db
}

export async function createUser({ usuario, password }) {
  const id = normalizeUser(usuario)
  if (id.length < 3) throw new AuthError('El usuario debe tener al menos 3 caracteres.', 400)
  const passwordHash = await hashPassword(password)
  const users = (await database()).collection('users')
  try {
    await users.insertOne({ _id: id, passwordHash, rol: 'tutor', createdAt: new Date() })
  } catch (error) {
    if (error.code === 11000) throw new AuthError('Ese usuario ya existe.', 409)
    throw error
  }
  return { usuario: id, rol: 'tutor' }
}

export async function setPassword({ usuario, password }) {
  const passwordHash = await hashPassword(password)
  const db = await database()
  const result = await db.collection('users').updateOne({ _id: normalizeUser(usuario) }, { $set: { passwordHash, passwordChangedAt: new Date() } })
  if (result.matchedCount === 0) throw new AuthError('Ese usuario no existe.', 404)
  await db.collection('sessions').deleteMany({ userId: normalizeUser(usuario) })
}

export const addressOf = (request) => (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'local'

async function recentFailures(db, key) {
  const doc = await db.collection('login_attempts').findOne({ _id: key })
  return doc && doc.resetAt > new Date() ? doc.count : 0
}

async function countFailure(db, key) {
  await db.collection('login_attempts').updateOne(
    { _id: key },
    [{ $set: { count: { $cond: [{ $gt: ['$resetAt', '$$NOW'] }, { $add: ['$count', 1] }, 1] }, resetAt: { $cond: [{ $gt: ['$resetAt', '$$NOW'] }, '$resetAt', { $add: ['$$NOW', LOCK_MS] }] } } }],
    { upsert: true },
  )
}

/** Checks the credentials and opens a session. @returns {{token: string, user: {usuario: string, rol: string}}} */
export async function login(request, { usuario, password }) {
  const id = normalizeUser(usuario)
  const db = await database()
  const userKey = `user:${id}`
  const addressKey = `ip:${addressOf(request)}`

  const [userFails, addressFails] = await Promise.all([recentFailures(db, userKey), recentFailures(db, addressKey)])
  if (userFails >= MAX_FAILED_PER_USER || addressFails >= MAX_FAILED_PER_ADDRESS) {
    throw new AuthError('Demasiados intentos. Espera 15 minutos e intenta de nuevo.', 429, { retryAfter: LOCK_MS / 1000 })
  }

  const user = id ? await db.collection('users').findOne({ _id: id }) : null
  const ok = await verifyPassword(String(password ?? ''), user?.passwordHash ?? (await decoy()))
  if (!user || !ok) {
    await Promise.all([countFailure(db, userKey), countFailure(db, addressKey)])
    throw new AuthError('Usuario o contraseña incorrectos.', 401)
  }

  await db.collection('login_attempts').deleteOne({ _id: userKey })
  const token = newToken()
  const now = new Date()
  await db.collection('sessions').insertOne({
    _id: hashToken(token),
    userId: user._id,
    createdAt: now,
    lastSeen: now,
    expiresAt: new Date(now.getTime() + SESSION_DAYS * DAY_MS),
  })
  return { token, user: { usuario: user._id, rol: user.rol } }
}

/** The user of the session in the request cookie, or null. Renews a session that has been idle for a day. */
export async function currentUser(request) {
  const token = parseCookies(request.headers.get('cookie'))[COOKIE_NAME]
  if (!token) return null
  const db = await database()
  const now = new Date()
  const session = await db.collection('sessions').findOne({ _id: hashToken(token) })
  if (!session || session.expiresAt <= now) return null
  const user = await db.collection('users').findOne({ _id: session.userId })
  if (!user) return null
  if (now - session.lastSeen > RENEW_AFTER_MS) {
    await db.collection('sessions').updateOne({ _id: session._id }, { $set: { lastSeen: now, expiresAt: new Date(now.getTime() + SESSION_DAYS * DAY_MS) } })
  }
  return { usuario: user._id, rol: user.rol }
}

export async function logout(request) {
  const token = parseCookies(request.headers.get('cookie'))[COOKIE_NAME]
  if (token) await (await database()).collection('sessions').deleteOne({ _id: hashToken(token) })
}

/** For private endpoints: the user, or throws a 401 (and 403 when the request is not from our own pages). */
export async function requireUser(request) {
  assertSameOrigin(request)
  const user = await currentUser(request)
  if (!user) throw new AuthError('Inicia sesión para continuar.', 401)
  return user
}

/** Turns an AuthError into the JSON answer; other errors become 503 (no database) without details. */
export function authErrorResponse(error, tag) {
  if (error instanceof AuthError) {
    const headers = error.retryAfter ? { 'Retry-After': String(error.retryAfter) } : undefined
    return Response.json({ error: error.message }, { status: error.status, headers })
  }
  console.error(`${tag}:`, error.message)
  return Response.json({ error: 'No hay conexión con la base de datos.' }, { status: 503 })
}
