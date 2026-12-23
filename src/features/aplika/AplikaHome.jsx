import { useState } from 'react'
import { Link } from 'react-router-dom'
import { practiceGame } from '../../content/games/catalog.js'
import { ClassLogRepository } from '../../core/classes/ClassLogRepository.js'
import { formatDuration, formatMoney, formatTime, groupByMonth, monthKey, summarize } from '../../core/classes/classLog.js'
import { GameResultsRepository } from '../../core/games/GameResultsRepository.js'
import { localDateKey } from '../../core/gamification/playerStats.js'
import { formatSessionDate } from '../tutoring/formatDate.js'
import { useAuth } from '../auth/authContext.js'
import { CATALOG } from './gameCatalog.js'
import { APLIKA_CLASSES_PATH, APLIKA_GAMES_HISTORY_PATH, APLIKA_GAMES_PATH, APLIKA_STUDENTS_PATH, aplikaGamePath } from './paths.js'
import './aplika.css'

function loadClasses() {
  try {
    return new ClassLogRepository().read()
  } catch {
    return null
  }
}

function loadRecentGames() {
  try {
    const seen = new Set()
    const recent = []
    for (const session of [...new GameResultsRepository().read().sessions].reverse()) {
      const game = practiceGame(session.juego)
      if (!game || seen.has(session.juego)) continue
      seen.add(session.juego)
      recent.push({ id: session.juego, title: game.titulo, when: session.fecha })
      if (recent.length === 4) break
    }
    return recent
  } catch {
    return []
  }
}

const whenLabel = (iso) => new Date(iso).toLocaleDateString('es', { day: 'numeric', month: 'short' })

/** Aplika's front page: how the month is going, the latest classes and games, and the doors to everything. */
function AplikaHome() {
  const { user } = useAuth()
  const [log] = useState(loadClasses)
  const [recentGames] = useState(loadRecentGames)
  const [today] = useState(() => localDateKey(new Date()))

  const month = monthKey(today)
  const monthEntries = log?.classes.filter((entry) => monthKey(entry.date) === month) ?? []
  const totals = log ? summarize(monthEntries, log.rate) : null
  const lastClasses = log ? (groupByMonth(log.classes)[0]?.entries ?? []).slice(0, 4) : []
  const monthName = new Date(`${today}T12:00:00`).toLocaleDateString('es', { month: 'long', year: 'numeric' })

  return (
    <section className="aplika">
      <header className="aplika__head">
        <h1>Aplika</h1>
        <p>Hola, {user?.usuario}. Esto es lo tuyo: tus clases y los juegos que enseñas.</p>
      </header>

      <div className="aplika__grid">
        <article className="aplika__card aplika__card--wide">
          <h2>Este mes <small>{monthName}</small></h2>
          {totals ? (
            <dl className="aplika__stats">
              <div><dt>Clases</dt><dd>{totals.classes}</dd></div>
              <div><dt>Sesiones</dt><dd>{totals.sessions}</dd></div>
              <div><dt>Días</dt><dd>{totals.days}</dd></div>
              <div><dt>Cobro estimado</dt><dd>{formatMoney(totals.earned)}</dd></div>
            </dl>
          ) : (
            <p role="alert">No se pudo leer el registro de clases.</p>
          )}
          <Link to={APLIKA_CLASSES_PATH} className="aplika__link">Registrar o ver clases →</Link>
        </article>

        <article className="aplika__card">
          <h2>Últimas clases</h2>
          {lastClasses.length === 0 ? (
            <p className="aplika__empty">Aún no hay clases registradas.</p>
          ) : (
            <ul className="aplika__list">
              {lastClasses.map((entry) => (
                <li key={entry.id}>
                  <span>{formatSessionDate(entry.date)}</span>
                  <small>{entry.time ? formatTime(entry.time) : ''} · {formatDuration(entry.minutes)}{entry.who ? ` · ${entry.who}` : ''}</small>
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className="aplika__card">
          <h2>Últimos juegos</h2>
          {recentGames.length === 0 ? (
            <p className="aplika__empty">Aún no has jugado ninguno.</p>
          ) : (
            <ul className="aplika__list">
              {recentGames.map((game) => (
                <li key={game.id}>
                  <Link to={aplikaGamePath(game.id)}>{game.title}</Link>
                  <small>{whenLabel(game.when)}</small>
                </li>
              ))}
            </ul>
          )}
          <Link to={APLIKA_GAMES_HISTORY_PATH} className="aplika__link">Ver historial →</Link>
        </article>
      </div>

      <nav className="aplika__doors" aria-label="Accesos de Aplika">
        <Link to={APLIKA_GAMES_PATH} className="aplika__door"><b>Juegos</b><span>{CATALOG.length} juegos ordenados por tema y nivel</span></Link>
        <Link to={APLIKA_CLASSES_PATH} className="aplika__door"><b>Clases</b><span>Registro, tarifa y cobro por mes</span></Link>
        <Link to={APLIKA_STUDENTS_PATH} className="aplika__door"><b>Estudiantes</b><span>Perfiles y su progreso</span></Link>
      </nav>
    </section>
  )
}

export default AplikaHome
