import { useState } from 'react'
import ClockFace from './ClockFace.jsx'
import { LevelPicker } from './ClockLab.jsx'
import { digital, randomTime, spokenPhrase } from './clockLogic.js'
import { useCountdown } from './useCountdown.js'

const SECONDS = 15

/** Teams take turns: the clock appears, they have 15 seconds, the tutor reveals and awards the point. */
function TeamChallenge({ teams, onPoint }) {
  const [time, setTime] = useState(() => randomTime(2))
  const [turn, setTurn] = useState(0)
  const [level, setLevel] = useState(2)
  const [shown, setShown] = useState(false)
  const timer = useCountdown(SECONDS)
  const team = teams[turn % teams.length]

  function next(nextLevel = level, advanceTurn = true) {
    setTime((current) => randomTime(nextLevel, current))
    if (advanceTurn) setTurn((current) => (current + 1) % teams.length)
    setShown(false)
    timer.reset()
  }

  return (
    <div className="games-stage">
      <div className="games-clockbox">
        <ClockFace h={time.h} m={time.m} />
      </div>

      <div className="games-side">
        <p className="games-lead">What time is it? Tienen {SECONDS} segundos.</p>
        <p className={`games-turn games-turn--${turn % teams.length}`}>Turno: {team.name}</p>

        <div className="games-timer" aria-hidden="true">
          <i style={{ width: `${timer.left * 100}%` }} />
        </div>
        <div className="games-row">
          <button type="button" className="btn-primary" onClick={timer.start}>Empezar {SECONDS} s</button>
          {timer.finished && <span className="games-say" role="status">Time!</span>}
        </div>

        <div className={shown ? undefined : 'games-blur'} aria-hidden={!shown || undefined}>
          <p className="games-digital">{digital(time.h, time.m)}</p>
          <p className="games-say">It’s {spokenPhrase(time.h, time.m)}.</p>
        </div>

        <div className="games-row">
          <button type="button" className="btn-secondary" aria-pressed={shown} onClick={() => setShown((v) => !v)}>
            {shown ? 'Ocultar respuesta' : 'Mostrar respuesta'}
          </button>
          <button type="button" className="btn-primary" onClick={() => { onPoint(turn % teams.length, 1); next() }}>
            ¡Correcto! +1 {team.name}
          </button>
          <button type="button" className="btn-secondary" onClick={() => next()}>Falló · siguiente equipo</button>
        </div>

        <LevelPicker level={level} onChange={(value) => { setLevel(value); next(value, false) }} />
      </div>
    </div>
  )
}

export default TeamChallenge
