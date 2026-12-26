import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUNDS } from '../../core/arcade/bank.js'
import { advance, canUndo, choose, createGame, current, currentRound, hint, judge, optionsOf, player, reveal, roundProgress, skip, topMissed, undo } from '../../core/arcade/engine.js'
import { speechLang } from '../../core/speech/speech.js'
import { parseNames } from '../../core/games/players.js'
import Bi from '../games/practice/Bi.jsx'
import Baskets from './mechanics/Baskets.jsx'
import Build from './mechanics/Build.jsx'
import Chat from './mechanics/Chat.jsx'
import Counter from './mechanics/Counter.jsx'
import Doors from './mechanics/Doors.jsx'
import FamilyTree from './mechanics/FamilyTree.jsx'
import Sign from './mechanics/Sign.jsx'
import Timeline from './mechanics/Timeline.jsx'
import Wheel from './mechanics/Wheel.jsx'
import { APLIKA_GAMES_PATH } from '../aplika/paths.js'
import PixelApo from './PixelApo.jsx'
import { isMuted, setMuted, sfx } from './sound.js'

const MECHANICS = {
  puertas: { Component: Doors, ask: { en: 'Choose a door.', es: 'Elige una puerta.' }, cut: { en: 'One door is shut now.', es: 'Ya cerré una puerta.' } },
  mostrador: { Component: Counter, ask: { en: 'What do you answer?', es: '¿Qué respondes?' }, cut: { en: 'One answer is out.', es: 'Quité una respuesta.' } },
  linea: { Component: Timeline, ask: { en: 'Then or up to now? Choose a stop.', es: '¿Terminado o hasta ahora? Elige una parada.' }, cut: { en: 'One stop is closed now.', es: 'Ya cerré una parada.' } },
  cartel: { Component: Sign, ask: { en: 'Choose the answer.', es: 'Elige la respuesta.' }, cut: { en: 'One answer is out.', es: 'Quité una respuesta.' } },
  clasifica: { Component: Baskets, ask: { en: 'Which basket? THEN or NOW?', es: '¿Qué cesta? ¿ANTES o AHORA?' }, cut: { en: 'One basket is closed now.', es: 'Ya cerré una cesta.' } },
  ordena: { Component: Build, ask: { en: 'Say the order. Tap the pieces.', es: 'Di el orden. Toca las piezas.' }, cut: { en: 'One piece does not go.', es: 'Una pieza sobra.' } },
  ruleta: { Component: Wheel, ask: { en: 'Read it aloud. Choose one.', es: 'Léela en voz alta. Elige una.' }, cut: { en: 'One answer is out.', es: 'Quité una respuesta.' } },
  chat: { Component: Chat, ask: { en: 'Read it aloud. Choose a reply.', es: 'Léelo en voz alta. Elige una respuesta.' }, cut: { en: 'One reply is out.', es: 'Quité una respuesta.' } },
  arbol: { Component: FamilyTree, ask: { en: 'Read the clue. Choose a leaf.', es: 'Lee la pista. Elige una hoja.' }, cut: { en: 'One leaf fell.', es: 'Se cayó una hoja.' } },
}

const SAY_IT = { en: 'Say it.', es: 'Dilo.' }

/** What Apo says and how he looks, for the current moment of the game. */
function guideFor(game, state, exercise, mechanic, reading) {
  if (state.phase === 'end') return { pose: 'celebra', text: { en: 'Mission complete.', es: 'Misión cumplida.' } }
  if (state.phase === 'intro') {
    const round = ROUNDS.find((item) => item.id === currentRound(state).id)
    return { pose: 'guino', text: { en: `Round ${state.roundIndex + 1}: ${round.en}.`, es: `Ronda ${state.roundIndex + 1}: ${round.es}.` }, sub: state.roundIndex === 0 ? game.mision : null }
  }
  if (state.phase === 'feedback') {
    const { last } = state
    const verdict = last.revealed ? { en: 'Here it is.', es: 'Aquí está.' } : last.ok ? { en: 'Correct.', es: 'Correcto.' } : { en: 'Not quite.', es: 'No exactamente.' }
    return { pose: last.ok ? 'celebra' : last.revealed ? 'guino' : 'ups', text: verdict, why: exercise.porque, answer: last.ok ? null : exercise.respuesta }
  }
  if (reading) return { pose: 'guino', text: { en: 'Read it out loud.', es: 'Léelo en voz alta.' }, sub: { en: 'Then press Ready.', es: 'Luego pulsa Listo.' } }
  const ask = exercise.instruccion ?? (exercise.opciones ? mechanic.ask : SAY_IT)
  if (!state.hint) return { pose: 'picaro', text: ask }
  if (exercise.pista) return { pose: 'piensa', text: ask, sub: exercise.pista }
  if (exercise.opciones && (game.mecanica !== 'ordena' || exercise.sobra)) return { pose: 'piensa', text: ask, sub: mechanic.cut }
  const start = exercise.respuesta.split(' ').slice(0, 2).join(' ')
  return { pose: 'piensa', text: ask, sub: { en: `It starts with: ${start}…`, es: `Empieza así: ${start}…` } }
}

function Speech({ guide }) {
  return (
    <div className="guide__bubble" aria-live="polite">
      <Bi en={guide.text.en} es={guide.text.es} className="guide__main" />
      {guide.answer && <p className="guide__answer">{guide.answer}</p>}
      {guide.why && <Bi en={guide.why.en ?? ''} es={guide.why.es ?? ''} className="guide__why" />}
      {guide.sub && <Bi en={guide.sub.en} es={guide.sub.es} className="guide__sub" />}
    </div>
  )
}

function Setup({ game, solo, names, onNames, onStart }) {
  return (
    <div className="arcade-setup">
      <Bi en={game.mision.en} es={game.mision.es} className="arcade-setup__mission" />
      {!solo && (
        <label className="arcade-setup__names">
          <span>Nombres para los turnos (opcional, no se guardan)</span>
          <input className="field" value={names} onChange={(event) => onNames(event.target.value)} placeholder="Yireth, Juana" />
        </label>
      )}
      <button type="button" className="px-button px-button--go" onClick={onStart}><Bi en="Start" es="Empezar" /> <kbd>Espacio</kbd></button>
    </div>
  )
}

function EndScreen({ state, exit, onAgain }) {
  const top = topMissed(state)
  const counted = state.log.filter((entry) => !entry.skipped)
  const hits = counted.filter((entry) => entry.ok).length
  return (
    <div className="arcade-end">
      <p className="arcade-end__score"><Bi en={`${hits} of ${counted.length} right`} es={`${hits} de ${counted.length} bien`} /></p>
      <h2>Para reforzar hablando</h2>
      {top.length === 0 ? (
        <p>No hubo respuestas falladas.</p>
      ) : (
        <ol className="arcade-end__top">
          {top.map((item) => (
            <li key={item.respuesta} className="px-box">
              <b>{item.respuesta}</b> <span className="arcade-end__times">{item.veces} {item.veces === 1 ? 'vez' : 'veces'}</span>
              <span className="arcade-end__example">{item.frase}</span>
              {item.porque && <Bi en={item.porque.en ?? ''} es={item.porque.es ?? ''} />}
            </li>
          ))}
        </ol>
      )}
      <div className="arcade-end__actions">
        <button type="button" className="px-button" onClick={onAgain}><Bi en="Play again" es="Jugar otra vez" /></button>
        <Link className="px-button px-button--go" to={exit.to}><Bi en={exit.en} es={exit.es} /></Link>
      </div>
    </div>
  )
}

const TO_CATALOG = { to: APLIKA_GAMES_PATH, en: 'Other games', es: 'Otros juegos' }

/**
 * Shell of every arcade game: HUD, Apo, the mechanic, the shared controls and the keyboard.
 * Studying alone: `solo` (no turns), `exit` (where the end screen leads) and `onFinish({ right, total })`.
 * `game.idioma` sets the voice (English by default); outside English the guide speaks only Spanish.
 */
function ArcadeGame({ game, topic, solo = false, exit = TO_CATALOG, onFinish }) {
  const mechanic = MECHANICS[game.mecanica]
  const language = game.idioma ?? 'en'
  const ui = language === 'en' ? 'en' : 'es'
  const [names, setNames] = useState('')
  const [state, setState] = useState(null)
  const [muted, setMute] = useState(isMuted)
  const [signsRead, setSignsRead] = useState([])

  const exercise = state ? current(state) : null
  const options = state && exercise ? optionsOf(state, exercise) : null
  const sign = exercise && game.carteles ? game.carteles.find((item) => item.id === exercise.cartel) : null
  const reading = Boolean(sign) && state.phase === 'ask' && !signsRead.includes(sign.id)
  const builds = game.mecanica === 'ordena'
  const lockable = builds ? exercise?.sobra : options?.find((option) => option !== exercise.respuesta)
  const locked = state?.hint && options && !exercise.pista ? lockable ?? null : null

  function start() {
    sfx.blip()
    setSignsRead([])
    setState(createGame(game.banco, { players: parseNames(names), keepOrder: game.mecanica === 'clasifica', build: game.mecanica === 'ordena' }))
  }

  function act(next, sound) {
    if (next === state) return
    sound?.()
    setState(next)
  }

  function onChoose(value) {
    const next = choose(state, value)
    act(next, next.last?.ok ? sfx.correct : game.mecanica === 'puertas' ? sfx.door : sfx.wrong)
    if (next.last && !next.last.ok && game.mecanica === 'puertas') setTimeout(sfx.wrong, 200)
  }
  function onReady() {
    if (!reading) return
    sfx.blip()
    setSignsRead([...signsRead, sign.id])
  }
  function onJudge(ok) {
    act(judge(state, ok), ok ? sfx.correct : sfx.wrong)
  }
  function onAdvance() {
    const next = advance(state)
    act(next, next.phase === 'end' ? sfx.fanfare : sfx.blip)
    if (next.phase === 'end' && next !== state) {
      const counted = next.log.filter((entry) => !entry.skipped)
      onFinish?.({ right: counted.filter((entry) => entry.ok).length, total: counted.length })
    }
  }
  const onHint = () => act(hint(state), sfx.hint)
  const onReveal = () => act(reveal(state), sfx.door)
  const onSkip = () => act(skip(state), sfx.blip)
  const onUndo = () => act(undo(state), sfx.back)
  function toggleMute() {
    setMuted(!muted)
    setMute(!muted)
  }

  // Re-subscribed on every render, so the keys always act on the state on screen.
  useEffect(() => {
    const h = { reading, start, onReady, onChoose, onJudge, onAdvance, onHint, onReveal, onSkip, onUndo, toggleMute }
    function onKeyDown(event) {
      if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select')) {
        if (event.key === 'Enter' && !state) h.start()
        return
      }
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const now = state
      const key = event.key.toLowerCase()
      if (key === 'm') return h.toggleMute()
      if (!now) {
        if (key === ' ' || key === 'enter') {
          event.preventDefault()
          h.start()
        }
        return
      }
      if (key === ' ' || key === 'enter') {
        event.preventDefault()
        if (now.phase === 'ask') h.onReady()
        if (now.phase === 'intro' || now.phase === 'feedback') h.onAdvance()
        return
      }
      if (key === 'z' || key === 'backspace') return h.onUndo()
      if (now.phase !== 'ask' || h.reading) return
      const ex = current(now)
      if (/^[1-4]$/.test(key)) {
        const index = Number(key) - 1
        const opts = optionsOf(now, ex)
        if (opts && now.build) return // "ordena": the digits tap the tiles, the mechanic handles them
        if (opts) {
          if (opts[index]) h.onChoose(opts[index])
        } else if (index < 2) h.onJudge(index === 0)
        return
      }
      if (key === 'h') return h.onHint()
      if (key === 'r') return h.onReveal()
      if (key === 's') return h.onSkip()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const guide = state ? guideFor(game, state, exercise, mechanic, reading) : { pose: 'guino', text: { en: 'Ready?', es: '¿Listos?' }, sub: null }
  const round = state ? currentRound(state) : null
  const [done, total] = state ? roundProgress(state) : [0, 0]
  const who = state ? player(state) : ''
  const Mechanic = mechanic.Component

  return (
    <div className="arcade" data-ui={ui} data-phase={state?.phase ?? 'setup'}>
      <header className="arcade-hud">
        <span className="arcade-hud__title">{topic?.en ?? game.titulo}{topic && <small>{game.titulo}</small>}</span>
        {state && state.phase !== 'end' && (
          <ol className="arcade-hud__rounds" aria-label="Rondas">
            {state.rounds.map((item, index) => {
              const info = ROUNDS.find((r) => r.id === item.id)
              return <li key={item.id} data-state={index < state.roundIndex ? 'done' : index === state.roundIndex ? 'now' : undefined}>{index + 1}. {info[ui]}</li>
            })}
          </ol>
        )}
        {state && state.phase !== 'end' && <span className="arcade-hud__count">{done}/{total}</span>}
        {who && state?.phase === 'ask' && <span className="arcade-hud__turn">▶ {who}</span>}
        <button type="button" className="px-button px-button--small" aria-pressed={!muted} onClick={toggleMute}>{muted ? 'Sonido: no' : 'Sonido: sí'} <kbd>M</kbd></button>
      </header>

      <div className="arcade-stage">
        <aside className="guide">
          <PixelApo pose={guide.pose} scale={6} />
          <Speech guide={guide} />
        </aside>

        <section className="arcade-play">
          {!state && <Setup game={game} solo={solo} names={names} onNames={setNames} onStart={start} />}
          {state?.phase === 'intro' && (
            <div className="arcade-intro">
              <p className="arcade-intro__round">{ROUNDS.find((r) => r.id === round.id)[ui]}</p>
              <Bi en={`${round.ids.length} exercises`} es={`${round.ids.length} ejercicios`} />
            </div>
          )}
          {exercise && (
            <Mechanic key={`${exercise.id}-${state.log.length}`} exercise={exercise} options={options} last={state.phase === 'feedback' ? state.last : null} locked={locked} sign={sign} reading={reading} lang={speechLang(language)} onReady={onReady} onChoose={onChoose} />
          )}
          {exercise && !options && state.phase === 'ask' && !reading && (
            <div className="judge">
              <button type="button" className="px-button px-button--ok" onClick={() => onJudge(true)}><kbd>1</kbd> <Bi en="Said it right" es={solo ? 'Lo dije bien' : 'Lo dijo bien'} /></button>
              <button type="button" className="px-button px-button--no" onClick={() => onJudge(false)}><kbd>2</kbd> <Bi en="Not quite" es="No exactamente" /></button>
            </div>
          )}
          {state?.phase === 'end' && <EndScreen state={state} exit={exit} onAgain={() => setState(null)} />}
        </section>
      </div>

      {state && state.phase !== 'end' && (
        <footer className="arcade-controls">
          <button type="button" className="px-button" disabled={state.phase !== 'ask' || state.hint || reading} onClick={onHint}><kbd>H</kbd> <Bi en="Hint" es="Pista" /></button>
          <button type="button" className="px-button" disabled={state.phase !== 'ask' || reading} onClick={onReveal}><kbd>R</kbd> <Bi en="Show answer" es="Revelar" /></button>
          <button type="button" className="px-button" disabled={state.phase !== 'ask'} onClick={onSkip}><kbd>S</kbd> <Bi en="Skip" es="Saltar" /></button>
          <button type="button" className="px-button" disabled={!canUndo(state)} onClick={onUndo}><kbd>Z</kbd> <Bi en="Undo" es="Deshacer" /></button>
          <button type="button" className="px-button px-button--go" disabled={state.phase === 'ask'} onClick={onAdvance}><kbd>Espacio</kbd> <Bi en="Next" es="Siguiente" /></button>
        </footer>
      )}
    </div>
  )
}

export default ArcadeGame
