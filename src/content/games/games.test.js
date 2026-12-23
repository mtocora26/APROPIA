import assert from 'node:assert/strict'
import test from 'node:test'
import { mechanicOf, validateBank } from '../../core/games/question.js'
import { BLOQUES, PRACTICE_GAMES } from './catalog.js'
import { FREQUENCY_SCALE } from './banks/frequency.js'
import { ICONS } from '../../ui/aplika-icons.js'

test('every game has a valid bank for its mechanic and a bloque of the syllabus', () => {
  const ids = new Set()
  for (const game of PRACTICE_GAMES) {
    assert.ok(!ids.has(game.id), `id repetido ${game.id}`)
    ids.add(game.id)
    assert.ok(BLOQUES.includes(game.bloque), `${game.id}: bloque desconocido`)
    assert.doesNotThrow(() => validateBank(game.banco, game.mecanica), game.id)
    assert.ok(game.banco.every((question) => question.juego === game.id), `${game.id}: juego distinto en el banco`)
  }
})

test('every etiqueta used in a bank has a readable name', () => {
  for (const game of PRACTICE_GAMES) {
    for (const question of game.banco) {
      for (const tag of [question.etiqueta, ...(question.tambien ?? [])]) {
        assert.ok(game.etiquetas[tag], `${game.id}: falta nombre para ${tag}`)
      }
    }
  }
})

test('question ids are unique across all games', () => {
  const all = PRACTICE_GAMES.flatMap((game) => game.banco.map((question) => question.id))
  assert.equal(new Set(all).size, all.length)
})

test('sizes match the proposal', () => {
  const size = (id) => PRACTICE_GAMES.find((game) => game.id === id).banco.length
  assert.deepEqual([size('conjugador'), size('arma-frase'), size('auxiliar'), size('frecuencia'), size('comida'), size('restaurante')], [12, 8, 16, 8, 8, 3])
  assert.equal(FREQUENCY_SCALE[0].word, 'always')
})

test('games with levels have both levels, enough questions and a level on every question', () => {
  const leveled = PRACTICE_GAMES.filter((game) => game.niveles)
  assert.deepEqual(leveled.map((game) => game.id), ['envases', 'precios', 'some-any', 'ordena-peticion', 'tendero'])
  for (const game of leveled) {
    for (const nivel of [1, 2]) {
      const count = game.banco.filter((question) => question.nivel === nivel).length
      assert.ok(count >= 6, `${game.id}: nivel ${nivel} tiene ${count} preguntas`)
    }
    assert.ok(game.banco.every((question) => question.nivel === 1 || question.nivel === 2), `${game.id}: pregunta sin nivel`)
  }
})

test('level 2 of the shopkeeper game has no support phrases and level 1 does', () => {
  const tendero = PRACTICE_GAMES.find((game) => game.id === 'tendero').banco
  assert.ok(tendero.filter((q) => q.nivel === 1).every((q) => q.apoyo))
  assert.ok(tendero.filter((q) => q.nivel === 2).every((q) => !q.apoyo))
})

test('every icon a game points to exists in the Aplika library', () => {
  for (const game of PRACTICE_GAMES) {
    assert.ok(ICONS[game.icono], game.id + ': falta icono')
    for (const question of game.banco) {
      for (const key of ['imagen', 'revela']) {
        if (question[key]) assert.ok(ICONS[question[key]], question.id + ': el icono ' + question[key] + ' no existe')
      }
    }
  }
})

test('Big decisions class: 20 exercises per game, all types, nivel 1 and 2, bilingual feedback, no repeats and summary apart', () => {
  const games = ['join-the-ideas', 'so-or-such'].map((id) => PRACTICE_GAMES.find((game) => game.id === id))
  for (const game of games) {
    assert.equal(game.banco.length, 20, game.id)
    assert.equal(game.mecanica, 'mixta')
    assert.ok(game.bilingue && game.terminar && game.sinRepetir && game.resumenAparte, game.id)
    assert.deepEqual([...new Set(game.banco.map((question) => question.nivel))].sort(), [1, 2])
    for (const question of game.banco) {
      const why = question.detalle ? Object.values(question.detalle).every((item) => item.por_que.en && item.por_que.es) : question.explicacion?.en && question.explicacion?.es
      assert.ok(why, question.id + ': falta el porqué en inglés y español')
      assert.ok(question.imagen && question.revela, question.id + ': falta el dibujo')
    }
  }
  const kinds = new Set(games.flatMap((game) => game.banco.map((question) => mechanicOf(game.mecanica, question))))
  assert.deepEqual([...kinds].sort(), ['eleccion', 'fichas', 'mejor', 'pares'])
  // Only «una» items with 2 options at level 1 and 4 at level 2.
  const level = (game, nivel) => game.banco.filter((question) => question.tipo === 'una' && question.nivel === nivel).map((question) => question.opciones.length)
  assert.ok(games.every((game) => level(game, 1).every((count) => count === 2) && level(game, 2).every((count) => count === 4)))
})

for (const [clase, ids] of [['Requests and offers', ['say-it-politely', 'customer-or-assistant']], ['Future plans', ['going-to-or-ing', 'ask-about-plans']], ['Hello', ['meet-and-greet', 'who-what-where']]]) test(`${clase} class: two games of 20 from the note, every type, bilingual why and drawings`, () => {
  const games = ids.map((id) => PRACTICE_GAMES.find((game) => game.id === id))
  for (const game of games) {
    assert.equal(game.banco.length, 20, game.id)
    assert.ok(game.bilingue && game.terminar && game.sinRepetir && game.resumenAparte, game.id)
    for (const question of game.banco) {
      const why = question.detalle ? Object.values(question.detalle).every((item) => item.por_que.en && item.por_que.es) : question.explicacion?.en && question.explicacion?.es
      assert.ok(why, question.id + ': falta el porqué en inglés y español')
      assert.ok(question.imagen && question.revela, question.id + ': falta el dibujo')
    }
  }
  const kinds = new Set(games.flatMap((game) => game.banco.map((question) => mechanicOf(game.mecanica, question))))
  assert.deepEqual([...kinds].sort(), ['eleccion', 'fichas', 'mejor', 'pares'])
})

test('Nini class: 6 games with the sizes of the note, bilingual feedback on every question', () => {
  const nini = PRACTICE_GAMES.filter((game) => game.bloque === 'Modals, friendship and school')
  assert.deepEqual(nini.map((game) => game.banco.length), [12, 20, 14, 18, 16, 8])
  for (const game of nini) {
    assert.ok(game.bilingue, game.id)
    for (const question of game.banco) {
      const why = question.detalle ? Object.values(question.detalle).every((item) => item.por_que.en && item.por_que.es) : question.explicacion?.en && question.explicacion?.es
      assert.ok(why, `${question.id}: falta el porqué en inglés y español`)
    }
  }
})
