import { getDb } from './db.js'

/**
 * Per-user key/value store (`store` collection): one document per user and key,
 * `{ _id: "<user>\0<key>", userId, key, value, updatedAt }`.
 *
 * Every write can carry the version (`updatedAt` in ms) the client last saw for that key. If the stored one is
 * newer, nothing is written and the current value comes back as a conflict, so an old page can never overwrite
 * newer data (that is how the class log was lost).
 */

export class StoreRequestError extends Error {}

const KEY_PATTERN = /^apropia\.[\w.-]{0,100}$/
const MAX_VALUE_LENGTH = 5_000_000

const docId = (userId, key) => `${userId}\u0000${key}`

function assertKey(key) {
  if (!KEY_PATTERN.test(key ?? '')) throw new StoreRequestError('Clave no válida.')
}

function assertItem(key, value) {
  assertKey(key)
  if (typeof value !== 'string' || value.length > MAX_VALUE_LENGTH) {
    throw new StoreRequestError('Valor no válido.')
  }
}

function assertBase(base) {
  if (base !== undefined && base !== null && !Number.isFinite(base)) throw new StoreRequestError('Versión no válida.')
}

let indexReady
const collection = async () => {
  const col = (await getDb()).collection('store')
  indexReady ??= col.createIndex({ userId: 1 }).catch((error) => {
    indexReady = undefined
    throw error
  })
  await indexReady
  return col
}

/** @returns {Promise<{items: Record<string, string>, versions: Record<string, number>}>} */
export async function readAll(userId) {
  const docs = await (await collection()).find({ userId }).toArray()
  return {
    items: Object.fromEntries(docs.map((doc) => [doc.key, doc.value])),
    versions: Object.fromEntries(docs.map((doc) => [doc.key, doc.updatedAt.getTime()])),
  }
}

/**
 * Writes one key. `base` is the version the client has: without it the key must not exist yet.
 * @returns {Promise<{version: number} | {conflict: {value: string, version: number}}>}
 */
export async function writeOne(col, userId, key, value, base) {
  const _id = docId(userId, key)
  const updatedAt = new Date()
  const fresh = { userId, key, value, updatedAt }
  if (base !== undefined && base !== null) {
    const updated = await col.updateOne({ _id, updatedAt: { $lte: new Date(base) } }, { $set: { value, updatedAt } })
    if (updated.matchedCount) return { version: updatedAt.getTime() }
  }
  const created = await col.updateOne({ _id }, { $setOnInsert: fresh }, { upsert: true })
  if (created.upsertedCount) return { version: updatedAt.getTime() }
  const current = await col.findOne({ _id })
  // Same content already stored: nothing to fight over.
  if (current.value === value) return { version: current.updatedAt.getTime() }
  return { conflict: { value: current.value, version: current.updatedAt.getTime() } }
}

/** @returns {Promise<{versions: Record<string, number>, conflicts: Record<string, {value: string, version: number}>}>} */
export async function writeItems(userId, items, bases = {}) {
  if (typeof items !== 'object' || items === null || Array.isArray(items)) {
    throw new StoreRequestError('items debe ser un objeto.')
  }
  const entries = Object.entries(items)
  entries.forEach(([key, value]) => {
    assertItem(key, value)
    assertBase(bases?.[key])
  })
  const result = { versions: {}, conflicts: {} }
  if (entries.length === 0) return result

  const col = await collection()
  for (const [key, value] of entries) {
    const outcome = await writeOne(col, userId, key, value, bases?.[key])
    if (outcome.conflict) result.conflicts[key] = outcome.conflict
    else result.versions[key] = outcome.version
  }
  return result
}

/** Deletes a key unless it changed since `base`. @returns {Promise<{conflict?: {value: string, version: number}}>} */
export async function deleteItem(userId, key, base) {
  assertKey(key)
  assertBase(base)
  const col = await collection()
  const _id = docId(userId, key)
  const filter = base === undefined || base === null ? { _id } : { _id, updatedAt: { $lte: new Date(base) } }
  const deleted = await col.deleteOne(filter)
  if (deleted.deletedCount) return {}
  const current = await col.findOne({ _id })
  return current ? { conflict: { value: current.value, version: current.updatedAt.getTime() } } : {}
}

/**
 * One-time move of the documents saved before accounts existed (`_id` = the key, no owner) to `userId`.
 * Safe to repeat. @returns {Promise<number>} how many were moved
 */
export async function adoptLegacy(userId) {
  const col = await collection()
  const legacy = await col.find({ userId: { $exists: false } }).toArray()
  for (const doc of legacy) {
    await col.updateOne(
      { _id: docId(userId, doc._id) },
      { $setOnInsert: { userId, key: doc._id, value: doc.value, updatedAt: doc.updatedAt ?? new Date() } },
      { upsert: true },
    )
    await col.deleteOne({ _id: doc._id })
  }
  return legacy.length
}
