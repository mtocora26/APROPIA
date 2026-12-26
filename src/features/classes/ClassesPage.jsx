import { useState } from 'react'
import { Link } from 'react-router-dom'
import { localDateKey } from '../../core/gamification/playerStats.js'
import { ClassLogRepository } from '../../core/classes/ClassLogRepository.js'
import {
  CLASS_STATUSES,
  createClassEntry,
  durationOptions,
  formatDuration,
  formatHours,
  formatMonth,
  formatMoney,
  formatTime,
  isNoShow,
  monthKey,
  groupByMonth,
  planProgress,
  shiftMonth,
  summarize,
  timeOptions,
} from '../../core/classes/classLog.js'
import { formatSessionDate } from '../tutoring/formatDate.js'
import '../tutoring/tutoring.css'
import './classes.css'

const repository = new ClassLogRepository()

function load() {
  try {
    return { data: repository.read(), error: null }
  } catch (error) {
    return { data: null, error }
  }
}

/** Registro del tutor: días trabajados, sesiones y cuánto va ganando. */
function ClassesPage() {
  const [state, setState] = useState(load)
  const [today] = useState(() => localDateKey(new Date()))
  const [form, setForm] = useState({
    status: 'dada',
    date: today,
    time: '18:00',
    minutes: 90,
    students: 1,
    who: '',
    sessions: 1,
    note: '',
  })
  const [message, setMessage] = useState(null)
  const [month, setMonth] = useState(() => monthKey(today))

  if (state.error) return <p role="alert">No se pudo leer el registro: {state.error.message}</p>
  const { rate, classes } = state.data

  const monthEntries = classes.filter((entry) => monthKey(entry.date) === month)
  const [monthGroup] = groupByMonth(monthEntries)
  const totals = summarize(monthEntries, rate)
  const allTotals = summarize(classes, rate)
  const noShow = form.status === 'no-show'

  function field(name) {
    return (event) => setForm((current) => ({ ...current, [name]: event.target.value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    try {
      const entry = createClassEntry({
        ...form,
        id: crypto.randomUUID().slice(0, 8),
        createdAt: new Date().toISOString(),
      })
      const data = repository.add(entry)
      setState({ data, error: null })
      setMonth(monthKey(entry.date))
      setForm((current) => ({ ...current, status: 'dada', who: '', note: '' }))
      setMessage(null)
    } catch (error) {
      setMessage(error.message)
    }
  }

  function handleRate(event) {
    const value = Number(event.target.value)
    try {
      setState({ data: repository.setRate(value), error: null })
      setMessage(null)
    } catch (error) {
      setMessage(error.message)
    }
  }

  function handleRemove(id) {
    setState({ data: repository.remove(id), error: null })
  }

  return (
    <section className="classes">
      <header className="classes__head">
        <div>
          <h1>Mis clases</h1>
          <p>Lo que das en la academia: días trabajados, sesiones y cuánto llevas.</p>
          <p className="classes__links">
            <Link to="/recap">Recap de inicio de clase</Link>
            <Link to="/tutoria">Cerrar una tutoría</Link>
          </p>
        </div>
        <nav className="classes__month" aria-label="Mes">
          <button type="button" onClick={() => setMonth(shiftMonth(month, -1))} aria-label="Mes anterior">‹</button>
          <span aria-live="polite">{formatMonth(month)}</span>
          <button type="button" onClick={() => setMonth(shiftMonth(month, 1))} aria-label="Mes siguiente">›</button>
          {month !== monthKey(today) && (
            <button type="button" className="classes__today" onClick={() => setMonth(monthKey(today))}>Hoy</button>
          )}
        </nav>
      </header>

      <dl className="classes__totals" aria-label={`Resumen de ${formatMonth(month)}`}>
        <div className="classes__total classes__total--main">
          <dt>Ganado</dt>
          <dd>{formatMoney(totals.earned)}</dd>
        </div>
        <div className="classes__total">
          <dt>Sesiones</dt>
          <dd>{totals.sessions}</dd>
          <dd className="classes__sub">{totals.noShows > 0 ? `incluye ${totals.noShows} no show` : `${totals.classes} registros`}</dd>
        </div>
        <div className="classes__total">
          <dt>Días</dt>
          <dd>{totals.days}</dd>
        </div>
        <div className="classes__total">
          <dt>Horas</dt>
          <dd>{formatHours(totals.minutes)}</dd>
        </div>
      </dl>

      <div className="classes__grid">
        <form onSubmit={handleSubmit} className="classes__panel classes__form" aria-labelledby="classes-form-title">
          <div className="classes__panel-head">
            <h2 id="classes-form-title">Registrar clase</h2>
            <div className="classes__status" role="radiogroup" aria-label="Tipo">
              {CLASS_STATUSES.map((status) => (
                <label key={status.id} className={form.status === status.id ? 'is-active' : undefined}>
                  <input
                    type="radio"
                    name="status"
                    value={status.id}
                    checked={form.status === status.id}
                    onChange={field('status')}
                  />
                  {status.label}
                </label>
              ))}
            </div>
          </div>

          {noShow && (
            <p className="classes__hint">El no show reportado se paga: cuenta como sesión igual que una clase dada.</p>
          )}

          <div className="classes__fields">
            <label className="classes__field classes__field--date">
              Fecha
              <input type="date" value={form.date} onChange={field('date')} required />
            </label>
            <label className="classes__field">
              Hora
              <select value={form.time} onChange={field('time')}>
                <option value="">Sin hora</option>
                {timeOptions(form.time).map((time) => (
                  <option key={time} value={time}>{formatTime(time)}</option>
                ))}
              </select>
            </label>
            <label className="classes__field">
              Duración
              <select value={form.minutes} onChange={field('minutes')}>
                {durationOptions(form.minutes).map((minutes) => (
                  <option key={minutes} value={minutes}>{formatDuration(minutes)}</option>
                ))}
              </select>
            </label>
            <label className="classes__field">
              Estudiantes
              <input type="number" min="1" max="50" value={form.students} onChange={field('students')} required />
            </label>
            <label className="classes__field" title="Sesiones que cuentan para el pago">
              Sesiones
              <input type="number" min="0.5" step="0.5" value={form.sessions} onChange={field('sessions')} required />
            </label>
            <label className="classes__field classes__field--who">
              Quiénes (opcional)
              <input value={form.who} onChange={field('who')} placeholder="Sara, Luz, Brayan, Bella" />
            </label>
            <label className="classes__field classes__field--note">
              Nota (tema, tarea, qué repasar)
              <input maxLength={500} value={form.note} onChange={field('note')} />
            </label>
            <button type="submit" className="tutoring__primary classes__save">
              {noShow ? 'Guardar no show' : 'Guardar clase'}
            </button>
          </div>

          {message && <p role="alert" className="tutoring__error">{message}</p>}
        </form>

        <aside className="classes__panel classes__side">
          <h2>Avance del plan</h2>
          <ul className="classes__plans">
            {planProgress(totals.sessions).map((plan) => (
              <li key={plan.id}>
                <div className="classes__plan-row">
                  <span>{plan.label}</span>
                  <span className="classes__muted">
                    {plan.left === 0 ? 'completo' : `${totals.sessions} de ${plan.sessions} · faltan ${plan.left}`}
                  </span>
                </div>
                <div
                  className="classes__bar"
                  role="progressbar"
                  aria-label={`${plan.label}: ${totals.sessions} de ${plan.sessions}`}
                  aria-valuemin={0}
                  aria-valuemax={plan.sessions}
                  aria-valuenow={Math.min(totals.sessions, plan.sessions)}
                >
                  <span style={{ width: `${plan.fraction * 100}%` }} />
                </div>
                <span className="classes__muted">{formatMoney(plan.pay)}</span>
              </li>
            ))}
          </ul>

          <label className="classes__field classes__rate">
            COP por sesión
            <input type="number" min="0" step="0.01" defaultValue={rate} onBlur={handleRate} />
          </label>
          <p className="classes__muted">437.700 ÷ 31 = 14.119,35. El part time duplica las sesiones.</p>
          <p className="classes__all">
            En total: <strong>{allTotals.sessions}</strong> sesiones en {allTotals.days} días · <strong>{formatMoney(allTotals.earned)}</strong>
          </p>
        </aside>
      </div>

      <section className="classes__panel classes__history" aria-labelledby="classes-history-title">
        <h2 id="classes-history-title">Clases de {formatMonth(month)}</h2>
        {!monthGroup && <p className="classes__muted">No hay clases registradas en este mes.</p>}
        {monthGroup && (
          <ul className="classes__rows">
            {monthGroup.entries.map((entry) => (
              <li key={entry.id} className={isNoShow(entry) ? 'classes__row is-noshow' : 'classes__row'}>
                <span className="classes__date">{formatSessionDate(entry.date)}</span>
                <span className="classes__muted">{entry.time ? formatTime(entry.time) : 'sin hora'}</span>
                <span>
                  {isNoShow(entry) && <span className="classes__badge">No show</span>}
                  {entry.students} {entry.students === 1 ? 'estudiante' : 'estudiantes'} · {formatDuration(entry.minutes)}
                </span>
                <span className="classes__sessions">
                  {entry.sessions} {entry.sessions === 1 ? 'sesión' : 'sesiones'}
                </span>
                <button type="button" className="classes__remove" onClick={() => handleRemove(entry.id)}>
                  Quitar
                </button>
                {(entry.who || entry.note) && (
                  <span className="classes__detail">{[entry.who, entry.note].filter(Boolean).join(' · ')}</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  )
}

export default ClassesPage
