import assert from 'node:assert/strict'
import test from 'node:test'
import { ACADEMY_RESOURCES, EXTERNAL_RESOURCES } from '../../content/aplika/resources.js'
import { TOPICS } from '../../content/aplika/topics.js'
import { createMemoryStorage } from '../storage/memoryStorage.js'
import { ResourceRepository, ResourceStorageError, RESOURCES_KEY } from './ResourceRepository.js'
import { createResource, guessType, playerFor, validateResource } from './resource.js'

const VIDEO = 'dQw4w9WgXcQ'
const make = (extra = {}) => createResource({ id: 'a', tema: 'food', titulo: ' Menu  real ', url: `https://youtu.be/${VIDEO}`, createdAt: '2026-12-22T00:00:00.000Z', ...extra })

test('YouTube links of every shape play inside the page, from the second they carry', () => {
  const src = `https://www.youtube-nocookie.com/embed/${VIDEO}?rel=0`
  for (const url of [`https://www.youtube.com/watch?v=${VIDEO}`, `https://youtu.be/${VIDEO}?si=x`, `https://m.youtube.com/shorts/${VIDEO}`]) {
    assert.deepEqual(playerFor(url), { kind: 'marco', src })
  }
  assert.equal(playerFor(`https://youtu.be/${VIDEO}?t=1m30s`).src, `${src}&start=90`)
  assert.equal(playerFor(`https://youtube.com.evil.test/watch?v=${VIDEO}`), null)
})

test('Drive files and direct media files play inside; other pages open apart', () => {
  assert.equal(playerFor('https://drive.google.com/file/d/abc_1-2/view?usp=sharing').src, 'https://drive.google.com/file/d/abc_1-2/preview')
  assert.equal(playerFor('https://site.test/a.mp3').kind, 'audio')
  assert.equal(playerFor('https://site.test/a.PNG?x=1').kind, 'imagen')
  assert.equal(playerFor('http://site.test/a.png'), null)
  assert.equal(playerFor('https://agendaweb.org/x.htm'), null)
  assert.equal(playerFor('javascript:alert(1)'), null)
})

test('a resource needs a real link and a name; the type is guessed', () => {
  assert.deepEqual([make().titulo, make().tipo], ['Menu real', 'video'])
  assert.equal(guessType('https://site.test/hoja.pdf'), 'pdf')
  assert.equal(make({ tipo: 'audio' }).tipo, 'audio')
  assert.throws(() => make({ url: 'youtube' }), /enlace completo/)
  assert.throws(() => make({ url: 'javascript:alert(1)' }), /enlace completo/)
  assert.throws(() => make({ titulo: ' ' }), /nombre/)
})

test('the repository adds, refuses repeated links in a topic, removes and reports broken data', () => {
  const storage = createMemoryStorage()
  const repository = new ResourceRepository({ storage })
  repository.add(make())
  assert.throws(() => repository.add(make({ id: 'b' })), /ya está/)
  repository.add(make({ id: 'c', tema: 'prices' }))
  assert.deepEqual(repository.remove('a').resources.map((item) => item.id), ['c'])
  storage.setItem(RESOURCES_KEY, '{"version":9}')
  assert.throws(() => repository.read(), ResourceStorageError)
})

test('the built-in material is valid, unique and under an existing topic', () => {
  const all = [...ACADEMY_RESOURCES, ...EXTERNAL_RESOURCES]
  assert.equal(new Set(all.map((item) => item.id)).size, all.length)
  assert.equal(new Set(all.map((item) => item.url)).size, all.length)
  for (const item of all) {
    assert.doesNotThrow(() => validateResource({ ...item, createdAt: 'x' }), item.id)
    assert.ok(TOPICS.some((topic) => topic.id === item.tema), `${item.id}: tema`)
  }
})
