import { useCallback, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SABER } from '../../content/saber/index.js'
import { goalStreak, lastDays, todayProgress } from '../../core/saber/daily.js'
import { startMode } from '../../core/saber/modes.js'
import { readActivity } from '../../core/gamification/activity.js'
import { localDateKey } from '../../core/gamification/playerStats.js'
import { APP_EVENTS } from '../../core/events/eventBus.js'
import { appEvents } from '../../app/appEvents.js'
import { SABER_PATH, SABER_PROGRESS_PATH, SABER_ROUTE_PATH } from './paths.js'
import { saberRepository } from './repository.js'
import SaberHome from './SaberHome.jsx'
import SaberPlay from './SaberPlay.jsx'
import SaberProgress from './SaberProgress.jsx'
import SaberResults from './SaberResults.jsx'
import SaberRoute from './SaberRoute.jsx'
import './saber.css'
import './saberTools.css'

/** Lee del almacenamiento sin tumbar la pantalla si está dañado o bloqueado. */
const safe = (read, fallback) => {
  try {
    return read()
  } catch {
    return fallback
  }
}

function loadSnapshot() {
  const settings = safe(() => saberRepository.getSettings(), { goal: 10 })
  const sessions = safe(() => saberRepository.getSessions(), [])
  const today = localDateKey(new Date())
  const extra = readActivity()
  // Pendientes de repaso por módulo (solo las que todavía existen).
  const due = safe(() => saberRepository.dueQuestionIds().map((id) => SABER.reviewQuestion(id)?.module).filter(Boolean), [])
  const dueByModule = {}
  for (const id of due) dueByModule[id] = (dueByModule[id] ?? 0) + 1
  return {
    goal: settings.goal,
    dueCount: due.length,
    dueByModule,
    sessionCount: sessions.length,
    daily: {
      progress: { ...todayProgress(sessions, today, settings.goal, extra), today },
      streak: goalStreak(sessions, today, settings.goal, extra),
      week: lastDays(sessions, today, settings.goal, 7, extra),
    },
  }
}

/** Arma la sesión de un modo (lanza un error legible si no hay preguntas). */
function makeStage(mode, options) {
  const extra =
    mode === 'review' ? { dueIds: saberRepository.dueQuestionIds(options.moduleFilter) }
    : mode === 'training' && options.topic && !options.variants ? { seenIds: [...saberRepository.answeredIds()] }
    : mode === 'today' ? { dueIds: saberRepository.dueQuestionIds(), seenIds: [...saberRepository.answeredIds()], goal: saberRepository.getSettings().goal }
    : {}
  const session = startMode(SABER, mode, { ...options, ...extra })
  if (!session) throw new Error('No tienes preguntas pendientes de repaso.')
  return { name: 'play', session, mode, options }
}

/** Práctica para Saber: la meta del día arriba, y debajo todos los modos de práctica. */
function SaberPage({ view = 'practicar' }) {
  const [params, setParams] = useSearchParams()
  // Accesos directos de la app instalada: /saber?hoy=1 y /saber?modo=review abren la sesión de una vez.
  const [initial] = useState(() => {
    const shortcut = view !== 'practicar' ? null : params.get('hoy') ? 'today' : params.get('modo') === 'review' ? 'review' : null
    if (!shortcut) return { stage: { name: 'home' }, error: '' }
    try {
      return { stage: makeStage(shortcut, {}), error: '' }
    } catch (error) {
      return { stage: { name: 'home' }, error: error.message }
    }
  })
  const [stage, setStage] = useState(initial.stage) // home | play | results
  const [snapshot, setSnapshot] = useState(loadSnapshot)
  const [saveError, setSaveError] = useState('')
  const [startError, setStartError] = useState(initial.error)

  useEffect(() => {
    if (params.get('hoy') || params.get('modo')) setParams({}, { replace: true })
  }, [params, setParams])

  const start = useCallback((mode, options) => {
    const next = makeStage(mode, options)
    setSaveError('')
    setStartError('')
    setStage(next)
  }, [])

  const startToday = useCallback(() => {
    try {
      start('today', {})
    } catch (error) {
      setStartError(error.message)
    }
  }, [start])

  const answered = useCallback((session) => {
    try {
      saberRepository.recordSession(session)
      setSaveError('')
      appEvents.emit(APP_EVENTS.PROGRESS_SAVED)
    } catch (error) {
      setSaveError(`${error.message}. Tu respuesta no se guardó.`)
    }
  }, [])

  const finished = useCallback((session) => {
    let previous = []
    try {
      previous = saberRepository.getSessions().filter((s) => s.mode === session.mode && s.moduleFilter === session.moduleFilter)
      if (session.answers.length > 0) saberRepository.recordSession(session)
    } catch (error) {
      setSaveError(`${error.message}. Esta sesión no se guardó.`)
    }
    setSnapshot(loadSnapshot())
    setStage((s) => ({ ...s, name: 'results', session, previous }))
  }, [])

  const setGoal = useCallback((goal) => {
    try {
      saberRepository.saveSettings({ goal })
      appEvents.emit(APP_EVENTS.PROGRESS_SAVED)
    } catch (error) {
      setSaveError(error.message)
    }
    setSnapshot(loadSnapshot())
  }, [])

  const home = () => {
    setSnapshot(loadSnapshot())
    setStage({ name: 'home' })
  }

  // Cada pantalla nueva (sesión, resultados, inicio) se abre desde arriba.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [stage.name])

  const goalMet = stage.name === 'results' && snapshot.daily.progress.met
  // El repaso puede quedar al día: ahí no se ofrece otra tanda.
  const nothingDue =
    stage.mode === 'review' && !(stage.options?.moduleFilter ? snapshot.dueByModule[stage.options.moduleFilter] : snapshot.dueCount)

  return (
    <div className={`saber${view !== 'progreso' && stage.name === 'play' ? ' saber--playing' : ''}`}>
      <header className="saber-head">
        <div>
          <p className="saber-label">Aprendo</p>
          <h1 className="saber-title">Prepara tu <mark>Saber</mark></h1>
        </div>
        <nav aria-label="Secciones de Saber" className="saber-tabs">
          <Link to={SABER_PATH} aria-current={view === 'practicar' ? 'page' : undefined} onClick={home}>Practicar</Link>
          <Link to={SABER_ROUTE_PATH} aria-current={view === 'ruta' ? 'page' : undefined} onClick={home}>Ruta</Link>
          <Link to={SABER_PROGRESS_PATH} aria-current={view === 'progreso' ? 'page' : undefined}>Progreso</Link>
        </nav>
      </header>
      {saveError && <p role="alert" className="saber-error">{saveError}</p>}
      {view === 'progreso' ? (
        <SaberProgress />
      ) : stage.name === 'play' ? (
        <SaberPlay key={stage.session.id} session={stage.session} onAnswer={answered} onFinish={finished} />
      ) : stage.name === 'results' ? (
        <SaberResults
          session={stage.session}
          previousSessions={stage.previous?.filter((s) => s.id !== stage.session.id)}
          goalMet={goalMet}
          streak={snapshot.daily.streak}
          onAgain={nothingDue ? null : () => start(stage.mode, stage.options)}
          onHome={home}
        />
      ) : view === 'ruta' ? (
        <SaberRoute onStart={start} />
      ) : (
        <SaberHome snapshot={snapshot} startError={startError} onToday={startToday} onGoal={setGoal} onStart={start} />
      )}
    </div>
  )
}

export default SaberPage
