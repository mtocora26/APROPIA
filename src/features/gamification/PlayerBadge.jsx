/** La racha, la meta de hoy y los temas dominados, en la barra de arriba. */
function PlayerBadge({ stats }) {
  if (!stats) return null
  const { streak, done, goal, studiedToday, mastery } = stats

  return (
    <p className="player-badge">
      <span
        className={`player-badge__streak${studiedToday ? '' : ' player-badge__streak--pending'}`}
        aria-label={`Racha de ${streak} días`}
        title={studiedToday ? 'Racha asegurada hoy' : 'Cumple la meta de hoy para mantener la racha'}
      >
        <span className="label">Racha</span> {streak}
      </span>
      <span aria-label={`Hoy llevas ${done} de ${goal} actividades`}>
        <span className="label">Hoy</span> {Math.min(done, goal)}/{goal}
      </span>
      {mastery && (
        <span className="player-badge__level" aria-label={`${mastery.mastered} de ${mastery.topics} temas de Razonamiento Cuantitativo dominados`}>
          RC {mastery.mastered}/{mastery.topics}
        </span>
      )}
    </p>
  )
}

export default PlayerBadge
