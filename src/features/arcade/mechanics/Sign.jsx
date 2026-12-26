import AplikaIcon from '../../../ui/AplikaIcon.jsx'
import SpeakButton from '../../../ui/SpeakButton.jsx'
import Bi from '../../games/practice/Bi.jsx'

/**
 * Mechanic 4, read the sign: a pixel market sign with a short text. The student reads it aloud; the tutor
 * presses "Ready" and the questions about that sign come one at a time, with the sign still in view.
 * Choice questions have options; "producir" is answered aloud and the model answer is shown afterwards.
 */
function Sign({ exercise, options, last, locked, sign, reading, onReady, onChoose, lang }) {
  const board = (
    <section className="sign" data-reading={reading ? '' : undefined} aria-label={sign.titulo}>
      <div className="sign__posts" aria-hidden="true" />
      <div className="sign__board">
        <header className="sign__head">
          {sign.imagen && <span className="px-frame"><AplikaIcon name={sign.imagen} size={reading ? 64 : 40} /></span>}
          <h2 className="sign__title">{sign.titulo}</h2>
        </header>
        <p className="sign__text">{sign.texto.en}</p>
        <p className="sign__text-es" lang="es">{sign.texto.es}</p>
      </div>
    </section>
  )

  if (reading) {
    return (
      <div className="mech mech--sign">
        {board}
        <div className="sign__ready">
          <button type="button" className="px-button px-button--go" onClick={onReady}><kbd>Espacio</kbd> <Bi en="Ready" es="Listo" /></button>
        </div>
      </div>
    )
  }

  return (
    <div className="mech mech--sign">
      {board}
      <div className="sign__question">
        <div className="mech__prompt">
          {exercise.imagen && <span className="px-frame"><AplikaIcon name={exercise.imagen} size={56} /></span>}
          <div>
            <p className="mech__sentence">{exercise.frase}</p>
            {exercise.frase_es && <p className="mech__sentence-es" lang="es">{exercise.frase_es}</p>}
          </div>
        </div>
        {options ? (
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
        ) : (
          <div className="say-sign" data-open={last ? '' : undefined}>
            {last ? <p className="say-sign__model">{exercise.respuesta}</p> : <Bi en={exercise.instruccion?.en ?? 'Say it.'} es={exercise.instruccion?.es ?? 'Dilo.'} className="say-sign__ask" />}
          </div>
        )}
        {last && options && (
          <div className="say-aloud">
            <Bi en="Now say it aloud." es="Ahora dilo en voz alta." />
            <SpeakButton text={exercise.respuesta} lang={lang} label="Escuchar la respuesta" />
          </div>
        )}
      </div>
    </div>
  )
}

export default Sign
