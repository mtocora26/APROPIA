import { useState } from 'react'
import AplikaIcon from '../../../ui/AplikaIcon.jsx'
import SpeakButton from '../../../ui/SpeakButton.jsx'
import Bi from '../../games/practice/Bi.jsx'

const SPOKES = 8

/**
 * Mechanic "ruleta": a pixel wheel spins and stops on the question (the engine has already picked it, without
 * repeating). The student reads it aloud and answers; the tutor picks the option or, in "producir", marks it.
 */
function Wheel({ exercise, options, last, locked, onChoose, lang }) {
  // The wheel stops at a different angle every question; steps() keeps it looking 8-bit.
  const [stop] = useState(() => 1080 + Math.floor(Math.random() * SPOKES) * (360 / SPOKES))
  const said = last ? (last.ok ? last.chosen : exercise.respuesta) : null
  return (
    <div className="mech mech--wheel">
      <div className="wheel">
        <div className="wheel__disc" style={{ '--stop': `${stop}deg` }} aria-hidden="true" />
        <div className="wheel__pin" aria-hidden="true" />
      </div>
      <div className="wheel__card px-box">
        <div className="wheel__question">
          {exercise.imagen && <AplikaIcon name={exercise.imagen} size={56} />}
          <div>
            <p className="mech__sentence">{exercise.frase}</p>
            {exercise.frase_es && <p className="mech__sentence-es" lang="es">{exercise.frase_es}</p>}
          </div>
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
        {!options && said && <p className="mech__sentence wheel__model">{said}</p>}
        {last && (
          <div className="say-aloud">
            <Bi en="Now say it aloud." es="Ahora dilo en voz alta." />
            <SpeakButton text={exercise.respuesta} lang={lang} label="Escuchar la respuesta" />
          </div>
        )}
      </div>
    </div>
  )
}

export default Wheel
