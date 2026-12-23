import { useState } from 'react'
import { words } from '../../../core/games/question.js'
import { shuffle } from '../../../core/games/session.js'
import Bi from './Bi.jsx'

const STEPS = [
  { en: 'Tap the mistake.', es: 'Toca el error.' },
  { en: 'Fix the sentence.', es: 'Corrige la frase.' },
  { en: 'Why is it wrong?', es: '¿Por qué está mal?' },
]

/** Other values of the bank (fixes or reasons) to use as wrong options, three options in total. */
function pickOptions(right, bank, key) {
  const others = [...new Set(bank.map((item) => item[key]).filter((value) => value !== right))]
  return shuffle([right, ...shuffle(others).slice(0, 2)])
}

/** "corregir": tap the wrong word, choose the corrected sentence, choose the reason. One answer at the end. */
function FixMechanic({ question, bank, labels = {}, locked, onAnswer }) {
  const [step, setStep] = useState(0)
  const [picks, setPicks] = useState({})
  const [fixes] = useState(() => pickOptions(question.correccion, bank, 'correccion'))
  const [reasons] = useState(() => pickOptions(question.motivo, bank, 'motivo'))
  const sentence = words(question.enunciado)
  const wrongWords = words(question.error)

  function finish(next) {
    const ok = wrongWords.includes(next.word) && next.fix === question.correccion && next.reason === question.motivo
    // What the summary shows as the mistake: the first step that was wrong.
    const wrong = !wrongWords.includes(next.word) ? next.word : next.fix !== question.correccion ? next.fix : next.reason
    onAnswer(ok ? question.respuesta : wrong)
  }

  function pick(key, value, nextStep) {
    const next = { ...picks, [key]: value }
    setPicks(next)
    if (nextStep === null) finish(next)
    else setStep(nextStep)
  }

  const current = locked ? null : STEPS[step]

  return (
    <div className="games-stage games-stage--col">
      {current && <Bi en={current.en} es={current.es} className="practice-instruction" />}
      <p className="practice-prompt practice-fix">
        {sentence.map((word, index) => {
          const state = step > 0 || locked ? (wrongWords.includes(word) ? 'ok' : picks.word === word ? 'no' : undefined) : undefined
          return (
            <button
              key={`${word}-${index}`}
              type="button"
              className="practice-word"
              data-state={state}
              disabled={step !== 0 || locked}
              onClick={() => pick('word', word, 1)}
            >
              {word}
            </button>
          )
        })}
      </p>
      {step === 1 && !locked && (
        <div className="practice-options" role="group" aria-label="Fix">
          {fixes.map((fix, index) => (
            <button key={fix} type="button" className="practice-option" style={{ '--i': index }} onClick={() => pick('fix', fix, 2)}>{fix}</button>
          ))}
        </div>
      )}
      {step === 2 && !locked && (
        <div className="practice-options" role="group" aria-label="Reason">
          {reasons.map((reason, index) => (
            <button key={reason} type="button" className="practice-option" style={{ '--i': index }} onClick={() => pick('reason', reason, null)}>
              {labels[reason] ? <Bi en={labels[reason].en} es={labels[reason].es} /> : reason}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default FixMechanic
