import { useState } from 'react'
import { sameAnswer } from '../../../core/games/review.js'
import { shuffle } from '../../../core/games/session.js'
import Bi from './Bi.jsx'

/** Reasons to choose from: the right one and two others. */
function reasonOptions(right, labels) {
  const others = Object.keys(labels).filter((tag) => tag !== right)
  return shuffle([right, ...shuffle(others).slice(0, 2)])
}

/** The missed questions again, with no options: write the answer, then choose the reason. */
function ReviewMistakes({ game, questions, onBack }) {
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [step, setStep] = useState('write') // write | reason | done
  const [picked, setPicked] = useState(null)
  const [fixed, setFixed] = useState(0)

  const question = questions[index]
  const labels = game.etiquetasBi ?? {}
  const right = question ? (question.motivo ?? question.etiqueta) : ''
  const [reasons, setReasons] = useState(() => (question ? reasonOptions(right, labels) : []))
  const [writtenOk, setWrittenOk] = useState(false)

  if (!question) {
    return (
      <div className="games-stage games-stage--col practice-summary">
        <h2><Bi en="Review your mistakes" es="Revisa tus errores" /></h2>
        <p className="practice-prompt">{fixed} / {questions.length}</p>
        <div className="games-row"><button type="button" className="btn-primary" onClick={onBack}><Bi en="Back to summary" es="Volver al resumen" /></button></div>
      </div>
    )
  }

  function check(event) {
    event.preventDefault()
    setWrittenOk(sameAnswer(typed, question.respuesta))
    setStep('reason')
  }

  function chooseReason(tag) {
    setPicked(tag)
    setStep('done')
    if (writtenOk && tag === right) setFixed((n) => n + 1)
  }

  function next() {
    const following = questions[index + 1]
    setIndex(index + 1)
    setTyped('')
    setPicked(null)
    setStep('write')
    setWrittenOk(false)
    if (following) setReasons(reasonOptions(following.motivo ?? following.etiqueta, labels))
  }

  const reasonOk = picked === right

  return (
    <div className="games-stage games-stage--col">
      <h2><Bi en="Review your mistakes" es="Revisa tus errores" /></h2>
      <span className="games-count">{index + 1} / {questions.length}</span>
      <Bi en={question.tipo === 'corregir' ? 'Fix the sentence.' : 'Write the answer.'} es={question.tipo === 'corregir' ? 'Corrige la frase.' : 'Escribe la respuesta.'} className="practice-instruction" />
      <p className="practice-prompt">{question.enunciado}</p>
      {question.enunciado_es && <p className="practice-prompt-es" lang="es">{question.enunciado_es}</p>}
      {step === 'write' && (
        <form className="games-row" onSubmit={check}>
          <input className="field" value={typed} onChange={(event) => setTyped(event.target.value)} aria-label="Answer" autoFocus autoComplete="off" />
          <button type="submit" className="btn-primary" disabled={!typed.trim()}><Bi en="Check" es="Comprobar" /></button>
        </form>
      )}
      {step !== 'write' && (
        <p className={`games-feedback games-feedback--${writtenOk ? 'ok' : 'no'}`}>
          {writtenOk ? <Bi en="Correct." es="Correcto." /> : <><Bi en="Not quite." es="No exactamente." /> <b>{question.respuesta}</b></>}
        </p>
      )}
      {step === 'reason' && (
        <>
          <Bi en="Why is it wrong?" es="¿Por qué está mal?" className="practice-instruction" />
          <div className="practice-options" role="group" aria-label="Reason">
            {reasons.map((tag, i) => (
              <button key={tag} type="button" className="practice-option" style={{ '--i': i }} onClick={() => chooseReason(tag)}>
                {labels[tag] ? <Bi en={labels[tag].en} es={labels[tag].es} /> : tag}
              </button>
            ))}
          </div>
        </>
      )}
      {step === 'done' && (
        <div className="practice-feedback" data-result={writtenOk && reasonOk ? 'ok' : 'no'} data-flow="">
          <p className={`games-feedback games-feedback--${reasonOk ? 'ok' : 'no'}`}>
            {reasonOk ? <Bi en="Correct." es="Correcto." /> : <><Bi en="Not quite." es="No exactamente." /> {labels[right] && <Bi en={labels[right].en} es={labels[right].es} />}</>}
          </p>
          {question.explicacion?.en && <Bi en={question.explicacion.en} es={question.explicacion.es} className="practice-explain" />}
          <button type="button" className="btn-primary" autoFocus onClick={next}>
            {index + 1 < questions.length ? <Bi en="Next" es="Siguiente" /> : <Bi en="See summary" es="Ver resumen" />}
          </button>
        </div>
      )}
    </div>
  )
}

export default ReviewMistakes
