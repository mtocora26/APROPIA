import AplikaIcon from '../../../ui/AplikaIcon.jsx'
import Bi from '../../games/practice/Bi.jsx'
import PixelSprite from '../PixelSprite.jsx'
import { CROSS, STAR } from '../sprites.js'

/** State of one door: closed, opened right, shut on a wrong pick, or boarded up by the hint. */
function doorState(option, { exercise, last, locked }) {
  if (last) {
    if (option === exercise.respuesta) return 'open'
    if (option === last.chosen) return 'wrong'
    return 'closed'
  }
  return option === locked ? 'locked' : 'closed'
}

function Door({ index, label, state, onPick, disabled }) {
  return (
    <li className="door" data-state={state} style={{ '--i': index }}>
      <button type="button" className="door__frame" onClick={onPick} disabled={disabled || state === 'locked'} aria-label={`${index + 1}: ${label}`}>
        <span className="door__inside">
          {state === 'open' && <PixelSprite rows={STAR} scale={7} className="door__prize" />}
          {state === 'wrong' && <PixelSprite rows={CROSS} scale={7} className="door__prize" />}
        </span>
        <span className="door__panel" aria-hidden="true"><span className="door__knob" /></span>
      </button>
      <span className="door__label"><kbd>{index + 1}</kbd> {label}</span>
    </li>
  )
}

/** Mechanic 1, doors: one door per option; the right one opens, a wrong one shuts with a cross. */
function Doors({ exercise, options, last, locked, onChoose }) {
  const produce = !options
  return (
    <div className="mech mech--doors">
      <div className="mech__prompt">
        {exercise.imagen && <span className="px-frame"><AplikaIcon name={exercise.imagen} size={72} /></span>}
        <div>
          <p className="mech__sentence">{exercise.frase}</p>
          {exercise.frase_es && <p className="mech__sentence-es" lang="es">{exercise.frase_es}</p>}
        </div>
      </div>
      {produce ? (
        <div className="doors-say">
          <ul className="doors doors--one">
            <li className="door" data-state={last ? (last.ok || last.revealed ? 'open' : 'wrong') : 'closed'}>
              <span className="door__frame">
                <span className="door__inside">
                  {last && <PixelSprite rows={last.ok || last.revealed ? STAR : CROSS} scale={7} className="door__prize" />}
                </span>
                <span className="door__panel" aria-hidden="true"><span className="door__knob" /></span>
              </span>
            </li>
          </ul>
          <div className="say-sign" data-open={last ? '' : undefined}>
            {last ? <p className="say-sign__model">{exercise.respuesta}</p> : <Bi en="Say it. The door opens with the answer." es="Dilo. La puerta se abre con la respuesta." className="say-sign__ask" />}
          </div>
        </div>
      ) : (
        <ul className="doors" style={{ '--n': options.length }}>
          {options.map((option, index) => (
            <Door key={option} index={index} label={option} state={doorState(option, { exercise, last, locked })} disabled={Boolean(last)} onPick={() => onChoose(option)} />
          ))}
        </ul>
      )}
    </div>
  )
}

export default Doors
