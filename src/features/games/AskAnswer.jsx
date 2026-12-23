import { useState } from 'react'
import { QUESTIONS } from './gamesData.js'

function pickPair(players) {
  const asker = Math.floor(Math.random() * players.length)
  let answerer = Math.floor(Math.random() * players.length)
  while (players.length > 1 && answerer === asker) answerer = Math.floor(Math.random() * players.length)
  return { asker: players[asker], answerer: players[answerer] }
}

/** A random student asks a random classmate a routine question; the answer starter is the safety net. */
function AskAnswer({ players }) {
  const [round, setRound] = useState(null)
  const [help, setHelp] = useState(false)
  const [asked, setAsked] = useState(0)

  function next() {
    const card = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)]
    setRound({ ...pickPair(players), ...card })
    setHelp(false)
    setAsked((n) => n + 1)
  }

  return (
    <div className="games-stage games-stage--col">
      <p className="games-lead">Se hacen la pregunta entre ellos, sin leerla de la pantalla si pueden.</p>

      {round ? (
        <div className="games-result" aria-live="polite">
          <p className="games-turn games-turn--0">{round.asker} pregunta → {round.answerer} responde</p>
          <p className="games-big">{round.q}</p>
          {help ? (
            <p className="games-say games-say--good">{round.starter}</p>
          ) : (
            <button type="button" className="btn-secondary" onClick={() => setHelp(true)}>Dar pista para responder</button>
          )}
        </div>
      ) : (
        <p className="games-say">Pulsa “Nueva pregunta” para elegir la primera pareja.</p>
      )}

      <div className="games-row">
        <button type="button" className="btn-primary" onClick={next}>{round ? 'Nueva pregunta' : 'Empezar'}</button>
        <span className="games-count">Preguntas: {asked}</span>
      </div>
    </div>
  )
}

export default AskAnswer
