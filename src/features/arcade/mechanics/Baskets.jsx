import AplikaIcon from '../../../ui/AplikaIcon.jsx'
import SpeakButton from '../../../ui/SpeakButton.jsx'
import Bi from '../../games/practice/Bi.jsx'
import PixelSprite from '../PixelSprite.jsx'
import { CROSS, STAR } from '../sprites.js'

/** The two baskets and their signs. THEN is always on the left, NOW on the right (keys 1 and 2). */
const SIGNS = {
  THEN: { en: 'past habit, not now', es: 'hábito pasado, ya no' },
  NOW: { en: 'normal for me', es: 'normal para mí' },
}

function basketState(option, { exercise, last, locked }) {
  if (last) {
    if (option === exercise.respuesta) return 'ok'
    if (option === last.chosen) return 'no'
    return 'off'
  }
  return option === locked ? 'locked' : 'wait'
}

/**
 * Mechanic 5, sort it: a card with a sentence and two baskets, THEN and NOW. The student says which basket;
 * the tutor picks it; Apo says why and the student says the whole sentence aloud.
 * "producir" has no baskets: the student changes the sentence (THEN to NOW or the other way) and the model appears.
 */
function Baskets({ exercise, options, last, locked, onChoose, lang }) {
  return (
    <div className="mech mech--baskets">
      <div className="mech__prompt">
        {exercise.imagen && <span className="px-frame"><AplikaIcon name={exercise.imagen} size={72} /></span>}
        <div className="card-pixel">
          <p className="mech__sentence">{exercise.frase}</p>
          {exercise.frase_es && <p className="mech__sentence-es" lang="es">{exercise.frase_es}</p>}
        </div>
      </div>
      {options ? (
        <ol className="baskets" style={{ '--n': options.length }}>
          {options.map((option, index) => {
            const state = basketState(option, { exercise, last, locked })
            const sign = SIGNS[option]
            return (
              <li key={option} className="basket" data-state={state}>
                <span className="basket__mark" aria-hidden="true">
                  {state === 'ok' && <PixelSprite rows={STAR} scale={4} />}
                  {state === 'no' && <PixelSprite rows={CROSS} scale={4} />}
                </span>
                <button type="button" className="basket__button" disabled={Boolean(last) || state === 'locked'} onClick={() => onChoose(option)}>
                  <span className="basket__sign">
                    <kbd>{index + 1}</kbd> <b>{option}</b>
                    {sign && <Bi en={sign.en} es={sign.es} />}
                  </span>
                  <span className="basket__body" aria-hidden="true" />
                </button>
              </li>
            )
          })}
        </ol>
      ) : (
        <div className="say-sign" data-open={last ? '' : undefined}>
          {last ? <p className="say-sign__model">{exercise.respuesta}</p> : <Bi en={exercise.instruccion?.en ?? 'Say it.'} es={exercise.instruccion?.es ?? 'Dilo.'} className="say-sign__ask" />}
        </div>
      )}
      {last && options && (
        <div className="say-aloud">
          <Bi en="Now say the whole sentence aloud." es="Ahora di la frase completa en voz alta." />
          <SpeakButton text={exercise.frase} lang={lang} label="Escuchar la frase" />
        </div>
      )}
    </div>
  )
}

export default Baskets
