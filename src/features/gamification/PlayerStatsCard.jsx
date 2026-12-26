import { Link } from 'react-router-dom'
import Meter from '../../ui/Meter.jsx'
import Panel from '../../ui/Panel.jsx'
import { SABER_ROUTE_PATH } from '../saber/paths.js'

/** La meta de hoy, la racha y lo dominado, en el inicio. */
function PlayerStatsCard({ stats }) {
  if (!stats) return null
  const { done, goal, mastery } = stats

  return (
    <Panel as="section" className="player-card" aria-label="Tu progreso">
      <div className="player-card__row">
        <span className="player-card__level">Hoy {Math.min(done, goal)}/{goal}</span>
        {mastery && (
          <Link to={SABER_ROUTE_PATH}>
            RC: {mastery.mastered} de {mastery.topics} temas dominados
          </Link>
        )}
      </div>
      <Meter value={done} max={goal} label={`${done} de ${goal} actividades de hoy`} />
      <p className="player-card__streak">{streakMessage(stats)}</p>
    </Panel>
  )
}

function streakMessage({ streak, studiedToday, done, goal }) {
  if (studiedToday) return `Racha de ${streak} ${streak === 1 ? 'día' : 'días'}. Hoy ya cumpliste.`
  const missing = goal - done
  if (streak === 0) return `Te faltan ${missing} para empezar una racha.`
  return `Racha de ${streak} ${streak === 1 ? 'día' : 'días'}. Te faltan ${missing} hoy para no perderla.`
}

export default PlayerStatsCard
