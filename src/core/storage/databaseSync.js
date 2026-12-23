const API_URL = '/api/almacen'
const PREFIX = 'apropia.'
// Per-device state: fair mode, organizer device, and this module's own bookkeeping (`apropia.__…`).
const LOCAL_ONLY = new Set(['apropia.modoFeria', 'apropia.organizador'])
const LOCAL_PREFIX = 'apropia.__'
const META_KEY = 'apropia.__sync'
const COPY_PREFIX = 'apropia.__copia.'
const TIMEOUT_MS = 2500
const RETRY_MS = 30_000

export function isSyncedKey(key) {
  return typeof key === 'string' && key.startsWith(PREFIX) && !key.startsWith(LOCAL_PREFIX) && !LOCAL_ONLY.has(key)
}

function syncedKeys(storage) {
  return Array.from({ length: storage.length }, (_, i) => storage.key(i)).filter(isSyncedKey)
}

// ---------- Status (so the page can say when something is not being saved) ----------

let connected = false
let status = { state: 'off', pending: 0, conflicts: [] }
const listeners = new Set()

/** `state`: off (not connected) | ok | pending (changes waiting to be sent) | expired (session ended) | conflict. */
export const getSyncStatus = () => status

export function subscribeSyncStatus(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function setStatus(next) {
  status = { ...status, ...next }
  listeners.forEach((listener) => listener(status))
}

/** Whether the last `startDatabaseSync` reached MongoDB (false until it runs, and offline). */
export function isDatabaseConnected() {
  return connected
}

// The unpatched removeItem: the patched one also deletes the key from the database.
let plainRemoveItem = null

function readMeta(storage) {
  try {
    const meta = JSON.parse(storage.getItem(META_KEY) ?? '{}')
    return { versions: meta.versions ?? {}, pending: Array.isArray(meta.pending) ? meta.pending : [] }
  } catch {
    return { versions: {}, pending: [] }
  }
}

/** Removes this browser's copy of the synced keys (on sign out). Never touches the database. Keeps everything if changes are still waiting to be sent. */
export function clearSyncedKeys(storage = globalThis.localStorage) {
  if (readMeta(storage).pending.length > 0) return false
  const remove = plainRemoveItem ?? storage.removeItem
  for (const key of syncedKeys(storage)) remove.call(storage, key)
  remove.call(storage, META_KEY)
  return true
}

/**
 * Mirrors the app's `apropia.*` localStorage keys into MongoDB (`/api/almacen`, needs a session).
 * localStorage stays the working copy, so every repository keeps its synchronous contract.
 *
 * - Every key has a version (the server's `updatedAt`). A write carries the version this browser last saw; if the
 *   server has a newer one (another tab or device changed it) nothing is overwritten: the server's value is adopted
 *   and this browser's copy is kept in `apropia.__copia.<key>`.
 * - A change that could not be sent (offline, session ended) is remembered as pending, retried, and survives a
 *   reload: on the next start it wins over the server's older value instead of being lost.
 *
 * @returns {Promise<boolean>} whether the database was reachable
 */
export async function startDatabaseSync(
  storage = globalThis.localStorage,
  { fetchImpl = globalThis.fetch, StorageClass = globalThis.Storage, setTimer = setInterval, listenOnline = (fn) => globalThis.addEventListener?.('online', fn) } = {},
) {
  setStatus({ state: 'off', pending: 0, conflicts: [] })
  const { setItem, removeItem } = StorageClass.prototype
  const raw = {
    set: (key, value) => setItem.call(storage, key, value),
    remove: (key) => removeItem.call(storage, key),
  }

  const send = async (method, url, body) => {
    const response = await fetchImpl(url, {
      method,
      signal: AbortSignal.timeout(TIMEOUT_MS),
      ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
    })
    if (response.status === 401) {
      setStatus({ state: 'expired' })
      throw new Error('session')
    }
    if (!response.ok) throw new Error(`http ${response.status}`)
    return response.json()
  }

  let remote
  try {
    remote = await send('GET', API_URL)
  } catch {
    return false
  }

  const meta = readMeta(storage)
  const saveMeta = () => {
    raw.set(META_KEY, JSON.stringify(meta))
    setStatus({ pending: meta.pending.length })
  }
  const markPending = (key) => {
    if (!meta.pending.includes(key)) meta.pending.push(key)
    saveMeta()
  }
  const clearPending = (key) => {
    meta.pending = meta.pending.filter((item) => item !== key)
  }

  /** The server has a newer value than this browser knew: adopt it, keep the local one aside. */
  function adopt(key, conflict) {
    const local = storage.getItem(key)
    if (local !== null && local !== conflict.value) raw.set(`${COPY_PREFIX}${key}`, local)
    raw.set(key, conflict.value)
    meta.versions[key] = conflict.version
    clearPending(key)
    setStatus({ state: 'conflict', conflicts: [...new Set([...status.conflicts, key])] })
  }

  // Sends the current local state of a key. Pushes of the same key run one after another.
  const queues = new Map()
  function push(key) {
    const run = () => pushNow(key).catch(() => markPending(key))
    const next = (queues.get(key) ?? Promise.resolve()).then(run)
    queues.set(key, next)
    return next
  }
  async function pushNow(key) {
    const value = storage.getItem(key)
    const base = meta.versions[key]
    if (value === null) {
      const query = `key=${encodeURIComponent(key)}${base === undefined ? '' : `&base=${base}`}`
      const answer = await send('DELETE', `${API_URL}?${query}`)
      if (answer.conflict) adopt(key, answer.conflict)
      else {
        delete meta.versions[key]
        clearPending(key)
      }
    } else {
      const answer = await send('PUT', API_URL, { items: { [key]: value }, bases: base === undefined ? {} : { [key]: base } })
      if (answer.conflicts?.[key]) adopt(key, answer.conflicts[key])
      else {
        meta.versions[key] = answer.versions[key]
        clearPending(key)
      }
    }
    saveMeta()
    if (meta.pending.length === 0 && status.state === 'pending') setStatus({ state: 'ok' })
  }

  // Start: the server wins, except for keys with changes that were never delivered (those win and are sent).
  const toSend = []
  for (const key of syncedKeys(storage)) {
    if (!Object.hasOwn(remote.items, key)) {
      toSend.push(key)
      if (!meta.pending.includes(key)) meta.pending.push(key)
    }
  }
  for (const [key, value] of Object.entries(remote.items)) {
    if (!isSyncedKey(key)) continue
    const version = remote.versions?.[key]
    const local = storage.getItem(key)
    if (meta.pending.includes(key) && local === null) {
      toSend.push(key) // deleted here and never delivered
    } else if (meta.pending.includes(key) && local !== value) {
      // Edited here and never delivered. If the server changed it too, the server's value wins and ours is kept aside.
      if (version !== undefined && meta.versions[key] !== undefined && version > meta.versions[key]) adopt(key, { value, version })
      else {
        meta.versions[key] = version
        toSend.push(key)
      }
    } else {
      if (local !== value) raw.set(key, value)
      meta.versions[key] = version
      clearPending(key)
    }
  }
  saveMeta()
  setStatus({ state: meta.pending.length > 0 ? 'pending' : status.state === 'conflict' ? 'conflict' : 'ok' })
  await Promise.all(toSend.map((key) => push(key)))
  if (meta.pending.length === 0 && status.state === 'pending') setStatus({ state: 'ok' })

  StorageClass.prototype.setItem = function (key, value) {
    setItem.call(this, key, value)
    if (this === storage && isSyncedKey(key)) {
      markPending(key)
      setStatus({ state: status.state === 'ok' ? 'pending' : status.state })
      push(key)
    }
  }
  StorageClass.prototype.removeItem = function (key) {
    removeItem.call(this, key)
    if (this === storage && isSyncedKey(key)) {
      markPending(key)
      setStatus({ state: status.state === 'ok' ? 'pending' : status.state })
      push(key)
    }
  }
  plainRemoveItem = removeItem

  const retry = () => {
    if (status.state === 'expired') return
    for (const key of [...meta.pending]) push(key)
  }
  setTimer(() => meta.pending.length > 0 && retry(), RETRY_MS)
  listenOnline(retry)

  connected = true
  return true
}
