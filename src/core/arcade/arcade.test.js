import assert from 'node:assert/strict'
import test from 'node:test'
import { ARCADE_GAMES } from '../../content/arcade/games.js'
import { ICONS } from '../../ui/aplika-icons.js'
import { validateBank, validateExercise } from './bank.js'
import { advance, answered, canUndo, choose, createGame, current, hint, judge, optionsOf, player, reveal, skip, topMissed, undo } from './engine.js'

const why = { en: 'Because gives the reason.', es: 'Because da la razón.' }
const ex = (id, ronda, extra = {}) => ({ id, ronda, frase: `Sentence ${id}`, frase_es: `Frase ${id}`, opciones: ['so', 'because'], respuesta: 'because', porque: why, etiqueta: 'because', ...extra })
const BANK = [ex('a', 'reconocer'), ex('b', 'reconocer'), ex('c', 'construir', { respuesta: 'so', etiqueta: 'so' }), { id: 'd', ronda: 'producir', frase: 'I quit because so I was tired.', frase_es: 'Renuncié…', respuesta: 'I quit because I was tired.', porque: why, etiqueta: 'because' }]
const noShuffle = () => 0.999

test('class banks need the translation and both whys; adapted banks may lack them', () => {
  assert.throws(() => validateExercise({ ...ex('a', 'reconocer'), frase_es: undefined }), /frase_es/)
  assert.doesNotThrow(() => validateExercise({ ...ex('a', 'reconocer'), frase_es: undefined, porque: { es: 'Da la razón.' } }, { strict: false }))
  assert.throws(() => validateExercise(ex('a', 'repasar')), /ronda/)
  assert.throws(() => validateExercise(ex('a', 'reconocer', { respuesta: 'and' })), /respuesta/)
  assert.throws(() => validateExercise(ex('a', 'reconocer', { opciones: ['a', 'b', 'c', 'd', 'because'] })), /opciones/)
})

test('a bank does not repeat exercises', () => {
  assert.throws(() => validateBank([ex('a', 'reconocer'), ex('b', 'reconocer', { frase: 'sentence  A.' })]), /repite/)
  assert.doesNotThrow(() => validateBank(BANK))
})

test('rounds go in order, each exercise once, and the game ends', () => {
  let game = createGame(BANK, { random: noShuffle })
  assert.equal(game.phase, 'intro')
  const seen = []
  while (game.phase !== 'end') {
    if (game.phase === 'ask') {
      seen.push(current(game).ronda)
      const exercise = current(game)
      game = exercise.opciones ? choose(game, exercise.respuesta) : judge(game, true)
    } else game = advance(game)
  }
  assert.deepEqual(seen, ['reconocer', 'reconocer', 'construir', 'producir'])
  assert.equal(answered(game).length, 4)
})

test('names rotate the turn; skipping keeps it; undo goes back one action', () => {
  let game = advance(createGame(BANK, { players: ['Yireth', 'Juana'], random: noShuffle }))
  assert.equal(player(game), 'Yireth')
  game = choose(game, 'so')
  assert.equal(game.last.ok, false)
  assert.equal(player(game), 'Juana')
  game = undo(game)
  assert.equal(game.phase, 'ask')
  assert.equal(player(game), 'Yireth')
  game = skip(game)
  assert.equal(game.phase, 'ask')
  assert.equal(player(game), 'Yireth')
  assert.equal(answered(game).length, 0)
  assert.ok(canUndo(game))
})

test('hint and reveal; the end lists the three answers missed most', () => {
  let game = advance(createGame([...BANK, ex('e', 'reconocer'), ex('f', 'reconocer')], { random: noShuffle }))
  game = hint(game)
  assert.equal(game.hint, true)
  game = advance(reveal(game))
  assert.equal(game.hint, false)
  game = advance(choose(game, 'so'))
  game = advance(choose(game, optionsOf(game).find((option) => option !== current(game).respuesta)))
  const top = topMissed(game)
  assert.equal(top[0].respuesta, 'because')
  assert.equal(top[0].veces, 3)
})

test('every arcade game has a valid bank, a known mechanic and existing icons', () => {
  for (const game of ARCADE_GAMES) {
    assert.doesNotThrow(() => validateBank(game.banco, { strict: game.estricto, mecanica: game.mecanica }), game.id)
    assert.ok(['puertas', 'mostrador', 'linea', 'arbol', 'cartel', 'clasifica', 'ordena', 'ruleta', 'chat'].includes(game.mecanica), game.id)
    assert.ok(ICONS[game.icono], game.id)
    for (const exercise of game.banco) if (exercise.imagen) assert.ok(ICONS[exercise.imagen], exercise.id)
  }
})

test('signs: every exercise of a sign game points to a sign, and every sign has its questions', () => {
  for (const game of ARCADE_GAMES.filter((item) => item.mecanica === 'cartel')) {
    assert.ok(game.carteles.length > 0, game.id)
    const ids = new Set(game.carteles.map((sign) => sign.id))
    assert.equal(ids.size, game.carteles.length, game.id)
    for (const sign of game.carteles) {
      assert.ok(sign.titulo && sign.texto?.en && sign.texto?.es, sign.id)
      if (sign.imagen) assert.ok(ICONS[sign.imagen], sign.id)
      assert.ok(game.banco.some((exercise) => exercise.cartel === sign.id), `${sign.id} sin preguntas`)
    }
    for (const exercise of game.banco) assert.ok(ids.has(exercise.cartel), exercise.id)
  }
})

test('baskets: THEN and NOW keep their place (keepOrder)', () => {
  const baskets = ARCADE_GAMES.find((game) => game.mecanica === 'clasifica')
  const game = createGame(baskets.banco, { keepOrder: true, random: () => 0 })
  for (const exercise of baskets.banco.filter((item) => item.opciones)) {
    assert.deepEqual(game.layouts[exercise.id], ['THEN', 'NOW'], exercise.id)
  }
})

test('build: pieces make the answer, the sentence built is what counts', () => {
  const piece = (extra = {}) => ({ id: 'o', ronda: 'construir', frase: 'Build the sentence.', frase_es: 'Antes compartía.', opciones: ['I used to', 'share a phone', 'sharing'], respuesta: 'I used to share a phone', sobra: 'sharing', porque: why, etiqueta: 'used to', ...extra })
  assert.doesNotThrow(() => validateExercise(piece(), { mecanica: 'ordena' }))
  assert.throws(() => validateExercise(piece({ sobra: 'sharer' }), { mecanica: 'ordena' }), /sobra/)
  assert.throws(() => validateExercise(piece({ respuesta: 'I used to sharing' }), { mecanica: 'ordena' }), /arman/)
  assert.throws(() => validateExercise(piece()), /respuesta/)
  let game = advance(createGame([piece()], { build: true }))
  assert.equal(choose(game, 'I used to sharing').last.ok, false)
  game = choose(game, 'I used to share a phone')
  assert.equal(game.last.ok, true)
})
