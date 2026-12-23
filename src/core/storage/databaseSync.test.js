import assert from 'node:assert/strict'
import { test } from 'node:test'
import { clearSyncedKeys, getSyncStatus, startDatabaseSync } from './databaseSync.js'
import { createMemoryStorage } from './memoryStorage.js'

/** A browser (storage + patched class) talking to an in-memory copy of the server's rules (server/almacen.js). */
function setup({ server = {}, up = true } = {}) {
  const calls = []
  const store = new Map(Object.entries(server).map(([key, value]) => [key, { value, version: 1 }]))
  let clock = 100
  let reachable = up
  let expired = false
  const storage = createMemoryStorage()
  class FakeStorage {}
  Object.assign(FakeStorage.prototype, { setItem: (k, v) => storage.setItem(k, v), removeItem: (k) => storage.removeItem(k) })
  const target = new FakeStorage()
  Object.defineProperties(target, {
    getItem: { value: (k) => storage.getItem(k) },
    length: { get: () => storage.length },
    key: { value: (i) => storage.key(i) },
  })

  const fetchImpl = async (url, init) => {
    const body = init.body && JSON.parse(init.body)
    calls.push([init.method, url, body])
    if (!reachable) throw new Error('down')
    if (expired) return new Response('{}', { status: 401 })
    if (init.method === 'GET') {
      return Response.json({ items: Object.fromEntries([...store].map(([k, v]) => [k, v.value])), versions: Object.fromEntries([...store].map(([k, v]) => [k, v.version])) })
    }
    if (init.method === 'PUT') {
      const versions = {}
      const conflicts = {}
      for (const [key, value] of Object.entries(body.items)) {
        const current = store.get(key)
        const base = body.bases?.[key]
        if (current && (base === undefined || current.version > base) && current.value !== value) conflicts[key] = { value: current.value, version: current.version }
        else {
          clock += 1
          store.set(key, { value, version: clock })
          versions[key] = clock
        }
      }
      return Response.json({ ok: true, versions, conflicts })
    }
    const key = new URL(url, 'http://x').searchParams.get('key')
    store.delete(key)
    return Response.json({ ok: true })
  }
  return {
    storage, target, calls, store,
    setUp: (value) => { reachable = value },
    expire: () => { expired = true },
    run: () => startDatabaseSync(target, { fetchImpl, StorageClass: FakeStorage, setTimer: () => {}, listenOnline: () => {} }),
  }
}
const settle = () => new Promise((resolve) => setTimeout(resolve, 0))

test('does nothing when the database is unreachable', async () => {
  const { run } = setup({ up: false })
  assert.equal(await run(), false)
})

test('server wins, local-only keys are uploaded, device and bookkeeping keys are ignored', async () => {
  const { storage, target, calls, run } = setup({ server: { 'apropia.progress': 'remote' } })
  storage.setItem('apropia.progress', 'local')
  storage.setItem('apropia.cards', 'mine')
  storage.setItem('apropia.modoFeria', '1')

  assert.equal(await run(), true)
  assert.equal(storage.getItem('apropia.progress'), 'remote')
  assert.deepEqual(calls.filter((c) => c[0] === 'PUT').map((c) => Object.keys(c[2].items)), [['apropia.cards']])

  target.setItem('apropia.sessions', 'x')
  target.setItem('apropia.organizador', '1')
  await settle()
  assert.ok(calls.some((c) => c[0] === 'PUT' && c[2].items['apropia.sessions'] === 'x'))
  assert.ok(!calls.some((c) => c[2]?.items?.['apropia.organizador'] || c[2]?.items?.['apropia.__sync']))
})

test('a stale page cannot overwrite newer data: the server value is adopted and the local one kept aside', async () => {
  const { storage, target, store, run } = setup({ server: { 'apropia.classes': 'una clase' } })
  await run() // this page saw version 1
  store.set('apropia.classes', { value: 'veintitres clases', version: 50 }) // another tab changed it

  target.setItem('apropia.classes', 'una clase editada con datos viejos')
  await settle()

  assert.equal(storage.getItem('apropia.classes'), 'veintitres clases')
  assert.equal(storage.getItem('apropia.__copia.apropia.classes'), 'una clase editada con datos viejos')
  assert.equal(store.get('apropia.classes').value, 'veintitres clases')
  assert.equal(getSyncStatus().state, 'conflict')
})

test('a change that could not be sent is remembered, shown, and delivered on the next start', async () => {
  const first = setup({ server: { 'apropia.classes': 'v1' } })
  await first.run()
  first.setUp(false)
  first.target.setItem('apropia.classes', 'v2 hecha sin conexión')
  await settle()
  assert.equal(getSyncStatus().state, 'pending')
  assert.equal(getSyncStatus().pending, 1)

  // Reload: same browser storage, server back, still holding v1.
  const second = setup({ server: { 'apropia.classes': 'v1' } })
  for (const k of ['apropia.classes', 'apropia.__sync']) second.storage.setItem(k, first.storage.getItem(k))
  assert.equal(await second.run(), true)
  assert.equal(second.storage.getItem('apropia.classes'), 'v2 hecha sin conexión')
  assert.equal(second.store.get('apropia.classes').value, 'v2 hecha sin conexión')
  assert.equal(getSyncStatus().state, 'ok')
})

test('an ended session is reported, and the change stays pending', async () => {
  const { target, run, expire } = setup({ server: {} })
  await run()
  expire()
  target.setItem('apropia.cards', 'x')
  await settle()
  assert.equal(getSyncStatus().state, 'expired')
  assert.equal(getSyncStatus().pending, 1)
})

test('signing out clears this browser only: no request reaches the database, unless changes are waiting', async () => {
  const { storage, target, calls, run } = setup({ server: { 'apropia.progress': 'remote' } })
  storage.setItem('apropia.modoFeria', '1')
  await run()
  calls.length = 0

  assert.equal(clearSyncedKeys(target), true)
  assert.equal(storage.getItem('apropia.progress'), null)
  assert.equal(storage.getItem('apropia.modoFeria'), '1')
  assert.deepEqual(calls, [])

  const waiting = setup({ server: { 'apropia.progress': 'remote' } })
  await waiting.run()
  waiting.setUp(false)
  waiting.target.setItem('apropia.progress', 'cambio sin enviar')
  await settle()
  assert.equal(clearSyncedKeys(waiting.target), false)
  assert.equal(waiting.storage.getItem('apropia.progress'), 'cambio sin enviar')
})
