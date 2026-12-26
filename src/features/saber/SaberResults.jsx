import { SABER } from '../../content/saber/index.js'
import { computeTrend, summarizeSession } from '../../core/saber/stats.js'
import Meter from '../../ui/Meter.jsx'
import Panel from '../../ui/Panel.jsx'
import { formatClock, formatPercent, formatSeconds, MODE_LABELS } from './format.js'

const CLASS_LABELS = {
  'rapida-correcta': ['Dominio', 'rápida y correcta', 'dominio'],
  'rapida-incorrecta': ['Afán', 'rápida e incorrecta', 'refuerzo'],
  'lenta-correcta': ['Fluidez', 'lenta y correcta', 'proceso'],
  'lenta-incorrecta': ['Prioridad', 'lenta e incorrecta', 'refuerzo'],
}

/** Resultado de una sesión: precisión, velocidad, desglose, consejos y las preguntas falladas con su porqué. */
function SaberResults({ session, previousSessions, goalMet, streak, onAgain, onHome }) {
  const summary = summarizeSession(session)
  const trend = computeTrend(summary, previousSessions)
  const wrong = session.answers.filter((a) => a.correct === false || a.dontKnow)
  const totalMs = session.endedAt - session.startedAt

  if (summary.total === 0 && summary.dontKnow === 0) {
    return (
      <section className="saber-results">
        <h1 className="saber-title">Sin respuestas</h1>
        <p>Cerraste la sesión sin responder nada, así que no se guardó.</p>
        <div className="saber-actions">
          <button type="button" className="btn-primary" onClick={onHome}>Volver</button>
        </div>
      </section>
    )
  }

  return (
    <section className="saber-results" aria-label="Resultados">
      <div>
        <p className="saber-label">{MODE_LABELS[session.mode]}</p>
        <h2 className="saber-title">Resul<mark>tados</mark></h2>
      </div>

      {goalMet && session.mode === 'today' && (
        <p className="saber-goal-met state state--dominio" role="status">
          Meta de hoy cumplida · racha de {streak} {streak === 1 ? 'día' : 'días'}
        </p>
      )}

      <Panel featured className="saber-hero">
        <p className="saber-hero__big">{formatPercent(summary.overall.accuracy)}</p>
        <div className="saber-hero__meter">
          <Meter value={summary.overall.correct} max={summary.total} label={`${summary.overall.correct} de ${summary.total} correctas`} />
          <p>{summary.overall.correct} de {summary.total} correctas</p>
        </div>
      </Panel>

      <dl className="saber-stats">
        <div><dt>Tiempo medio</dt><dd>{formatSeconds(summary.overall.avgMs)}</dd><small>mediana {formatSeconds(summary.overall.medianMs)}</small></div>
        <div><dt>Duración</dt><dd>{formatClock(totalMs)}</dd>{summary.dontKnow > 0 && <small>{summary.dontKnow} «no lo sé»</small>}</div>
        {trend && (
          <div>
            <dt>Frente a antes</dt>
            <dd>{trend.deltaMs <= 0 ? '−' : '+'}{formatSeconds(Math.abs(trend.deltaMs))}</dd>
            <small>{trend.deltaMs <= 0 ? 'más rápido por pregunta' : 'más lento por pregunta'}</small>
          </div>
        )}
      </dl>

      {summary.tips.length > 0 && (
        <Panel className="saber-block">
          <h3>Qué mejorar</h3>
          <ul>{summary.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
        </Panel>
      )}

      <Panel className="saber-block">
        <h3>Rapidez y acierto</h3>
        <ul className="saber-classes">
          {Object.entries(summary.overall.classifications).map(([key, n]) => {
            const [word, text, state] = CLASS_LABELS[key]
            return (
              <li key={key}>
                <b>{n}</b>
                <span className={`state state--${state}`}>{word}</span>
                <small>{text}</small>
              </li>
            )
          })}
        </ul>
      </Panel>

      <Panel className="saber-block">
        <h3>Por módulo</h3>
        {Object.entries(summary.byModule).map(([moduleId, m]) => (
          <details key={moduleId} className="saber-detail" open={Object.keys(summary.byModule).length === 1}>
            <summary>
              <span>{SABER.getModule(moduleId)?.name ?? moduleId}</span>
              <b>{formatPercent(m.accuracy)}</b>
              <small>{m.correct}/{m.total} · {formatSeconds(m.avgMs)}</small>
            </summary>
            <ul>
              {Object.entries(m.byCompetencia).map(([comp, c]) => (
                <li key={comp}>{comp}: {formatPercent(c.accuracy)} ({c.correct}/{c.total})</li>
              ))}
            </ul>
          </details>
        ))}
      </Panel>

      {wrong.length > 0 && (
        <Panel className="saber-block">
          <h3>Para repasar ({wrong.length})</h3>
          <ol className="saber-review">
            {wrong.map((answer) => {
              const q = SABER.getQuestion(answer.questionId)
              if (!q) return null
              const why = SABER.explanationFor(q)
              const chosen = q.options.find((o) => o.key === answer.selectedOption)
              const right = q.options.find((o) => o.key === q.correctOption)
              return (
                <li key={answer.questionId + answer.answeredAt}>
                  <p className="saber-review__prompt">{q.prompt}</p>
                  <p><span className="state state--refuerzo">Tu respuesta</span> {chosen ? `${chosen.key}. ${chosen.text}` : 'No lo sé'}</p>
                  <p><span className="state state--dominio">Correcta</span> {right ? `${right.key}. ${right.text}` : q.correctOption}</p>
                  {why && <p className="saber-feedback__why">{why}</p>}
                </li>
              )
            })}
          </ol>
        </Panel>
      )}

      <div className="saber-actions">
        {onAgain && <button type="button" className="btn-primary" onClick={onAgain}>Otra sesión igual</button>}
        <button type="button" className="btn-secondary" onClick={onHome}>Volver al inicio</button>
      </div>
    </section>
  )
}

export default SaberResults
