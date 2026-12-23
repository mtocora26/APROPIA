import { useState } from 'react'
import { APLIKA_GAMES_HISTORY_PATH } from '../../aplika/paths.js'
import { boardQuestion } from '../../../core/games/review.js'
import { mechanicOf } from '../../../core/games/question.js'
import { GameResultsRepository } from '../../../core/games/GameResultsRepository.js'
import { answer, createSession, current, hasMoreRounds, isRoundDone, nextRound, streak } from '../../../core/games/session.js'
import AplikaIcon from '../../../ui/AplikaIcon.jsx'
import BilingualFeedback from './BilingualFeedback.jsx'
import Bi from './Bi.jsx'
import ChoiceMechanic from './ChoiceMechanic.jsx'
import ErrorBoard from './ErrorBoard.jsx'
import FixMechanic from './FixMechanic.jsx'
import FrequencyScale from './FrequencyScale.jsx'
import GameDone from './GameDone.jsx'
import OwnClue from './OwnClue.jsx'
import PairsMechanic from './PairsMechanic.jsx'
import PositionMechanic from './PositionMechanic.jsx'
import RoundSummary from './RoundSummary.jsx'
import TokensMechanic from './TokensMechanic.jsx'

const MECHANICS = {
  eleccion: ChoiceMechanic,
  unir: ChoiceMechanic,
  fichas: TokensMechanic,
  posicion: PositionMechanic,
  mejor: ChoiceMechanic,
  corregir: FixMechanic,
  pares: PairsMechanic,
}

const LEVELS = [
  { id: 1, label: 'Nivel 1' },
  { id: 2, label: 'Nivel 2' },
]

// Mechanics where the student picks one of several buttons: the answer's slot is balanced.
const CHOICE_MECHANICS = ['eleccion', 'unir', 'mejor', 'mixta']

// Modes that are not a round of questions.
const SPECIAL_MODES = ['escala', 'propia']

const BOARD_KEY = 'apropia.errorBoard'

// The rows of the teacher's board live for the browser session, so a reload in class does not lose them.
function loadBoard(game) {
  try {
    const rows = JSON.parse(sessionStorage.getItem(`${BOARD_KEY}.${game.id}`) ?? '[]')
    return Array.isArray(rows) ? rows : []
  } catch {
    return []
  }
}

function saveBoard(game, rows) {
  try {
    sessionStorage.setItem(`${BOARD_KEY}.${game.id}`, JSON.stringify(rows))
  } catch {
    // The board still works without saving.
  }
}

/** Keeps the session in the history (same id = the same session, saved again after every answer). */
function save(game, results, { id = crypto.randomUUID(), fecha = new Date().toISOString() } = {}) {
  try {
    new GameResultsRepository().upsert({ id, juego: game.id, fecha, actualizada: new Date().toISOString(), resultados: results })
  } catch {
    // Practice still works without saving; the summary on screen is what matters in class.
  }
}

function newSession(game, bank) {
  return createSession(bank, { roundSize: game.ronda, ordenado: game.ordenado, balance: CHOICE_MECHANICS.includes(game.mecanica), retry: !game.sinRepetir })
}

/** Progress as a basket: the picture of every exercise answered drops in (answered, not only right: no pressure). */
function Basket({ bank, results }) {
  const pictures = results
    .filter((result) => !result.repeticion)
    .map((result) => bank.find((item) => item.id === result.id)?.imagen)
    .filter(Boolean)
    .slice(-12)
  return (
    <div className="practice-basket" aria-label={`${pictures.length} respondidas`}>
      <AplikaIcon name="basket" size={44} className="practice-basket__icon" />
      <ol className="practice-basket__items">
        {pictures.map((name, index) => (
          <li key={`${index}-${name}`}><AplikaIcon name={name} size={30} /></li>
        ))}
      </ol>
    </div>
  )
}

/** Opens the live summary in its own window: share the game window and keep this one for yourself. */
function openAsideSummary() {
  window.open(`${APLIKA_GAMES_HISTORY_PATH}?vivo=1`, 'apropia-resumen', 'width=560,height=760')
}

/** Generic practice screen: any catalog game plays through here, whatever its content. */
function PracticeGame({ game, players }) {
  const [mode, setMode] = useState(game.modos?.[0]?.id)
  const [nivel, setNivel] = useState(1)
  // Games with levels play one level at a time; the rest use the whole bank.
  const [board, setBoard] = useState(() => (game.tablero ? loadBoard(game) : []))
  const base = game.niveles ? game.banco.filter((question) => question.nivel === nivel) : game.banco
  // Rows of the teacher's board join the game as extra questions (g5-s01, g5-s02...).
  const bank = board.length > 0 ? [...base, ...board.map((row, index) => boardQuestion(row, index, game.id))] : base

  function addRow(row) {
    const next = [...board, row]
    setBoard(next)
    saveBoard(game, next)
  }

  return (
    <div className="practice">
      {game.tablero && <ErrorBoard labels={game.etiquetasBi} rows={board} onAdd={addRow} />}
      {game.modos && (
        <div className="practice-modes" role="tablist" aria-label="Modo">
          {game.modos.map((item) => (
            <button key={item.id} type="button" role="tab" aria-selected={item.id === mode} className="practice-mode" onClick={() => setMode(item.id)}>{item.label}</button>
          ))}
        </div>
      )}
      {mode === 'escala' && (
        <FrequencyScale
          key="escala"
          onResult={({ ok, elegida, correcta }) => save(game, [{ id: 'escala', etiqueta: 'frecuencia-escala', etiquetas: ['frecuencia-escala'], ok, elegida, correcta, repeticion: false }])}
        />
      )}
      {mode === 'propia' && <OwnClue key="propia" bank={game.banco} />}
      {!SPECIAL_MODES.includes(mode) && <Round
          key={`${game.id}-${mode}-${nivel}`}
          game={game}
          bank={bank}
          players={players}
          levels={game.niveles && (
            <div className="practice-levels" role="group" aria-label="Nivel">
              {LEVELS.map((item) => (
                <button key={item.id} type="button" className="practice-chip" aria-pressed={item.id === nivel} onClick={() => setNivel(item.id)}>{item.label}</button>
              ))}
            </div>
          )}
        />}
    </div>
  )
}

function Round({ game, bank, players, levels }) {
  const [state, setState] = useState(() => newSession(game, bank))
  const [roundStart, setRoundStart] = useState(0)
  const [phase, setPhase] = useState('asking') // asking | feedback | summary
  const [chosen, setChosen] = useState(null)
  const [turn, setTurn] = useState(0)
  const [roundTotal, setRoundTotal] = useState(() => state.queue.length)
  const [saved, setSaved] = useState(() => ({ id: crypto.randomUUID(), fecha: new Date().toISOString() }))

  // New rows of the board enter the running game right after the current question.
  if (bank.length !== state.bank.length) {
    const added = bank.filter((question) => !state.bank.some((item) => item.id === question.id))
    const at = phase === 'asking' ? 1 : 0
    const queue = phase === 'summary' ? state.queue : [...state.queue.slice(0, at), ...added, ...state.queue.slice(at)]
    setState({ ...state, bank: [...state.bank, ...added], queue, seen: [...state.seen, ...added.map((question) => question.id)] })
    if (phase !== 'summary') setRoundTotal((total) => total + added.length)
  }
  const who = players.length > 0 ? players[turn % players.length] : ''

  const question = phase === 'feedback' ? state.lastQuestion : current(state)
  const last = state.results.at(-1)
  const kind = mechanicOf(game.mecanica, question)
  const Mechanic = MECHANICS[kind]
  const instruction = question.instruccion ?? game.instruccion

  function onAnswer(value) {
    const asked = current(state)
    const next = answer(state, value, who)
    save(game, next.results.slice(roundStart), saved)
    setState({ ...next, lastQuestion: asked })
    if (players.length > 0) setTurn((t) => (t % players.length) + 1)
    setChosen(value)
    setPhase('feedback')
  }

  function onNext() {
    setChosen(null)
    if (isRoundDone(state)) {
      setPhase('summary')
    } else {
      setPhase('asking')
    }
  }

  // "Terminar": the teacher ends the game when the time is up; the summary counts only what was answered.
  function onFinish() {
    setPhase('summary')
  }

  function onAgain() {
    const next = hasMoreRounds(state) ? nextRound(state) : { ...newSession(game, bank), results: state.results, round: state.round + 1 }
    setState(next)
    setRoundTotal(next.queue.length)
    setRoundStart(state.results.length)
    setSaved({ id: crypto.randomUUID(), fecha: new Date().toISOString() })
    setPhase('asking')
  }

  if (phase === 'summary' && game.resumenAparte) {
    return <GameDone />
  }
  if (phase === 'summary') {
    return <RoundSummary game={game} bank={state.bank} results={state.results.slice(roundStart)} onAgain={onAgain} hasMore={hasMoreRounds(state)} />
  }

  const total = state.seen.length
  const seenCount = state.results.length - roundStart
  const attempt = phase === 'feedback' ? state.results.length - 1 : state.results.length
  const firsts = state.results.slice(roundStart).filter((result) => !result.repeticion)
  const run = streak(state)
  const pictured = state.bank.some((item) => item.imagen)

  return (
    <>
      <div className="practice-progress">
        {levels}
        <ol className="practice-meter" aria-label={`Ronda ${state.round}: ${firsts.length} de ${roundTotal}`}>
          {Array.from({ length: roundTotal }, (_, i) => (
            <li key={i} className="practice-meter__seg" data-state={firsts[i] ? (firsts[i].ok ? 'ok' : 'no') : undefined} />
          ))}
        </ol>
        <span className="games-count">Ronda {state.round} · {total} de {bank.length} vistas</span>
        {pictured && <Basket bank={state.bank} results={state.results.slice(roundStart)} />}
        {game.racha && <span key={run} className="practice-streak" data-hot={run >= 3 ? '' : undefined} data-bump={run > 0 ? '' : undefined}>Racha: {run}</span>}
      </div>
      {players.length > 0 && (
        <p className="practice-turn">
          {phase === 'feedback' ? <>Respondió: <b>{last.quien}</b></> : <>Turno de:</>}
          {phase === 'asking' && players.map((name, i) => (
            <button key={name} type="button" className="practice-chip" aria-pressed={i === turn % players.length} onClick={() => setTurn(i)}>{name}</button>
          ))}
        </p>
      )}
      {game.terminar && state.results.length > roundStart && (
        <button type="button" className="btn-secondary practice-finish" onClick={onFinish}><Bi en="Finish" es="Terminar" /></button>
      )}
      {game.resumenAparte && seenCount > 0 && (
        <button type="button" className="btn-secondary practice-aside" onClick={openAsideSummary}>Resumen aparte</button>
      )}
      {instruction && phase === 'asking' && <Bi en={instruction.en} es={instruction.es} className="practice-instruction" />}
      <div key={`${question.id}-${attempt}`} className="practice-scene" data-result={phase === 'feedback' ? (last.ok ? 'ok' : 'no') : undefined}>
        <Mechanic question={question} bank={bank} labels={game.etiquetasBi} bilingual={game.bilingue} options={state.layouts[question.id]} locked={phase === 'feedback'} chosen={chosen} onAnswer={onAnswer} />
        {phase === 'feedback' && last.ok && (
          <span className="practice-burst" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => <i key={i} style={{ '--k': i }} />)}
          </span>
        )}
      </div>
      {phase === 'feedback' && (
        <div className="practice-feedback" data-result={last.ok ? 'ok' : 'no'} data-flow={game.bilingue ? '' : undefined}>
          {game.bilingue ? (
            <>
              <BilingualFeedback question={question} ok={last.ok} chosen={chosen} labels={game.etiquetasBi} />
              {kind === 'mejor' && <Bi en="Now tell me why." es="Ahora dime por qué." className="practice-ask-why" />}
              <button type="button" className="btn-primary" autoFocus onClick={onNext}>
                {kind === 'mejor'
                  ? <Bi en="I explained it" es="Ya lo expliqué" />
                  : isRoundDone(state) ? (game.resumenAparte ? <Bi en="Finish" es="Terminar" /> : <Bi en="See summary" es="Ver resumen" />) : <Bi en="Next" es="Siguiente" />}
              </button>
            </>
          ) : (
            <>
              {question.revela && <AplikaIcon name={question.revela} size={64} className="practice-reveal" />}
              <p className={`games-feedback games-feedback--${last.ok ? 'ok' : 'no'}`} aria-live="polite">
                {last.ok ? 'Correcto.' : `Respuesta: ${question.respuesta}`}
              </p>
              {!last.ok && question.explicacion && <p className="practice-explain">{question.explicacion}</p>}
              <button type="button" className="btn-primary" autoFocus onClick={onNext}>{isRoundDone(state) ? 'Ver resumen' : 'Siguiente'}</button>
            </>
          )}
        </div>
      )}
    </>
  )
}

export default PracticeGame
