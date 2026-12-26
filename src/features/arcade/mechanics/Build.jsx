import { useEffect, useState } from 'react'
import AplikaIcon from '../../../ui/AplikaIcon.jsx'
import SpeakButton from '../../../ui/SpeakButton.jsx'
import Bi from '../../games/practice/Bi.jsx'

/**
 * Mechanic "ordena": pixel tiles (the pieces) are shuffled. The student says the order, the tutor taps the tiles
 * and the sentence builds on a band. In "construir" one tile (`sobra`) does not go. Without pieces ("producir")
 * the student transforms the sentence and the tutor marks it. Keys 1-6 tap a tile, X clears the band.
 */
function Build({ exercise, options, last, locked, onChoose, lang }) {
  const [placed, setPlaced] = useState([])
  const needed = options ? options.length - (exercise.sobra ? 1 : 0) : 0
  const built = last ? (last.ok ? last.chosen : exercise.respuesta) : (options ?? []).length ? placed.map((index) => options[index]).join(' ') : ''

  function toggle(index) {
    if (last || !options || options[index] === locked) return
    if (placed.includes(index)) return setPlaced(placed.filter((item) => item !== index))
    const next = [...placed, index]
    setPlaced(next)
    if (next.length === needed) onChoose(next.map((item) => options[item]).join(' '))
  }

  useEffect(() => {
    function onKeyDown(event) {
      if (event.ctrlKey || event.metaKey || event.altKey || (event.target instanceof HTMLElement && event.target.closest('input, textarea, select'))) return
      if (event.key.toLowerCase() === 'x') return setPlaced([])
      if (/^[1-6]$/.test(event.key)) toggle(Number(event.key) - 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <div className="mech mech--build">
      <div className="build__goal">
        {exercise.imagen && <AplikaIcon name={exercise.imagen} size={64} />}
        <div>
          {options ? <p className="build__ask"><Bi en={exercise.frase} es="Arma la frase." /></p> : <p className="mech__sentence">{exercise.frase}</p>}
          {exercise.frase_es && <p className={options ? 'mech__sentence build__es' : 'mech__sentence-es'} lang="es">{exercise.frase_es}</p>}
        </div>
      </div>
      {options && (
        <ol className="tiles">
          {options.map((piece, index) => {
            const state = last ? undefined : piece === locked ? 'locked' : placed.includes(index) ? 'used' : undefined
            const out = last && piece === exercise.sobra
            return (
              <li key={piece}>
                <button type="button" className="tile" data-state={out ? 'out' : state} disabled={Boolean(last) || state === 'locked'} onClick={() => toggle(index)}>
                  <kbd>{index + 1}</kbd> {piece}
                </button>
              </li>
            )
          })}
        </ol>
      )}
      {(options || last) && (
        <div className="band" data-state={last ? (last.ok ? 'ok' : 'no') : undefined} aria-live="polite">
          {built ? <p className="mech__sentence">{built}</p> : <p className="mech__sentence band__empty">…</p>}
          {!last && placed.length > 0 && (
            <button type="button" className="px-button px-button--small" onClick={() => setPlaced([])}><kbd>X</kbd> <Bi en="Clear" es="Borrar" /></button>
          )}
        </div>
      )}
      {last && (
        <div className="say-aloud">
          <Bi en="Now say the whole sentence." es="Ahora di toda la frase." />
          <SpeakButton text={exercise.respuesta} lang={lang} label="Escuchar la respuesta" />
        </div>
      )}
    </div>
  )
}

export default Build
