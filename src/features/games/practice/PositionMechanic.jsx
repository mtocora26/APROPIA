import { insertions, words } from '../../../core/games/question.js'

/** A sentence without its adverb: tap the gap where the adverb goes. */
function PositionMechanic({ question, locked, chosen, onAnswer }) {
  const adverb = question.opciones[0]
  const list = words(question.enunciado)
  const options = insertions(question.enunciado, adverb)

  return (
    <div className="games-stage games-stage--col">
      <p className="games-lead">Toca el hueco donde va <b className="practice-adverb">{adverb}</b></p>
      <div className="practice-sentence" role="group" aria-label="Frase">
        {list.map((word, i) => {
          const state = !locked ? undefined : options[i] === question.respuesta ? 'ok' : options[i] === chosen ? 'no' : undefined
          return (
            <span key={`${word}-${i}`} className="practice-sentence__part">
              <span className="practice-sentence__word">{word}</span>
              <button
                type="button"
                className="practice-gap"
                data-state={state}
                disabled={locked}
                aria-label={`Poner ${adverb} después de ${word}`}
                onClick={() => onAnswer(options[i])}
              >
                {state ? adverb : '+'}
              </button>
            </span>
          )
        })}
      </div>
    </div>
  )
}

export default PositionMechanic
