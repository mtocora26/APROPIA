import { useCallback, useEffect, useRef, useState } from 'react'
import { SABER } from '../../content/saber/index.js'
import { TRAPS } from '../../content/saber/topicsLc.js'
import { finish, getCurrentQuestion, getTotalElapsedMs, getElapsedForCurrentQuestionMs, getRemainingTotalMs, isTimeUp, submitAnswer } from '../../core/saber/engine.js'
import { nextQuestion } from '../../core/saber/modes.js'
import { formatClock, MODE_LABELS } from './format.js'
import Meter from '../../ui/Meter.jsx'
import Panel from '../../ui/Panel.jsx'
import AiComment from './AiComment.jsx'
import QuestionView from './QuestionView.jsx'
import TopicTheory from './TopicTheory.jsx'

/** Modos con respuesta a la vista al instante; en los cronometrados se revisa al terminar. */
const getTotalSpent = (s) => getTotalElapsedMs(s)

const INSTANT_FEEDBACK = new Set(['today', 'practice', 'review', 'training', 'simulacro2'])

/** El caso en texto plano, para la IA. */
function contextText(context) {
  if (!context) return ''
  const rows = context.table ? [context.table.headers, ...context.table.rows].map((row) => row.join(' | ')) : []
  const image = context.image ? `(Hay una imagen que no puedes ver. Descripción: ${context.image.alt || 'sin descripción'})` : ''
  return [context.title, context.body, ...rows, image].filter(Boolean).join('\n')
}

const optionText = (question, key) => `${key}. ${question.options.find((o) => o.key === key)?.text ?? ''}`

const questionData = (question, context, picked, explanation) => ({
  contexto: contextText(context),
  pregunta: [question.prompt, ...question.options.map((o) => optionText(question, o.key))].join('\n'),
  correcta: optionText(question, question.correctOption),
  respondio: picked.option === null ? 'No supo cuál elegir.' : optionText(question, picked.option),
  explicacion: explanation ?? '',
})

/**
 * Una sesión en curso. La sesión es mutable (el motor la va llenando); `tick` fuerza el repintado.
 * Avisa con `onFinish(session)` al terminar, por agotarse las preguntas, el tiempo o a petición.
 */
function SaberPlay({ session, onAnswer, onFinish }) {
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
      onAnswer(session)
      if (instant) setPicked({ option, answer })
      else {
        setPicked(null)
        setHint(false)
        if (isTimeUp(session) || !nextQuestion(session)) end()
        else setTick((n) => n + 1)
      }
    },
    [picked, session, instant, onAnswer, end],
  )

  useEffect(() => {
    function onKey(event) {
      if (event.target.closest?.('input, textarea, select')) return
      // En el título de la teoría, Enter y espacio la abren: no avanzan.
      if (event.target.closest?.('summary') && (event.key === 'Enter' || event.key === ' ')) return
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
  const trap = picked?.option && !picked.answer.correct ? TRAPS[trainingMeta?.traps?.[question.options.findIndex((o) => o.key === picked.option)]] : null
  const context = question.context ?? SABER.getContext(question.contextId)
  const answered = session.answers.length
  const offset = session.offset ?? 0
  const number = offset + session.currentIndex + 1
  const total = offset + session.questions.length
  const topic = SABER.topics[question.module]?.list.find((t) => t.id === trainingMeta?.topic)
  // La teoría no se ofrece contra el reloj, ni antes de responder en la prueba con datos nuevos.
  const theory = instant && topic && (picked || !(session.topic && question.id.startsWith('VAR:')))

  return (
    <section className="saber-play" aria-label={MODE_LABELS[session.mode]}>
      <header className="saber-play__bar">
        <div className="saber-play__where">
          <span className="saber-label">{MODE_LABELS[session.mode]} · {meta?.name ?? question.module}</span>
          <span className="saber-play__count">
            {session.mode === 'express' || timed ? `${answered} respondidas` : `Pregunta ${number} de ${total}`}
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
          <Meter value={number - (picked ? 0 : 1)} max={total} segments={20} label={`Avance: pregunta ${number} de ${total}`} />
        )}
        {timed && <Meter value={getTotalSpent(session)} max={session.totalTimeLimitMs} segments={20} label="Tiempo usado" />}
      </header>

      {timed && isTimeUp(session) && <p className="saber-banner" role="status">Se acabó el tiempo. Responde esta pregunta y termina.</p>}

      {theory && (
        <details key={question.id} className="panel saber-block saber-fold">
          <summary><h3>Teoría: {topic.name}</h3></summary>
          <TopicTheory topic={topic} />
        </details>
      )}

      <Panel className="saber-play__panel">
      {question.competencia && <p className="saber-label">{question.competencia}</p>}
      <QuestionView
        key={question.id}
        question={question}
        context={context}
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
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setPicked({ option: null, answer: submitAnswer(session, null) })
              onAnswer(session)
            }}
          >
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
          {trap && <p className="saber-feedback__trap"><b>La trampa de tu opción: {trap.name.toLowerCase()}.</b> {trap.tip}</p>}
          {explanation && <p className="saber-feedback__why">{explanation}</p>}
          <button type="button" className="btn-primary" onClick={advance} autoFocus>
            {session.currentIndex >= session.questions.length - 1 && session.mode !== 'express' ? 'Ver resultados' : 'Siguiente'}
          </button>
          {training && (
            <AiComment key={question.id} tipo="pregunta" datos={questionData(question, context, picked, explanation)} label="Pedir otra explicación a la IA" />
          )}
        </div>
      )}
    </section>
  )
}

export default SaberPlay
