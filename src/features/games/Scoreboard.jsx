/** Editable teams with +/- points. Lives above every game so the score survives tab changes. */
function Scoreboard({ teams, onRename, onPoint, onCount }) {
  return (
    <section className="games-score" aria-label="Marcador">
      <ul className="games-score__teams">
        {teams.map((team, index) => (
          <li key={index} className={`games-team games-team--${index}`}>
            <input
              className="field games-team__name"
              value={team.name}
              maxLength={14}
              aria-label={`Nombre del equipo ${index + 1}`}
              onChange={(event) => onRename(index, event.target.value)}
            />
            <button type="button" className="games-team__pm" aria-label={`Quitar un punto a ${team.name}`} onClick={() => onPoint(index, -1)}>−</button>
            <output className="games-team__pts" aria-label={`Puntos de ${team.name}`}>{team.score}</output>
            <button type="button" className="games-team__pm" aria-label={`Sumar un punto a ${team.name}`} onClick={() => onPoint(index, 1)}>+</button>
          </li>
        ))}
      </ul>
      <div className="games-score__count" role="group" aria-label="Número de equipos">
        {[2, 3].map((count) => (
          <button
            key={count}
            type="button"
            className="games-chip"
            aria-pressed={teams.length === count}
            onClick={() => onCount(count)}
          >
            {count} equipos
          </button>
        ))}
      </div>
    </section>
  )
}

export default Scoreboard
