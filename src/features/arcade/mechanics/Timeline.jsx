import AplikaIcon from '../../../ui/AplikaIcon.jsx'
import Bi from '../../games/practice/Bi.jsx'
import PixelSprite from '../PixelSprite.jsx'
import { CROSS, STAR } from '../sprites.js'

/** State of one stop: waiting, lit (right answer), crossed (wrong pick) or blocked by the hint. */
function stopState(option, { exercise, last, locked }) {
  if (last) {
    if (option === exercise.respuesta) return 'ok'
    if (option === last.chosen) return 'no'
    return 'off'
  }
  return option === locked ? 'locked' : 'wait'
}

/**
 * Mechanic 3, timeline: a track from PAST to NOW. Each option is a stop on the track;
 * the right stop lights up with a star, a wrong one gets a cross. Made for "then or up to now?" topics.
 */
function Timeline({ exercise, options, last, locked, onChoose }) {
  return (
    <div className="mech mech--timeline">
      <div className="mech__prompt">
        {exercise.imagen && <span className="px-frame"><AplikaIcon name={exercise.imagen} size={72} /></span>}
        <div>
          <p className="mech__sentence">{exercise.frase}</p>
          {exercise.frase_es && <p className="mech__sentence-es" lang="es">{exercise.frase_es}</p>}
        </div>
      </div>
      <div className="timeline">
        <div className="timeline__ends" aria-hidden="true">
          <span className="timeline__end">PAST</span>
          <span className="timeline__end timeline__end--now">NOW</span>
        </div>
        <div className="timeline__track" aria-hidden="true" />
        {options ? (
          <ol className="timeline__stops" style={{ '--n': options.length }}>
            {options.map((option, index) => {
              const state = stopState(option, { exercise, last, locked })
              return (
                <li key={option} className="timeline__stop" data-state={state} style={{ '--i': index }}>
                  <span className="timeline__pin" aria-hidden="true">
                    {state === 'ok' && <PixelSprite rows={STAR} scale={4} />}
                    {state === 'no' && <PixelSprite rows={CROSS} scale={4} />}
                  </span>
                  <button type="button" className="choice timeline__card" disabled={Boolean(last) || state === 'locked'} onClick={() => onChoose(option)}>
                    <kbd>{index + 1}</kbd> {option}
                  </button>
                </li>
              )
            })}
          </ol>
        ) : (
          <div className="say-sign timeline__say" data-open={last ? '' : undefined}>
            {last ? <p className="say-sign__model">{exercise.respuesta}</p> : <Bi en={exercise.instruccion?.en ?? 'Say it. Then or up to now?'} es={exercise.instruccion?.es ?? 'Dilo. ¿Terminado o hasta ahora?'} className="say-sign__ask" />}
          </div>
        )}
      </div>
    </div>
  )
}

export default Timeline
