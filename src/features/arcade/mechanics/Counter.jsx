import SpeakButton from '../../../ui/SpeakButton.jsx'
import Bi from '../../games/practice/Bi.jsx'
import PixelSprite from '../PixelSprite.jsx'
import { CUSTOMER } from '../sprites.js'

/** Mechanic 2, shop or restaurant counter: a pixel customer says something; choose the answer, then say it aloud. */
function Counter({ exercise, options, last, locked, onChoose, lang }) {
  const said = last ? (last.ok ? last.chosen : exercise.respuesta) : null
  return (
    <div className="mech mech--counter">
      <div className="counter">
        <div className="counter__customer">
          <PixelSprite rows={CUSTOMER} scale={7} className="counter__sprite" />
          <div className="bubble bubble--left">
            <p className="mech__sentence">{exercise.frase}</p>
            {exercise.frase_es && <p className="mech__sentence-es" lang="es">{exercise.frase_es}</p>}
          </div>
        </div>
        <div className="counter__you">
          <div className="bubble bubble--right" data-empty={said ? undefined : ''}>
            {said ? <p className="mech__sentence">{said}</p> : <p className="mech__sentence" aria-label="Esperando respuesta">…</p>}
          </div>
          <span className="counter__tag"><Bi en="You" es="Tú" /></span>
        </div>
        <div className="counter__desk" aria-hidden="true" />
      </div>
      {options && (
        <ol className="choices">
          {options.map((option, index) => {
            const state = last ? (option === exercise.respuesta ? 'ok' : option === last.chosen ? 'no' : undefined) : option === locked ? 'locked' : undefined
            return (
              <li key={option}>
                <button type="button" className="choice" data-state={state} disabled={Boolean(last) || state === 'locked'} onClick={() => onChoose(option)}>
                  <kbd>{index + 1}</kbd> {option}
                </button>
              </li>
            )
          })}
        </ol>
      )}
      {last && (
        <div className="say-aloud">
          <Bi en="Now say it aloud." es="Ahora dilo en voz alta." />
          <SpeakButton text={exercise.respuesta} lang={lang} label="Escuchar la respuesta" />
        </div>
      )}
    </div>
  )
}

export default Counter
