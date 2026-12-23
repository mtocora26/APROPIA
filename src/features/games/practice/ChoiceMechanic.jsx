import { useState } from 'react'
import { optionsFor } from '../../../core/games/session.js'
import AplikaIcon from '../../../ui/AplikaIcon.jsx'

/**
 * "The assistant says: “Can I help you?”" → the lead text and the words said, shown in a speech bubble.
 * Only when someone says it (the lead ends with a colon): «Which letter sounds like “ai”?» stays as it is.
 */
function splitSpeech(text) {
  const match = /^(.*?:)\s*[“"]([^”"]+)[”"](.*)$/.exec(text)
  return match ? { lead: match[1].trim(), said: match[2].trim(), rest: match[3].trim() } : null
}

/** One prompt (with its picture, if any), several buttons. Used by "eleccion" and "unir" games. */
function ChoiceMechanic({ question, bank, options: planned, locked, chosen, onAnswer }) {
  // Frozen at mount: the order must not change when the round state moves on after answering.
  const [options] = useState(() => planned ?? optionsFor(question, bank))
  const speech = splitSpeech(question.enunciado)

  return (
    <div className="games-stage games-stage--col">
      <div className="practice-ask">
        {question.imagen && <AplikaIcon name={question.imagen} size={112} className="practice-ask__icon" />}
        {speech ? (
          <div className="practice-speech">
            {speech.lead && <p className="practice-prompt practice-prompt--lead">{speech.lead}</p>}
            <p className="practice-bubble">{speech.said}</p>
            {speech.rest && <p className="practice-prompt practice-prompt--lead">{speech.rest}</p>}
          </div>
        ) : (
          <p className="practice-prompt">{question.enunciado}</p>
        )}
        {question.enunciado_es && <p className="practice-prompt-es" lang="es">{question.enunciado_es}</p>}
      </div>
      {question.apoyo && <p className="practice-support">{question.apoyo}</p>}
      <div className="practice-options" role="group" aria-label="Opciones">
        {options.map((option, index) => {
          const state = !locked ? undefined : option === question.respuesta ? 'ok' : option === chosen ? 'no' : undefined
          return (
            <button
              key={option}
              type="button"
              className="practice-option"
              data-state={state}
              disabled={locked}
              style={{ '--i': index }}
              onClick={() => onAnswer(option)}
            >
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ChoiceMechanic
