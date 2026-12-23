import { useState } from 'react'

/** The student writes a clue for a food; the tutor guesses. Nothing is scored. */
function OwnClue({ bank }) {
  const words = bank.map((question) => question.respuesta)
  const [index, setIndex] = useState(() => Math.floor(Math.random() * words.length))
  const [clue, setClue] = useState('')
  const [shown, setShown] = useState(false)
  const [revealed, setRevealed] = useState(false)

  function another() {
    setIndex((i) => (i + 1) % words.length)
    setClue('')
    setShown(false)
    setRevealed(false)
  }

  return (
    <div className="games-stage games-stage--col">
      <p className="games-lead">El estudiante escribe una pista en inglés para esta comida. Tú adivinas.</p>
      <p className="practice-secret"><span>Solo el estudiante:</span> {revealed || !shown ? words[index] : '•••'}</p>
      <textarea className="field practice-clue" rows={2} value={clue} onChange={(event) => setClue(event.target.value)} placeholder="It is … You …" aria-label="Pista" />
      {shown && <p className="practice-prompt">{clue || '…'}</p>}
      <div className="games-row">
        <button type="button" className="btn-primary" disabled={!clue.trim()} onClick={() => setShown(true)}>Mostrar a la clase</button>
        <button type="button" className="btn-secondary" disabled={!shown} onClick={() => setRevealed(true)}>Revelar respuesta</button>
        <button type="button" className="btn-secondary" onClick={another}>Otra comida</button>
      </div>
    </div>
  )
}

export default OwnClue
