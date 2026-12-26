import { useState } from 'react'
import { recordActivity } from '../../core/gamification/activity.js'
import { pickExercises } from '../../core/saber/writing.js'
import Panel from '../../ui/Panel.jsx'

const LETTERS = ['A', 'B', 'C', 'D']

/** Ejercicios cortos de una etapa. Cada respuesta suma a la meta del día, como una pregunta. */
function WritingQuiz({ stageId, seen, onAnswered, onDone }) {
  const [round, setRound] = useState(() => pickExercises(stageId, seen))
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [hits, setHits] = useState(0)
  const exercise = round[index]

  function choose(option) {
    setPicked(option)
    if (option === exercise.answer) setHits((n) => n + 1)
    recordActivity(1)
    onAnswered(exercise.id)
  }

  function next() {
    setPicked(null)
    setIndex(index + 1)
    if (index === round.length - 1) onDone()
  }

  function again() {
    setRound(pickExercises(stageId, seen))
    setIndex(0)
    setHits(0)
  }

  if (!exercise) {
    return (
      <Panel className="saber-block">
        <h3>Ejercicios</h3>
        <p role="status">{hits} de {round.length} bien.</p>
        <button type="button" className="btn-secondary" onClick={again}>Otros ejercicios</button>
      </Panel>
    )
  }

  const right = picked === exercise.answer
  return (
    <Panel className="saber-block saber-stack">
      <h3>Ejercicio {index + 1} de {round.length}</h3>
      {exercise.context && <p className="saber-context">{exercise.context}</p>}
      {exercise.text && <blockquote className="saber-quote">{exercise.text}</blockquote>}
      <p className="saber-question__prompt">{exercise.ask}</p>
      <ol className="saber-options">
        {exercise.order.map((option, i) => {
          const correct = picked !== null && option === exercise.answer
          const wrong = picked === option && !correct
          return (
            <li key={option}>
              <button
                type="button"
                className={`saber-option${correct ? ' saber-option--correct' : ''}${wrong ? ' saber-option--wrong' : ''}`}
                disabled={picked !== null}
                onClick={() => choose(option)}
              >
                <b>{LETTERS[i]}</b>
                <span>{exercise.options[option]}</span>
                {correct && <em className="saber-option__tag saber-option__tag--ok">Correcta</em>}
                {wrong && <em className="saber-option__tag saber-option__tag--bad">Tu respuesta</em>}
              </button>
            </li>
          )
        })}
      </ol>
      {picked !== null && (
        <div className="saber-feedback" role="status">
          <p className={`state ${right ? 'state--dominio' : 'state--refuerzo'}`}>{right ? 'Correcta' : 'Incorrecta'}</p>
          <p className="saber-feedback__why">{exercise.why}</p>
          <button type="button" className="btn-primary" onClick={next} autoFocus>{index === round.length - 1 ? 'Terminar' : 'Siguiente'}</button>
        </div>
      )}
    </Panel>
  )
}

export default WritingQuiz
