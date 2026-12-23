import { useState } from 'react'
import { pairsAnswer } from '../../../core/games/question.js'
import { shuffle } from '../../../core/games/session.js'
import AplikaIcon from '../../../ui/AplikaIcon.jsx'
import Bi from './Bi.jsx'

/** Starting order of the endings: shuffled, and never the solved order. */
function startingEndings(pares) {
  const solved = pares.map((pair) => pair.der).join('|')
  let endings = shuffle(pares.map((pair) => pair.der))
  for (let i = 0; i < 10 && endings.join('|') === solved; i += 1) endings = shuffle(pares.map((pair) => pair.der))
  return endings
}

/** Several ideas and several endings: tap an idea, then its ending. The answer is right when every pair is. */
function PairsMechanic({ question, locked, onAnswer }) {
  const { pares } = question
  const [endings] = useState(() => startingEndings(pares))
  const [match, setMatch] = useState({}) // izq -> der
  const [active, setActive] = useState(pares[0].izq)

  const used = new Set(Object.values(match))
  const free = endings.filter((ending) => !used.has(ending))
  const done = pares.every((pair) => match[pair.izq])

  function pickIdea(izq) {
    if (locked) return
    if (match[izq]) {
      setMatch(Object.fromEntries(Object.entries(match).filter(([key]) => key !== izq)))
    }
    setActive(izq)
  }

  function pickEnding(der) {
    if (locked || !active) return
    const next = { ...match, [active]: der }
    setMatch(next)
    setActive(pares.find((pair) => !next[pair.izq])?.izq ?? null)
  }

  function clear() {
    setMatch({})
    setActive(pares[0].izq)
  }

  return (
    <div className="games-stage games-stage--col">
      <div className="practice-ask">
        {question.imagen && <AplikaIcon name={question.imagen} size={112} className="practice-ask__icon" />}
        <p className="practice-prompt">{question.enunciado}</p>
        {question.enunciado_es && <p className="practice-prompt-es" lang="es">{question.enunciado_es}</p>}
      </div>
      <ul className="practice-pairs" aria-label="Ideas">
        {pares.map((pair, index) => {
          const state = !locked ? undefined : match[pair.izq] === pair.der ? 'ok' : 'no'
          return (
            <li key={pair.izq}>
              <button
                type="button"
                className="practice-option practice-pair"
                data-state={state}
                data-active={!locked && active === pair.izq ? '' : undefined}
                aria-pressed={!locked && active === pair.izq}
                disabled={locked}
                style={{ '--i': index }}
                onClick={() => pickIdea(pair.izq)}
              >
                <span>{pair.izq}</span>
                <span className="practice-pair__end">{match[pair.izq] ?? '…'}</span>
                {locked && state === 'no' && <span className="practice-pair__right">{pair.der}</span>}
              </button>
            </li>
          )
        })}
      </ul>
      <div className="practice-options" role="group" aria-label="Endings">
        {free.map((ending, index) => (
          <button key={ending} type="button" className="practice-option" disabled={locked || !active} style={{ '--i': index }} onClick={() => pickEnding(ending)}>{ending}</button>
        ))}
      </div>
      <div className="games-row">
        <button type="button" className="btn-primary" disabled={locked || !done} onClick={() => onAnswer(pairsAnswer(pares.map((pair) => ({ izq: pair.izq, der: match[pair.izq] }))))}><Bi en="Check" es="Revisar" /></button>
        <button type="button" className="btn-secondary" disabled={locked || Object.keys(match).length === 0} onClick={clear}><Bi en="Clear" es="Borrar" /></button>
      </div>
    </div>
  )
}

export default PairsMechanic
