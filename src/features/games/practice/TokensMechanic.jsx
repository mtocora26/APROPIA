import { useState } from 'react'
import { shuffle } from '../../../core/games/session.js'
import Bi from './Bi.jsx'

/** Shuffled tokens, re-shuffled a few times so they do not start in the solved order. */
function startingBank(question) {
  let tokens = shuffle(question.opciones)
  for (let i = 0; i < 10 && tokens.join(' ').startsWith(question.respuesta); i += 1) tokens = shuffle(question.opciones)
  return tokens
}

/** Loose words to put in order; one of them does not belong. */
function TokensMechanic({ question, locked, bilingual, onAnswer }) {
  const [bank, setBank] = useState(() => startingBank(question))
  const [placed, setPlaced] = useState([])

  function place(word, at) {
    setBank((all) => all.filter((_, i) => i !== at))
    setPlaced((all) => [...all, word])
  }
  function unplace(word, at) {
    setPlaced((all) => all.filter((_, i) => i !== at))
    setBank((all) => [...all, word])
  }

  return (
    <div className="games-stage games-stage--col">
      <p className="games-lead">{question.enunciado}</p>
      {question.enunciado_es && <p className="practice-prompt-es" lang="es">{question.enunciado_es}</p>}
      <div className="games-line" aria-label="Tu frase">
        {placed.map((word, i) => (
          <button key={`${word}-${i}`} type="button" className="games-word" disabled={locked} onClick={() => unplace(word, i)}>{word}</button>
        ))}
      </div>
      <div className="games-bank" aria-label="Fichas">
        {bank.map((word, i) => (
          <button key={`${word}-${i}`} type="button" className="games-word" disabled={locked} onClick={() => place(word, i)}>{word}</button>
        ))}
      </div>
      <div className="games-row">
        <button type="button" className="btn-primary" disabled={locked || placed.length < 2} onClick={() => onAnswer(placed.join(' '))}>{bilingual ? <Bi en="Check" es="Revisar" /> : 'Revisar'}</button>
        <button type="button" className="btn-secondary" disabled={locked || placed.length === 0} onClick={() => { setBank((all) => [...all, ...placed]); setPlaced([]) }}>{bilingual ? <Bi en="Clear" es="Borrar" /> : 'Borrar'}</button>
      </div>
    </div>
  )
}

export default TokensMechanic
