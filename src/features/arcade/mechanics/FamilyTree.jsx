import AplikaIcon from '../../../ui/AplikaIcon.jsx'
import Bi from '../../games/practice/Bi.jsx'
import PixelSprite from '../PixelSprite.jsx'
import { CROSS, STAR } from '../sprites.js'

/** Three generations drawn above the clue; only decoration, the clue carries the meaning. */
const GENERATIONS = [
  ['grandpa', 'grandma'],
  ['man', 'woman'],
  ['boy', 'girl'],
]

function leafState(option, { exercise, last, locked }) {
  if (last) {
    if (option === exercise.respuesta) return 'ok'
    if (option === last.chosen) return 'no'
    return 'off'
  }
  return option === locked ? 'locked' : 'wait'
}

/**
 * Mechanic 4, family tree: a pixel tree with three generations and a wooden sign with the clue
 * (a short text the students read aloud). The options hang as leaves; the right leaf turns gold.
 */
function FamilyTree({ exercise, options, last, locked, onChoose }) {
  return (
    <div className="mech mech--tree">
      <div className="tree">
        <ol className="tree__gens" aria-hidden="true">
          {GENERATIONS.map((pair, row) => (
            <li key={pair.join('-')} className="tree__gen" style={{ '--i': row }}>
              {pair.map((icon) => <span key={icon} className="tree__face px-frame"><AplikaIcon name={icon} size={44} /></span>)}
            </li>
          ))}
        </ol>
        <div className="tree__sign">
          {exercise.imagen && <span className="tree__sign-icon"><AplikaIcon name={exercise.imagen} size={64} /></span>}
          <div>
            <p className="mech__sentence">{exercise.frase}</p>
            {exercise.frase_es && <p className="mech__sentence-es" lang="es">{exercise.frase_es}</p>}
          </div>
        </div>
      </div>
      {options ? (
        <ol className="tree__leaves" style={{ '--n': options.length }}>
          {options.map((option, index) => {
            const state = leafState(option, { exercise, last, locked })
            return (
              <li key={option} className="tree__leaf" data-state={state} style={{ '--i': index }}>
                <button type="button" className="choice tree__leaf-button" disabled={Boolean(last) || state === 'locked'} onClick={() => onChoose(option)}>
                  <kbd>{index + 1}</kbd> {option}
                  {state === 'ok' && <PixelSprite rows={STAR} scale={4} className="tree__mark" />}
                  {state === 'no' && <PixelSprite rows={CROSS} scale={4} className="tree__mark" />}
                </button>
              </li>
            )
          })}
        </ol>
      ) : (
        <div className="say-sign" data-open={last ? '' : undefined}>
          {last ? <p className="say-sign__model">{exercise.respuesta}</p> : <Bi en="Say it. Read the clue first." es="Dilo. Primero lee la pista." className="say-sign__ask" />}
        </div>
      )}
    </div>
  )
}

export default FamilyTree
