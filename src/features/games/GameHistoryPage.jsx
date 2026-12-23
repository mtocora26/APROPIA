import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { practiceGame } from '../../content/games/catalog.js'
import { GAME_RESULTS_KEY, GameResultsRepository } from '../../core/games/GameResultsRepository.js'
import { newestFirst, resultsOf, studentsIn } from '../../core/games/history.js'
import { ESTADOS, summarize } from '../../core/games/summary.js'
import { isDatabaseConnected } from '../../core/storage/databaseSync.js'
import { APLIKA_GAMES_PATH } from '../aplika/paths.js'
import './games.css'

function load() {
  try {
    return new GameResultsRepository().read().sessions
  } catch {
    return []
  }
}

function tagName(game, tag) {
  return game?.etiquetas?.[tag] ?? tag
}

function when(iso) {
  return new Date(iso).toLocaleString('es', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
}

function SessionSummary({ session, student, open = false }) {
  const game = practiceGame(session.juego)
  const results = resultsOf(session, student)
  const first = results.filter((result) => !result.repeticion)
  if (first.length === 0) return null
  const hits = first.filter((result) => result.ok).length
  const rows = summarize(results)
  return (
    <details className="history-session" open={open}>
      <summary>
        <b>{game?.titulo ?? session.juego}</b> · {when(session.fecha)} · {hits}/{first.length} ({Math.round((hits / first.length) * 100)} %)
      </summary>
      <ul className="practice-rows">
        {rows.map((row) => (
          <li key={row.etiqueta} className="practice-row" data-estado={row.estado}>
            <div className="practice-row__head">
              <span>{tagName(game, row.etiqueta)}</span>
              <span className="practice-row__pct">{row.aciertos}/{row.total} · {row.porcentaje} %</span>
              <span className="practice-row__estado">{ESTADOS[row.estado]}</span>
            </div>
            <div className="practice-row__bar"><span style={{ '--pct': row.porcentaje / 100 }} /></div>
            {row.error && <p className="practice-row__error">Eligió «{row.error.elegida}» en vez de «{row.error.correcta}» ({row.error.times} {row.error.times === 1 ? 'vez' : 'veces'}).</p>}
          </li>
        ))}
      </ul>
    </details>
  )
}

/** Live summary (own window while the game is shared) and history of every session, by student. */
function GameHistoryPage() {
  const [params] = useSearchParams()
  const live = params.get('vivo') === '1'
  const [sessions, setSessions] = useState(load)
  const [student, setStudent] = useState('')

  useEffect(() => {
    const refresh = () => setSessions(load())
    const onStorage = (event) => {
      if (event.key === null || event.key === GAME_RESULTS_KEY) refresh()
    }
    window.addEventListener('storage', onStorage)
    // The storage event covers another window; the timer covers a database sync that wrote without one.
    const timer = setInterval(refresh, 3000)
    return () => {
      window.removeEventListener('storage', onStorage)
      clearInterval(timer)
    }
  }, [])

  const ordered = newestFirst(sessions)
  const names = studentsIn(sessions)
  const latest = ordered[0]

  return (
    <section className="games">
      <header className="games__head">
        <div>
          {!live && <Link to={APLIKA_GAMES_PATH} className="games__back">← Todos los juegos</Link>}
          <div className="games__title">
            <h1>{live ? 'Resumen en vivo' : 'Historial de juegos'}</h1>
            <p className="games__sub">{isDatabaseConnected() ? 'Guardado también en la base de datos (Atlas).' : 'Sin conexión a la base de datos: solo en este navegador.'}</p>
          </div>
        </div>
      </header>

      {sessions.length === 0 && <p>Todavía no hay sesiones guardadas.</p>}

      {latest && (
        <>
          <h2>Última sesión</h2>
          {studentsIn([latest]).map((name) => (
            <div key={name} className="history-student">
              <h3>{name}</h3>
              <SessionSummary session={latest} student={name} open />
            </div>
          ))}
        </>
      )}

      {!live && sessions.length > 0 && (
        <>
          <h2>Por estudiante</h2>
          <div className="practice-modes" role="group" aria-label="Estudiante">
            <button type="button" className="practice-chip" aria-pressed={student === ''} onClick={() => setStudent('')}>Todos</button>
            {names.map((name) => (
              <button key={name} type="button" className="practice-chip" aria-pressed={student === name} onClick={() => setStudent(name)}>{name}</button>
            ))}
          </div>
          {ordered.map((session) => <SessionSummary key={session.id} session={session} student={student} />)}
        </>
      )}
    </section>
  )
}

export default GameHistoryPage
