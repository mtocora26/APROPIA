import { useCallback, useEffect, useRef, useState } from 'react'
import { SABER } from '../../content/saber/index.js'
import { finish, getCurrentQuestion, getTotalElapsedMs, getElapsedForCurrentQuestionMs, getRemainingTotalMs, isTimeUp, submitAnswer } from '../../core/saber/engine.js'
import { nextQuestion } from '../../core/saber/modes.js'
import { formatClock, MODE_LABELS } from './format.js'
import Meter from '../../ui/Meter.jsx'
import Panel from '../../ui/Panel.jsx'
import QuestionView from './QuestionView.jsx'

/** Modos con respuesta a la vista al instante; en los cronometrados se revisa al terminar. */
const getTotalSpent = (s) => getTotalElapsedMs(s)

const INSTANT_FEEDBACK = new Set(['today', 'practice', 'review', 'training', 'simulacro2'])

/**
 * Una sesión en curso. La sesión es mutable (el motor la va llenando); `tick` fuerza el repintado.
 * Avisa con `onFinish(session)` al terminar, por agotarse las preguntas, el tiempo o a petición.
 */
function SaberPlay({ session, onFinish }) {
  const [, setTick] = useState(0)
  const [picked, setPicked] = useState(null) // { option, answer }
  const [hint, setHint] = useState(false)
  const done = useRef(false)
  const feedbackRef = useRef(null)
  const instant = INSTANT_FEEDBACK.has(session.mode)
  const question = getCurrentQuestion(session)
  const timed = session.totalTimeLimitMs != null
  const training = session.mode === 'training'

  // Cada pregunta nueva arranca arriba; al responder, la explicación se acerca a la vista.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [session.currentIndex])

  useEffect(() => {
    if (picked) feedbackRef.current?.scrollIntoView({ block: 'nearest' })
  }, [picked])

  useEffect(() => {
    const timer = setInterval(() => setTick((n) => n + 1), 500)
    return () => clearInterval(timer)
  }, [])

  const end = useCallback(() => {
    if (done.current) return
    done.current = true
    finish(session)
    onFinish(session)
  }, [session, onFinish])

  const advance = useCallback(() => {
    setPicked(null)
    setHint(false)
    if (isTimeUp(session) || !nextQuestion(session)) end()
    else setTick((n) => n + 1)
  }, [session, end])

  const choose = useCallback(
    (option) => {
      if (picked) return
      const answer = submitAnswer(session, option)
      if (instant) setPicked({ option, answer })
      else {
        setPicked(null)
        setHint(false)
        if (isTimeUp(session) || !nextQuestion(session)) end()
        else setTick((n) => n + 1)
      }
    },
    [picked, session, instant, end],
  )

  useEffect(() => {
    function onKey(event) {
      if (event.target.closest?.('input, textarea, select')) return
      if (picked && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault()
        advance()
        return
      }
      const index = Number(event.key) - 1
      if (index >= 0 && question && index < question.options.length) choose(question.options[index].key)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [picked, question, choose, advance])

  if (!question) return null
  const meta = SABER.getModule(question.module)
  const elapsed = getElapsedForCurrentQuestionMs(session)
  const target = session.moduleTimers[question.module]
  const remaining = getRemainingTotalMs(session)
  const slow = target != null && elapsed > target
  const explanation = SABER.explanationFor(question)
  const trainingMeta = SABER.trainingMetaFor(question)
  const answered = session.answers.length

  return (
    <section className="saber-play" aria-label={MODE_LABELS[session.mode]}>
      <header className="saber-play__bar">
        <div className="saber-play__where">
          <span className="saber-label">{MODE_LABELS[session.mode]} · {meta?.name ?? question.module}</span>
          <span className="saber-play__count">
            {session.mode === 'express' || timed ? `${answered} respondidas` : `Pregunta ${session.currentIndex + 1} de ${session.questions.length}`}
          </span>
        </div>
        <div className="saber-play__clocks">
          {target != null && (
            <span className={`saber-clock${slow ? ' saber-clock--slow' : ''}`} role="timer" aria-label="Tiempo en esta pregunta">
              {formatClock(elapsed)}<small> / {formatClock(target)}</small>
              {slow && <em> · lenta</em>}
            </span>
          )}
          {timed && (
            <span className={`saber-clock${remaining < 60_000 ? ' saber-clock--slow' : ''}`} role="timer" aria-label="Tiempo restante">
              <small>Quedan </small>{formatClock(remaining)}
            </span>
          )}
          <button type="button" className="btn-secondary saber-play__end" onClick={end} disabled={answered === 0}>Terminar</button>
        </div>
        {!timed && session.mode !== 'express' && (
          <Meter value={session.currentIndex + (picked ? 1 : 0)} max={session.questions.length} segments={20} label={`Avance: pregunta ${session.currentIndex + 1} de ${session.questions.length}`} />
        )}
        {timed && <Meter value={getTotalSpent(session)} max={session.totalTimeLimitMs} segments={20} label="Tiempo usado" />}
      </header>

      {timed && isTimeUp(session) && <p className="saber-banner" role="status">Se acabó el tiempo. Responde esta pregunta y termina.</p>}
      

      <Panel className="saber-play__panel">
      {question.competencia && <p className="saber-label">{question.competencia}</p>}
      <QuestionView
        key={question.id}
        question={question}
        context={question.context ?? SABER.getContext(question.contextId)}
        selected={picked?.option ?? null}
        revealed={Boolean(picked)}
        disabled={Boolean(picked)}
        onSelect={choose}
      />
      </Panel>

      {training && !picked && (
        <div className="saber-actions">
          {trainingMeta?.hint && (
            <button type="button" className="btn-secondary" onClick={() => setHint(true)} disabled={hint}>
              Ver pista
            </button>
          )}
          <button type="button" className="btn-secondary" onClick={() => setPicked({ option: null, answer: submitAnswer(session, null) })}>
            No lo sé
          </button>
        </div>
      )}
      {hint && !picked && <p className="saber-hint">{trainingMeta.hint}</p>}

      {picked && (
        <div className="saber-feedback" role="status" ref={feedbackRef}>
          <p className={`state ${picked.answer.correct ? 'state--dominio' : 'state--refuerzo'}`}>
            {picked.option === null ? 'Sin responder' : picked.answer.correct ? 'Correcta' : 'Incorrecta'}
            {!picked.answer.correct && <span className="saber-feedback__key"> · la respuesta era {question.correctOption}</span>}
          </p>
          {explanation && <p className="saber-feedback__why">{explanation}</p>}
          <button type="button" className="btn-primary" onClick={advance} autoFocus>
            {session.currentIndex >= session.questions.length - 1 && session.mode !== 'express' ? 'Ver resultados' : 'Siguiente'}
          </button>
        </div>
      )}
    </section>
  )
}

export default SaberPlay
