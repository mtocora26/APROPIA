import assert from 'node:assert/strict'
import test from 'node:test'
import { ENGLISH_ROUTE } from '../../content/languages/en/route.js'
import { FRENCH_ROUTE } from '../../content/languages/fr/route.js'
import { validateBank } from '../arcade/bank.js'
import { playerFor } from '../resources/resource.js'
import { checkWriting, countWords } from './writing.js'
import { completeActivity, currentTopic, entryOf, readRoutes, saveEntry, topicProgress, writeNote } from './progress.js'
import { aiPrompt, isReady, isScored, talkLang, validateTopic, writingPrompt } from './topic.js'

const [past] = ENGLISH_ROUTE
const empty = entryOf({}, 'yo', 'en')

test('la ruta de inglés es válida, en orden de B1 a C1 y sin ids repetidos', () => {
  ENGLISH_ROUTE.forEach(validateTopic)
  const ids = ENGLISH_ROUTE.flatMap((topic) => [topic.id, ...topic.activities.map((activity) => activity.id)])
  assert.equal(new Set(ids).size, ids.length)
  assert.deepEqual(ENGLISH_ROUTE.map((topic) => topic.n), ENGLISH_ROUTE.map((_, index) => index + 1))
  assert.deepEqual([...new Set(ENGLISH_ROUTE.map((topic) => topic.level))], ['B1', 'B2', 'C1'])
  assert.ok(ENGLISH_ROUTE.every(isReady))
})

test('los juegos y las preguntas de cada tema son correctos', () => {
  for (const { game, items = [], kind } of ENGLISH_ROUTE.flatMap((topic) => topic.activities)) {
    if (game) validateBank(game.banco, { strict: true, mecanica: game.mecanica })
    // Los de escribir no tienen opciones: tienen su propia prueba.
    if (kind === 'escribir') continue
    for (const item of items) {
      assert.equal(new Set(item.options).size, item.options.length, item.id)
      assert.ok(item.why, item.id)
      if (kind === 'practica') assert.ok(item.prompt.includes('___') && item.options.includes(item.answer), item.id)
    }
  }
})

test('dos temas seguidos no repiten juego', () => {
  const used = ENGLISH_ROUTE.filter(isReady).map((topic) => topic.activities.filter((activity) => activity.game).map((activity) => activity.game.mecanica))
  used.slice(1).forEach((games, index) => assert.deepEqual(games.filter((game) => used[index].includes(game)), [], `tema ${index + 2}`))
})

test('la instrucción para la IA lleva el temario y los errores anotados', () => {
  const prompt = aiPrompt(past, ['the customer were', ' '])
  for (const point of past.talk.points) assert.ok(prompt.includes(point))
  assert.ok(prompt.includes(past.sound.en) && prompt.includes('the customer were'))
  assert.ok(!aiPrompt(past).includes('Last time'))
})

test('un tema se completa con todas sus actividades y se domina otro día', () => {
  const all = (entry, day, result) => past.activities.reduce((acc, activity) => completeActivity(acc, activity.id, day, result), entry)
  assert.equal(topicProgress(past, empty).next.id, past.activities[0].id)
  const first = all(empty, '2026-12-26', { right: 9, total: 10 })
  assert.deepEqual([topicProgress(past, first).complete, topicProgress(past, first).mastered], [true, false])
  assert.equal(topicProgress(past, all(first, '2026-12-26', { right: 10, total: 10 })).mastered, false)
  assert.equal(topicProgress(past, all(first, '2026-12-27', { right: 5, total: 10 })).mastered, false)
  assert.equal(topicProgress(past, all(first, '2026-12-27', { right: 8, total: 10 })).mastered, true)
})

test('un tema en construcción no cuenta como completo ni como el siguiente', () => {
  const draft = { id: 'en-99', activities: [{ id: 'en-99-ia', kind: 'ia' }] }
  const entry = completeActivity(empty, draft.activities[0].id, '2026-12-26')
  assert.equal(topicProgress(draft, entry).complete, false)
  assert.equal(currentTopic([draft, past], entry).id, past.id)
})

test('lo escrito se compara sin mirar mayúsculas ni signos, y avisa cuando solo faltan acentos', () => {
  const answers = ['Vous êtes étudiant ?', 'Êtes-vous étudiant ?']
  assert.equal(checkWriting('vous êtes étudiant', answers), 'ok')
  assert.equal(checkWriting('ETES VOUS etudiant', answers), 'acentos')
  assert.equal(checkWriting('Vous es étudiant', answers), 'no')
  assert.equal(checkWriting("Je m'appelle Zoe", ['Je m’appelle Zoe.']), 'ok')
  assert.equal(countWords('Bonjour ! Je  suis là.'), 4)
})

test('cada ejercicio de escritura acepta su propia respuesta y la redacción arma el pedido de corrección', () => {
  for (const topic of FRENCH_ROUTE) {
    const writing = topic.activities.filter((activity) => activity.kind === 'escribir')
    assert.ok(writing.some((activity) => activity.mode === 'texto'), topic.id)
    for (const activity of writing) {
      for (const item of activity.items ?? []) for (const answer of item.answers) assert.equal(checkWriting(answer, item.answers), 'ok', item.id)
      if (activity.mode !== 'texto') continue
      const prompt = writingPrompt(topic, activity, ' Bonjour. ')
      assert.ok(prompt.includes('francés') && prompt.endsWith('Bonjour.') && !/undefined|English/.test(prompt), topic.id)
      assert.equal(isScored(activity), false)
    }
  }
})

test('se guarda por perfil y por idioma', () => {
  const data = new Map()
  const storage = { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }
  saveEntry('yo', 'en', (entry) => completeActivity(entry, 'a', '2026-12-26'), storage)
  saveEntry('yo', 'fr', (entry) => writeNote(entry, 'b', 'hola'), storage)
  const students = readRoutes(storage)
  assert.equal(entryOf(students, 'yo', 'en').activities.a.done, '2026-12-26')
  assert.equal(entryOf(students, 'yo', 'fr').notes.b, 'hola')
  assert.deepEqual(entryOf(students, 'otro', 'en'), { activities: {}, notes: {} })
})

test('la ruta de francés es válida, va del tema 0 al 16 y tiene completos los tres primeros', () => {
  FRENCH_ROUTE.forEach(validateTopic)
  const ids = FRENCH_ROUTE.flatMap((topic) => [topic.id, ...topic.activities.map((activity) => activity.id)])
  assert.equal(new Set(ids).size, ids.length)
  assert.deepEqual(FRENCH_ROUTE.map((topic) => topic.n), Array.from({ length: 17 }, (_, index) => index))
  assert.deepEqual(FRENCH_ROUTE.filter(isReady).map((topic) => topic.n).slice(0, 3), [0, 1, 2])
})

test('los juegos y las preguntas de francés son correctos y se explican en español', () => {
  for (const { game, items = [], kind } of FRENCH_ROUTE.flatMap((topic) => topic.activities)) {
    if (game) {
      validateBank(game.banco, { strict: false, mecanica: game.mecanica })
      assert.equal(game.idioma, 'fr')
      for (const exercise of game.banco) assert.ok(exercise.frase_es && exercise.porque.es, exercise.id)
    }
    // Los de escribir no tienen opciones: tienen su propia prueba.
    if (kind === 'escribir') continue
    for (const item of items) {
      assert.equal(new Set(item.options).size, item.options.length, item.id)
      assert.ok(item.why, item.id)
      if (kind === 'practica') assert.ok(item.es && item.prompt.includes('___') && item.options.includes(item.answer), item.id)
    }
  }
})

test('en francés cada juego de un tema usa otra mecánica, los videos se ven aquí y los carteles tienen preguntas', () => {
  for (const { id, activities } of FRENCH_ROUTE) {
    const games = activities.flatMap(({ game }) => game ?? [])
    assert.equal(new Set(games.map((game) => game.mecanica)).size, games.length, id)
    for (const { carteles, banco } of games.filter((game) => game.mecanica === 'cartel')) {
      assert.deepEqual(new Set(banco.map((exercise) => exercise.cartel)), new Set(carteles.map((sign) => sign.id)))
    }
    for (const { kind, url, links = [] } of activities) {
      if (kind === 'recurso') assert.ok(playerFor(url), url)
      for (const link of links) assert.ok(link.name && link.url.startsWith('https://'), id)
    }
  }
})

test('la charla de francés se pide en español y no menciona el inglés', () => {
  for (const topic of FRENCH_ROUTE) {
    const prompt = aiPrompt(topic, ['suis étudiant'])
    assert.equal(talkLang(topic), 'es')
    assert.ok(prompt.includes('francés') && prompt.includes(topic.sound.es) && prompt.includes('suis étudiant'), topic.id)
    assert.ok(!/English|Spanish|undefined/.test(prompt), topic.id)
  }
})
