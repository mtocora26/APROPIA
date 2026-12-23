import { useEffect, useState } from 'react'
import Apo from '../../ui/apo/Apo.jsx'
import SpeakButton from '../../ui/SpeakButton.jsx'

/**
 * The answer moment. Apo comes down from the technique panel and says it in
 * one short line; the verdict and the right answer are big enough to get at
 * a glance. Whatever is longer (why it is so) waits behind «¿Por qué?» and
 * can be heard instead of read.
 *
 * @param {object} props
 * @param {'correct' | 'incorrect' | 'neutral'} props.tone
 * @param {string} props.title      verdict: «Correcto», «Reforzar»…
 * @param {number} props.points
 * @param {string} props.pose       Apo's pose
 * @param {string} props.say        Apo's one line
 * @param {string} [props.answer]   the right answer, when the player missed it
 * @param {string} [props.why]      the explanation, folded
 * @param {React.ReactNode} [props.children]  extra block (the AI review)
 * @param {number} [props.lockMs]  how long «Siguiente» waits (after a miss), so the explanation is read
 * @param {string} props.nextLabel
 * @param {() => void} props.onNext
 */
function AnswerFeedback({ tone, title, points, pose, say, answer, why, children, lockMs = 0, nextLabel, onNext }) {
  const [showWhy, setShowWhy] = useState(Boolean(lockMs))
  const [secondsLeft, setSecondsLeft] = useState(Math.ceil(lockMs / 1000))

  useEffect(() => {
    if (secondsLeft <= 0) return undefined
    const timer = setTimeout(() => setSecondsLeft((n) => n - 1), 1000)
    return () => clearTimeout(timer)
  }, [secondsLeft])
  const spoken = [title, say, answer && `La respuesta es: ${answer}.`, why].filter(Boolean).join(' ')

  return (
    <div className={`reto-answer reto-answer--${tone}`} role="status">
      <span className="reto-answer__apo">
        <Apo pose={pose} size={88} />
      </span>

      <div className="reto-answer__bubble">
        <p className="reto-answer__verdict">
          <span className="reto-answer__title">{title}</span>
          {points > 0 && <span className="reto-answer__gain">+{points}</span>}
          <span className="reto-answer__listen">
            <SpeakButton text={spoken} lang="es-CO" label="Escuchar la retroalimentación" />
          </span>
        </p>
        {/* Word by word, quickly, as if Apo were saying it; read as one sentence by screen readers. */}
        <p className="reto-answer__say">
          <span className="visually-hidden">{say}</span>
          {say.split(' ').map((word, i) => (
            <span key={`${i}-${word}`} className="reto-answer__word" style={{ '--w': i }} aria-hidden="true">
              {word}{' '}
            </span>
          ))}
        </p>

        {answer && (
          <p className="reto-answer__correct">
            <span className="label">La correcta</span>
            <strong>{answer}</strong>
          </p>
        )}

        {children}

        {why && (
          showWhy ? (
            <p className="reto-answer__why">{why}</p>
          ) : (
            <button type="button" className="reto-answer__why-toggle" onClick={() => setShowWhy(true)}>
              ¿Por qué?
            </button>
          )
        )}
      </div>

      <button type="button" className="reto-answer__next" onClick={onNext} disabled={secondsLeft > 0} autoFocus>
        {secondsLeft > 0 ? `Lee la explicación… ${secondsLeft}` : nextLabel}
      </button>
    </div>
  )
}

export default AnswerFeedback
