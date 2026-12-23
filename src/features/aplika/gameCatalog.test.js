import assert from 'node:assert/strict'
import test from 'node:test'
import { ACADEMY_RESOURCES } from '../../content/aplika/resources.js'
import { GAME_TOPICS, LEVELS, TOPICS, topicOf, topicPlace } from '../../content/aplika/topics.js'
import { ICONS } from '../../ui/aplika-icons.js'
import { CATALOG, catalogByTopic } from './gameCatalog.js'

const count = (groups) => groups.reduce((sum, group) => sum + group.games.length, 0)

test('every game has a topic, and every entry belongs to a game', () => {
  const missing = CATALOG.filter((game) => !topicOf(game.id)).map((game) => game.id)
  assert.deepEqual(missing, [], 'falta su entrada en GAME_TOPICS (src/content/aplika/topics.js)')
  const ids = new Set(CATALOG.map((game) => game.id))
  assert.equal(ids.size, CATALOG.length, 'hay un id repetido entre el Arcade y los otros juegos')
  assert.deepEqual(Object.keys(GAME_TOPICS).filter((id) => !ids.has(id)), [])
})

test('topics have a level, a place in the plan or the CEFR sheet, and games or material', () => {
  assert.equal(new Set(TOPICS.map((topic) => topic.id)).size, TOPICS.length)
  for (const topic of TOPICS) {
    assert.ok(LEVELS.includes(topic.nivel), topic.id)
    assert.ok(Boolean(topic.semana) !== Boolean(topic.hoja), topic.id)
    assert.ok([...CATALOG, ...ACADEMY_RESOURCES].some((item) => item.tema === topic.id), `${topic.id}: vacío`)
  }
  assert.equal(topicPlace(topicOf('puertas-past-verbs')), 'A2 · semana 4 del plan')
})

test('cards have an existing icon and a way of playing', () => {
  for (const game of CATALOG) {
    assert.ok(ICONS[game.icono], `${game.id}: icono`)
    assert.ok(game.mecanica, `${game.id}: mecánica`)
  }
})

test('filters combine and the search ignores accents and case', () => {
  assert.equal(count(catalogByTopic()), CATALOG.length)
  assert.ok(catalogByTopic({ nivel: 'A2' }).every((group) => group.topic.nivel === 'A2'))
  const doors = catalogByTopic({ nivel: 'A2', mecanica: 'Puertas', texto: 'PASADO irregulares' })
  assert.deepEqual(doors.map((group) => group.topic.id), ['past-simple'])
  assert.equal(count(catalogByTopic({ texto: 'linea' })), count(catalogByTopic({ texto: 'Línea' })))
  assert.deepEqual(catalogByTopic({ texto: 'zzz' }), [])
})

test('a game without a topic still shows', () => {
  const groups = catalogByTopic({}, [{ id: 'x', tema: 'sin-tema', foco: 'X', titulo: 'X', mecanica: 'Puertas' }])
  assert.equal(groups.at(-1).topic.id, 'sin-tema')
})

test('a topic of the plan without games shows for its material, but not when filtering by way of playing', () => {
  const ids = (filters) => catalogByTopic(filters).map((group) => group.topic.id)
  assert.ok(ids().includes('places'))
  assert.deepEqual(ids({ texto: 'direcciones' }), ['places'])
  assert.ok(!ids({ mecanica: 'Puertas' }).includes('places'))
  assert.ok(!ids({ mecanica: 'Puertas' }).includes('prices'))
})
