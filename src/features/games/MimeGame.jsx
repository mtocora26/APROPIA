import { useState } from 'react'
import ClockFace from './ClockFace.jsx'
import { digital, numericPhrase, routineAnswer } from './clockLogic.js'
import { MIME_CARDS } from './gamesData.js'
import { useCountdown } from './useCountdown.js'

const SECONDS = 45

function draw(previous) {
  let card = MIME_CARDS[Math.floor(Math.random() * MIME_CARDS.length)]
  while (card === previous && MIME_CARDS.length > 1) card = MIME_CARDS[Math.floor(Math.random() * MIME_CARDS.length)]
  return card
}

/**
 * One student mimes a routine activity; everyone else guesses with
 * "Do you ... at ...?". The card stays hidden until the tutor flips it,
 * so it is safe to share the screen.
 */
function MimeGame({ players, teams, onPoint }) {
  const [card, setCard] = useState(null)
  const [mimer, setMimer] = useState(null)
  const [peek, setPeek] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const timer = useCountdown(SECONDS)

  function next() {
    setCard((current) => draw(current))
    setMimer(players[Math.floor(Math.random() * players.length)])
    setPeek(false)
    setRevealed(false)
    timer.reset()
  }

  return (
    <div className="games-stage">
      <div className="games-side">
        <p className="games-lead">
          Uno actúa la actividad sin hablar. Los demás adivinan preguntando: <b>“Do you ... at ...?”</b>
        </p>

        <p className="games-turn games-turn--0" aria-live="polite">{mimer ? `Actúa: ${mimer}` : 'Saca una carta'}</p>

        <div className="games-timer" aria-hidden="true"><i style={{ width: `${timer.left * 100}%` }} /></div>
        <div className="games-row">
          <button type="button" className="btn-primary" onClick={next}>{card ? 'Otra carta' : 'Sacar carta'}</button>
          <button type="button" className="btn-secondary" disabled={!card} onClick={timer.start}>Empezar {SECONDS} s</button>
          {timer.finished && <span className="games-say" role="status">Time!</span>}
        </div>

        {card && (
          <div className="games-result">
            <p className="games-lead">Solo para quien actúa:</p>
            <p className={`games-big${peek || revealed ? '' : ' games-blur'}`} aria-hidden={!(peek || revealed) || undefined}>
              {card.verb}
            </p>
            <div className="games-row">
              <button type="button" className="btn-secondary" aria-pressed={peek} onClick={() => setPeek((v) => !v)}>
                {peek ? 'Ocultar carta' : 'Ver carta (solo quien actúa)'}
              </button>
              <button type="button" className="btn-secondary" aria-pressed={revealed} onClick={() => setRevealed(true)}>Revelar a todos</button>
            </div>
            {revealed && (
              <p className="games-say games-say--good">
                {routineAnswer(card.verb, card.time.h, card.time.m)}
                <span className="games-say games-say--alt"> {digital(card.time.h, card.time.m)} · {numericPhrase(card.time.h, card.time.m)}</span>
              </p>
            )}
          </div>
        )}

        <div className="games-row">
          {teams.map((team, index) => (
            <button key={index} type="button" className="btn-secondary" onClick={() => onPoint(index, 1)}>
              +1 {team.name}
            </button>
          ))}
        </div>
      </div>

      {card && revealed && (
        <div className="games-clockbox games-clockbox--small">
          <ClockFace h={card.time.h} m={card.time.m} />
        </div>
      )}
    </div>
  )
}

export default MimeGame
