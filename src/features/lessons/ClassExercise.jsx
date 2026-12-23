import { useState } from 'react'
import { speechLang } from '../../core/speech/speech.js'
import SpeakButton from '../../ui/SpeakButton.jsx'
import { ANSWER_COMPONENTS } from '../exercises/types/answerComponents.js'
import ExercisePrompt from '../exercises/types/ExercisePrompt.jsx'
import { checkAnswer, prepareExercise, speakableText } from '../exercises/types/exerciseLogic.js'
import { revealedAnswer } from './classMode.js'
import '../exercises/types/exerciseTypes.css'

const DEFAULT_INSTRUCTION = 'Que el grupo responda aquí mismo, tocando o escribiendo, y luego comenten por qué.'

/** A real, answerable exercise for the projected class: same components as the solo lesson, no XP and no saving. */
function ClassExercise({ course, lesson, exercise }) {
  const context = { alphabet: course.alphabet }
  const lang = speechLang(course.language)
  const [attempt, setAttempt] = useState(0)

  return (
    <ExerciseAttempt
      key={attempt}
      course={course}
      lesson={lesson}
      exercise={exercise}
      context={context}
      lang={lang}
      onRetry={() => setAttempt((value) => value + 1)}
    />
  )
}

function ExerciseAttempt({ course, lesson, exercise, context, lang, onRetry }) {
  const [item] = useState(() => prepareExercise(exercise, { alphabet: course.alphabet, random: Math.random }))
  const [result, setResult] = useState(null)
  const Answer = ANSWER_COMPONENTS[item.type]
  const answered = result !== null
  const answerText = answered && result === 'incorrect' ? revealedAnswer(item, context) : null
  const speechText = answered ? speakableText(item, context) : null

  function onAnswer(value) {
    setResult(checkAnswer(value, item, context) ? 'correct' : 'incorrect')
  }

  return (
    <>
      <p className="class-mode__instruction">{exercise.classInstruction ?? DEFAULT_INSTRUCTION}</p>
      <ExercisePrompt exercise={item} />
      <div className="class-mode__answer-area">
        <Answer
          exercise={item}
          onAnswer={onAnswer}
          disabled={answered}
          language={course.language}
          theory={lesson.theory}
        />
      </div>

      {answered && (
        <div className={`class-mode__feedback class-mode__feedback--${result}`} role="status">
          <p className="class-mode__feedback-title">{result === 'correct' ? 'Correcto' : 'Reforzar'}</p>
          {answerText && (
            <p className={exercise.code ? 'class-mode__answer class-mode__answer--code' : 'class-mode__answer'}>
              <strong lang={course.language}>{answerText}</strong>
            </p>
          )}
          {speechText && <SpeakButton text={speechText} lang={lang} label="Escuchar la respuesta" />}
          {exercise.explanation && <p>{exercise.explanation}</p>}
          <button type="button" className="class-mode__reveal" onClick={onRetry}>
            Intentar de nuevo
          </button>
        </div>
      )}
    </>
  )
}

export default ClassExercise
