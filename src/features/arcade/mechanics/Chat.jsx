import AplikaIcon from '../../../ui/AplikaIcon.jsx'
import SpeakButton from '../../../ui/SpeakButton.jsx'
import Bi from '../../games/practice/Bi.jsx'

/**
 * Mechanic "chat": a pixel phone gets a surprising message. The student reads it aloud with intonation.
 * The options are reply bubbles; the right one is sent to the chat with an arrow up (the voice goes up).
 * Without options ("producir") the student echoes it and the tutor marks it; then the model is shown.
 */
function Chat({ exercise, options, last, locked, onChoose, lang }) {
  const sent = last ? (last.ok ? last.chosen : exercise.respuesta) : null
  return (
    <div className="mech mech--chat">
      <div className="phone" role="log" aria-label="Chat">
        <div className="phone__top" aria-hidden="true"><span /></div>
        <div className="phone__screen">
          <div className="msg msg--in">
            {exercise.imagen && <AplikaIcon name={exercise.imagen} size={44} />}
            <div>
              <p className="mech__sentence">{exercise.frase}</p>
              {exercise.frase_es && <p className="mech__sentence-es" lang="es">{exercise.frase_es}</p>}
            </div>
          </div>
          {sent ? (
            <div className="msg msg--out" data-state={last.ok ? 'ok' : 'no'}>
              <p className="mech__sentence">{sent} <span className="msg__up" aria-label="voz arriba">↑</span></p>
            </div>
          ) : (
            <div className="msg msg--typing" aria-hidden="true"><span /><span /><span /></div>
          )}
        </div>
      </div>
      <div className="chat__side">
        {options && !last && (
          <ol className="choices choices--replies">
            {options.map((option, index) => (
              <li key={option}>
                <button type="button" className="choice" data-state={option === locked ? 'locked' : undefined} disabled={option === locked} onClick={() => onChoose(option)}>
                  <kbd>{index + 1}</kbd> {option}
                </button>
              </li>
            ))}
          </ol>
        )}
        {last && (
          <div className="say-aloud">
            <Bi en="Now echo it, voice up." es="Ahora haz el eco, con la voz arriba." />
            <SpeakButton text={exercise.respuesta} lang={lang} label="Escuchar la respuesta" />
          </div>
        )}
      </div>
    </div>
  )
}

export default Chat
