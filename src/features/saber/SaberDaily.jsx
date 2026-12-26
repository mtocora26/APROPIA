import { useEffect, useState } from 'react'
import { MAX_GOAL, MIN_GOAL } from '../../core/saber/daily.js'
import Meter from '../../ui/Meter.jsx'
import Panel from '../../ui/Panel.jsx'
import { disablePush, enablePush, isIos, isStandalone, pushStatus } from './push.js'
import { useInstallPrompt } from './useInstallPrompt.js'

const GOALS = [5, 10, 15, 20].filter((g) => g >= MIN_GOAL && g <= MAX_GOAL)
const WEEKDAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S']
const weekdayOf = (key) => WEEKDAYS[new Date(`${key}T12:00:00`).getDay()]

const PUSH_TEXT = {
  loading: 'Revisando…',
  unsupported: 'Este navegador no admite avisos.',
  'needs-install': 'En iPhone los avisos solo funcionan con la app instalada: toca Compartir y «Agregar a inicio».',
  denied: 'Bloqueaste los avisos en el navegador. Actívalos desde los ajustes del sitio.',
  off: 'Recibe un aviso al día, solo si todavía no cumpliste tu meta.',
  on: 'Activados: te aviso al día solo si falta tu meta.',
}

/** La meta de hoy, la racha y la semana. Una sola acción: empezar. */
export function DailyGoal({ daily, onStart, error }) {
  const { progress, streak, week } = daily
  const label = progress.met ? 'Meta cumplida' : progress.done > 0 ? 'Seguir con la de hoy' : 'Empezar la de hoy'
  return (
    <Panel featured className="saber-today" aria-label="Meta de hoy">
      <div className="saber-today__main">
        <p className="saber-label">Hoy</p>
        <p className="saber-today__count">
          <b>{Math.min(progress.done, progress.goal)}</b>
          <span> / {progress.goal} actividades</span>
        </p>
        <Meter value={progress.done} max={progress.goal} segments={progress.goal <= 10 ? progress.goal : 10} label={`${progress.done} de ${progress.goal} actividades de hoy`} />
        <p className="saber-start__count">Cuentan las preguntas de Saber, las lecciones y las flashcards.</p>
        <div className="saber-start">
          <button type="button" className="btn-primary" onClick={onStart}>{label}</button>
          {progress.met && <p className="saber-start__count">Puedes seguir si quieres: cada pregunta suma al repaso.</p>}
        </div>
        {error && <p role="alert" className="saber-error">{error}</p>}
      </div>

      <div className="saber-today__side">
        <p className="saber-label">Racha</p>
        <p className="saber-today__streak">
          <b>{streak}</b>
          <span>{streak === 1 ? ' día' : ' días'}</span>
        </p>
        <ol className="saber-week" aria-label="Últimos 7 días">
          {week.map((day) => (
            <li key={day.key} className={`saber-week__day${day.met ? ' saber-week__day--met' : ''}${day.key === progress.today ? ' saber-week__day--today' : ''}`}>
              <i aria-hidden="true" />
              <span>{weekdayOf(day.key)}</span>
              <span className="saber-sr">{day.met ? ', meta cumplida' : `, ${day.done} actividades`}</span>
            </li>
          ))}
        </ol>
      </div>
    </Panel>
  )
}

/** Meta diaria, instalación en el celular y avisos. */
export function DailySettings({ goal, onGoal }) {
  const install = useInstallPrompt()
  const [status, setStatus] = useState('loading')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true
    pushStatus().then((next) => alive && setStatus(next)).catch(() => alive && setStatus('unsupported'))
    return () => {
      alive = false
    }
  }, [])

  async function toggle() {
    setBusy(true)
    setError('')
    try {
      if (status === 'on') await disablePush()
      else await enablePush()
      setStatus(await pushStatus())
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Panel className="saber-prefs">
      <h3>Tu hábito</h3>
      <fieldset className="saber-field">
        <legend>Meta diaria</legend>
        <div className="saber-chips">
          {GOALS.map((g) => (
            <label key={g} className={`saber-chip${goal === g ? ' saber-chip--on' : ''}`}>
              <input type="radio" name="goal" checked={goal === g} onChange={() => onGoal(g)} />
              <span>{g} actividades</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="saber-pref">
        <div>
          <b>Recordatorio diario</b>
          <p>{PUSH_TEXT[status]}</p>
          {error && <p role="alert" className="saber-error">{error}</p>}
        </div>
        {(status === 'off' || status === 'on') && (
          <button type="button" className="btn-secondary" onClick={toggle} disabled={busy}>{status === 'on' ? 'Desactivar' : 'Activar avisos'}</button>
        )}
      </div>

      {!isStandalone() && (
        <div className="saber-pref">
          <div>
            <b>Instalar en el celular</b>
            <p>{isIos() ? 'En Safari: Compartir, luego «Agregar a inicio». Se abre a pantalla completa, como una app.' : 'Se abre a pantalla completa, sin barra del navegador, y funciona sin conexión.'}</p>
          </div>
          {install && <button type="button" className="btn-secondary" onClick={install}>Instalar</button>}
        </div>
      )}
    </Panel>
  )
}
