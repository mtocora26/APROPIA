import { useMemo } from 'react'
import { SABER } from '../../content/saber/index.js'
import { summarizeSession } from '../../core/saber/stats.js'
import Panel from '../../ui/Panel.jsx'
import { formatPercent, formatSeconds, MODE_LABELS } from './format.js'
import { saberRepository } from './repository.js'

/** Historial: precisión y velocidad por módulo, estado del repaso y últimas sesiones. */
function SaberProgress() {
  const data = useMemo(() => {
    try {
      const sessions = saberRepository.getSessions()
      const byModule = {}
      for (const session of sessions) {
        for (const a of session.answers) {
          if (a.correct == null) continue
          const m = (byModule[a.module] ??= { total: 0, correct: 0, ms: 0 })
          m.total += 1
          m.correct += a.correct ? 1 : 0
          m.ms += a.timeMs
        }
      }
      return { sessions, byModule, boxes: saberRepository.boxSummary(), error: null }
    } catch (error) {
      return { sessions: [], byModule: {}, boxes: null, error: error.message }
    }
  }, [])

  if (data.error) return <p role="alert">{data.error}</p>
  if (!data.sessions.length) return <p>Aún no hay sesiones. Haz una práctica y aquí verás tu avance.</p>

  return (
    <div className="saber-progress">
      <Panel className="saber-block">
        <h3>Por módulo (todo el historial)</h3>
        <table className="saber-grid">
          <thead><tr><th>Módulo</th><th>Respondidas</th><th>Precisión</th><th>Tiempo medio</th><th>Objetivo</th></tr></thead>
          <tbody>
            {Object.entries(data.byModule).map(([id, m]) => (
              <tr key={id}>
                <td>{SABER.getModule(id)?.name ?? id}</td>
                <td>{m.total}</td>
                <td>{formatPercent(m.correct / m.total)}</td>
                <td>{formatSeconds(m.ms / m.total)}</td>
                <td>{SABER.getModule(id)?.targetSeconds ? `${SABER.getModule(id).targetSeconds} s` : '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>

      {data.boxes && data.boxes.total > 0 && (
        <Panel className="saber-block">
          <h3>Repaso espaciado</h3>
          <p>{data.boxes.total} preguntas en seguimiento, {data.boxes.dueNow} pendientes ahora.</p>
          <ul className="saber-classes">
            {data.boxes.byBox.map((n, i) => <li key={i}><b>{n}</b> en la caja {i + 1}{i === data.boxes.byBox.length - 1 ? ' (consolidadas)' : ''}</li>)}
          </ul>
        </Panel>
      )}

      <Panel className="saber-block">
        <h3>Últimas sesiones</h3>
        <ol className="saber-review">
          {[...data.sessions].reverse().slice(0, 15).map((s) => {
            const sum = summarizeSession(s)
            return (
              <li key={s.id}>
                <b>{MODE_LABELS[s.mode] ?? s.mode}</b> {s.areaFilter ?? s.moduleFilter ?? ''} ·{' '}
                {new Date(s.startedAt).toLocaleDateString('es', { day: 'numeric', month: 'short' })} · {formatPercent(sum.overall.accuracy)} ({sum.overall.correct}/{sum.total}) · {formatSeconds(sum.overall.avgMs)} por pregunta
              </li>
            )
          })}
        </ol>
      </Panel>
    </div>
  )
}

export default SaberProgress
