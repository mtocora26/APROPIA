import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { APO_LINES } from '../../content/challenges/apoLines.js'
import { apoSays } from '../../content/challenges/apoVoice.js'
import { findChallengeTopic } from '../../content/challenges/index.js'
import {
  isCalibrated,
  isExplanation,
  isTypedAnswerRight,
  planRound,
  POINTS,
  scoreAnswer,
  summarize,
  summarizeSkills,
  TECHNIQUES,
  timeLimitFor,
} from '../../core/challenge/challenge.js'
import { normalizeAlias, ALIAS_MAX_LENGTH } from '../../core/challenge/leaderboard.js'
import { todayIso } from '../../core/routes/studyPlan.js'
import { STATE_LABELS } from '../course/courseMap.js'
import { ANSWER_COMPONENTS } from '../exercises/types/answerComponents.js'
import ExercisePrompt from '../exercises/types/ExercisePrompt.jsx'
import { checkAnswer, correctAnswerText, prepareExercise } from '../exercises/types/exerciseLogic.js'
import Apo from '../../ui/apo/Apo.jsx'
import Icon from '../../ui/Icon.jsx'
import Panel from '../../ui/Panel.jsx'
import AnswerFeedback from './AnswerFeedback.jsx'
import ExplanationAnswer from './ExplanationAnswer.jsx'
import Leaderboard from './Leaderboard.jsx'
import { leaderboard } from './leaderboardStore.js'
import { loadOwnChallenge } from './ownChallenge.js'
import { CHALLENGE_PATH, OWN_TOPIC_ID } from './paths.js'
import QuestionTimer from './QuestionTimer.jsx'
import TechniqueCoach from './TechniqueCoach.jsx'
import { useCountUp } from './useCountUp.js'
import '../exercises/ExerciseContainer.css'
import '../exercises/types/exerciseTypes.css'
import './challenge.css'

// After saving, the booth goes back to the start screen for the next visitor.
const KIOSK_RESET_MS = 45_000
// After a miss, the next button waits so the explanation gets read.
const READ_LOCK_MS = 3_000

function ChallengePlayPage() {
  const { topicId } = useParams()
  const [round, setRound] = useState(0)
  // Questions already played in this topic: a retry avoids them while the bank has others.
  const [seen, setSeen] = useState(() => new Set())

  // The own round comes from «Trae tu tema» (sessionStorage); the rest from the banks.
  const own = topicId === OWN_TOPIC_ID ? loadOwnChallenge() : null
  const topic = own ? { id: OWN_TOPIC_ID, title: own.title, language: 'es', questions: own.questions } : findChallengeTopic(topicId)

  if (!topic) {
    return (
      <p>
        No encontramos este reto. <Link to={CHALLENGE_PATH}>Elige otro tema</Link>
      </p>
    )
  }

  // A new key remounts the round: new questions, clock and score.
  return (
    <ChallengeRound
      key={`${topicId}-${round}`}
      topic={topic}
      seen={seen}
      onReplay={(ids) => {
        setSeen((prev) => new Set([...prev, ...ids]))
        setRound((n) => n + 1)
      }}
    />
  )
}

/** One question per study technique; Apo names the technique and reacts to the answer. */
function ChallengeRound({ topic, seen, onReplay }) {
  const context = {}
  const [slots] = useState(() =>
    planRound(topic.questions, { seen }).map((slot) => ({ ...slot, exercise: prepareExercise(slot.exercise) })),
  )
  const [phase, setPhase] = useState('ready') // ready | confidence | question | feedback | done
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [startedAt, setStartedAt] = useState(0)
  const [sure, setSure] = useState(null)
  const [hintSeen, setHintSeen] = useState(false)
  const [hurry, setHurry] = useState(false)
  const [aiReading, setAiReading] = useState(false)

  const slot = slots[index]
  const item = slot?.exercise
  const technique = slot?.technique
  const limitMs = item ? timeLimitFor(item) : null
  const last = answers.at(-1)

  function startQuestion(nextIndex) {
    setIndex(nextIndex)
    setSure(null)
    setHintSeen(false)
    setHurry(false)
    // Calibrar asks for confidence first; the clock starts once the options show.
    setPhase(slots[nextIndex].technique === 'calibrar' ? 'confidence' : 'question')
    setStartedAt(Date.now())
  }

  function chooseConfidence(value) {
    setSure(value)
    setStartedAt(Date.now())
    setPhase('question')
  }

  function record({ correct, points, value = null, timedOut = false }) {
    const calibrationBonus = technique === 'calibrar' && isCalibrated({ sure, correct }) ? POINTS.calibration : 0
    const elapsedMs = Date.now() - startedAt
    setAnswers((list) => [
      ...list,
      { itemId: item.id, technique, correct, sure, points: points + calibrationBonus, calibrationBonus, value, timedOut, elapsedMs },
    ])
    setPhase('feedback')
  }

  function handleAnswer(value) {
    if (phase !== 'question') return
    if (isExplanation(item)) {
      const verdict = value?.verdict ?? 'miss'
      const correct = verdict === 'ok'
      const points = correct ? POINTS.explanation : verdict === 'partial' ? POINTS.partialExplanation : 0
      record({ correct, points, value: { ...value, verdict } })
      return
    }
    const correct = item.type === 'typed' ? isTypedAnswerRight(value, item) : checkAnswer(value, item, context)
    const combo = correct ? streakBefore(answers) + 1 : 0
    const points = scoreAnswer({ correct, elapsedMs: Date.now() - startedAt, limitMs, combo })
    record({ correct, points, value })
  }

  function handleTimeout() {
    if (phase === 'question') record({ correct: false, points: 0, timedOut: true })
  }

  function handleNext() {
    if (index + 1 < slots.length) startQuestion(index + 1)
    else setPhase('done')
  }

  if (slots.length === 0) {
    return (
      <p>
        Este tema no tiene preguntas para el reto. <Link to={CHALLENGE_PATH}>Elige otro</Link>
      </p>
    )
  }

  if (phase === 'ready') {
    return (
      <section className="reto-play reto-ready">
        <Link to={CHALLENGE_PATH} className="app-back">
          <Icon name="back" size={16} /> Elegir otro tema
        </Link>
        <h1>{topic.title}</h1>
        <div className="reto-ready__intro">
          <Apo pose="guino" size={88} />
          <p>{APO_LINES.intro}</p>
        </div>
        <ol className="reto-ready__techniques">
          {slots.map((plan) => (
            <li key={plan.exercise.id}>{TECHNIQUES[plan.technique].name}</li>
          ))}
        </ol>
        <p className="reto-ready__rules">Contra el reloj: responder rápido da más puntos y acertar seguido, todavía más.</p>
        <button type="button" className="btn-primary reto-ready__start" onClick={() => startQuestion(0)} autoFocus>
          Empezar el reto
        </button>
      </section>
    )
  }

  if (phase === 'done') {
    return <ChallengeResult topic={topic} slots={slots} answers={answers} onReplay={() => onReplay(slots.map((s) => s.exercise.id))} />
  }

  const Answer = isExplanation(item) ? ExplanationAnswer : ANSWER_COMPONENTS[item.type]
  const streak = streakBefore(answers)
  const coach = coachFor({ phase, hintSeen, hurry, aiReading })

  return (
    <section className="reto-play exercise">
      <header className="reto-play__header">
        <RoundProgress slots={slots} index={index} answers={answers} />
        <Score answers={answers} streak={streak} />
      </header>

      {/* While answering Apo coaches from here; on the answer he moves down to speak. */}
      <TechniqueCoach technique={technique} pose={coach.pose} line={coach.line} quiet={phase === 'feedback'} />

      {phase !== 'confidence' && (limitMs ? (
        <QuestionTimer key={`timer-${item.id}`} limitMs={limitMs} startedAt={startedAt} running={phase === 'question'} onExpire={handleTimeout} onHurry={() => setHurry(true)} />
      ) : (
        <p className="reto-play__untimed">Sin reloj: tómate el tiempo de explicarlo bien.</p>
      ))}

      {/* `key` replays the entrance on every new question. */}
      <Panel key={`prompt-${item.id}`} featured className="exercise__prompt reto-play__prompt">
        <ExercisePrompt exercise={item} />
      </Panel>

      {phase === 'confidence' ? (
        <div className="reto-confidence" role="group" aria-label="¿Qué tan seguro estás?">
          <p className="reto-confidence__ask">¿Qué tan seguro estás de saber la respuesta?</p>
          <div className="reto-confidence__options">
            <button type="button" className="tile" onClick={() => chooseConfidence(true)} autoFocus>
              Seguro
            </button>
            <button type="button" className="tile" onClick={() => chooseConfidence(false)}>
              No estoy seguro
            </button>
          </div>
        </div>
      ) : (
        <div key={`answer-${item.id}`} className="exercise__answer">
          <Answer
            exercise={item}
            onAnswer={handleAnswer}
            onHint={() => setHintSeen(true)}
            onChecking={setAiReading}
            disabled={phase !== 'question'}
            language={topic.language}
            theory={[]}
          />
        </div>
      )}

      {phase === 'feedback' && last && (
        <AnswerFeedback
          key={`feedback-${item.id}`}
          tone={feedbackTone(last)}
          title={last.timedOut ? 'Se acabó el tiempo' : feedbackTitle(item, last)}
          points={last.points}
          {...apoSays({ technique, answer: last, exercise: item, limitMs, before: answers.slice(0, -1) })}
          // In a choice the right option is already marked in place; spell it out only where it is not.
          answer={!isExplanation(item) && item.type !== 'choice' && !last.correct ? correctAnswerText(item, context) : null}
          why={isExplanation(item) ? null : item.explanation}
          // A miss is where the learning is: the explanation opens and Next waits a moment.
          lockMs={last.correct || last.value?.verdict === 'skipped' ? 0 : READ_LOCK_MS}
          nextLabel={index + 1 < slots.length ? 'Siguiente' : 'Ver mi resultado'}
          onNext={handleNext}
        >
          {isExplanation(item) && <ExplanationReview review={last.value} modelAnswer={item.modelAnswer} />}
        </AnswerFeedback>
      )}
    </section>
  )
}

/**
 * Apo while answering: waiting (pícaro), asking (guiño), «sin trampa» when the
 * hint opens, thinking while the AI reads, and in a hurry in the last seconds.
 */
function coachFor({ phase, hintSeen, hurry, aiReading }) {
  if (phase === 'confidence') return { pose: 'guino', line: APO_LINES.confidence }
  if (phase !== 'question') return { pose: 'picaro' }
  if (aiReading) return { pose: 'piensa', line: APO_LINES.reading }
  if (hurry) return { pose: 'apurado', line: APO_LINES.hurry }
  if (hintSeen) return { pose: 'sin-trampa', line: APO_LINES.hint }
  return { pose: 'picaro' }
}

function ChallengeResult({ topic, slots, answers, onReplay }) {
  const navigate = useNavigate()
  const summary = summarize(answers)
  const skills = summarizeSkills(slots.map((slot, i) => ({ technique: slot.technique, answer: answers[i] })))
  const toPractice = skills.filter((row) => row.handled === false).map((row) => TECHNIQUES[row.technique].name.split(':')[0])
  const day = todayIso()
  const [alias, setAlias] = useState('')
  const [saved, setSaved] = useState(null) // { entry, rank }
  const [board, setBoard] = useState(() => leaderboard.top(day, 10))

  useEffect(() => {
    if (!saved) return undefined
    const timer = setTimeout(() => navigate(CHALLENGE_PATH), KIOSK_RESET_MS)
    return () => clearTimeout(timer)
  }, [saved, navigate])

  function handleSave(event) {
    event.preventDefault()
    if (!normalizeAlias(alias)) return
    const result = leaderboard.add({ alias, score: summary.score, correct: summary.correct, total: summary.total, topic: topic.title, day })
    setSaved(result)
    setBoard(leaderboard.top(day, 10))
  }

  return (
    <section className="reto-play reto-result">
      <h1 className="reto-result__score">
        <ResultScore value={summary.score} />
        <span className="reto-result__unit">puntos</span>
      </h1>
      <p className="reto-result__line">
        {summary.correct} de {summary.total} bien en {topic.title} ·{' '}
        <span className={`state state--${summary.mastery}`}>{STATE_LABELS[summary.mastery]}</span>
      </p>

      <Panel as="section" featured className="reto-skills" aria-labelledby="reto-skills-title">
        <div className="reto-skills__apo">
          <Apo pose={toPractice.length === 0 ? 'celebra' : 'guino'} size={72} />
          <p>{toPractice.length === 0 ? APO_LINES.result.all : APO_LINES.result.some}</p>
        </div>
        <h2 id="reto-skills-title" className="reto-home__heading">
          Cómo estudiaste
        </h2>
        <ul className="reto-skills__list">
          {skills.map((row, i) => (
            <li key={slots[i].exercise.id} className="reto-skills__row" style={{ '--i': i }}>
              <span className="reto-skills__name">{TECHNIQUES[row.technique].name}</span>
              <SkillState handled={row.handled} />
            </li>
          ))}
        </ul>
        {toPractice.length > 0 && (
          <p className="reto-skills__next">
            <span className="label">Para practicar</span> {joinList(toPractice)}.
          </p>
        )}
      </Panel>

      {saved ? (
        <p className="reto-result__rank" role="status">
          {saved.rank === 1 ? 'Vas de primero hoy.' : `Quedaste en el puesto ${saved.rank} de hoy.`}
        </p>
      ) : (
        <form className="reto-result__form" onSubmit={handleSave}>
          <label className="reto-result__field">
            <span className="label">Tu alias para el ranking</span>
            <input
              type="text"
              value={alias}
              onChange={(event) => setAlias(event.target.value)}
              maxLength={ALIAS_MAX_LENGTH}
              autoComplete="off"
              placeholder="Ej.: Ana de Sistemas"
            />
          </label>
          <button type="submit" className="btn-primary" disabled={!normalizeAlias(alias)}>
            Guardar en el ranking
          </button>
        </form>
      )}

      <Panel as="section" className="reto-result__board">
        <h2 className="reto-home__heading">Top del día</h2>
        <Leaderboard entries={board} highlightId={saved?.entry.id} />
      </Panel>

      <div className="reto-result__actions">
        {/* Before saving, saving is the one primary action. */}
        <Link to={CHALLENGE_PATH} className={saved ? 'btn-primary' : 'btn-secondary'}>
          Siguiente jugador
        </Link>
        <button type="button" className="btn-secondary" onClick={onReplay}>
          Intentar de nuevo con otras preguntas
        </button>
      </div>
    </section>
  )
}

/** Word and shape beside the color, as everywhere in the app. */
function SkillState({ handled }) {
  if (handled === null) return <span className="state state--pendiente">Sin evaluar</span>
  return handled ? <span className="state state--dominio">Dominio</span> : <span className="state state--refuerzo">Reforzar</span>
}

function joinList(items) {
  if (items.length < 2) return items.join('')
  return `${items.slice(0, -1).join(', ')} y ${items.at(-1)}`
}

/** One block per question: done right (Dominio), to reinforce, current, pending. */
function RoundProgress({ slots, index, answers }) {
  return (
    <div className="reto-progress">
      <ol className="reto-progress__blocks" aria-hidden="true">
        {slots.map((slot, i) => {
          const answer = answers[i]
          let state = 'pending'
          if (answer) state = answer.correct ? 'dominio' : 'refuerzo'
          else if (i === index) state = 'current'
          return <li key={slot.exercise.id} className={`reto-progress__block reto-progress__block--${state}`} />
        })}
      </ol>
      <span className="reto-progress__text">
        Pregunta {index + 1} de {slots.length}
      </span>
    </div>
  )
}

function Score({ answers, streak }) {
  const total = answers.reduce((sum, answer) => sum + answer.points, 0)
  const shown = useCountUp(total)
  const gain = answers.at(-1)?.points ?? 0
  return (
    <p className="reto-score">
      {streak >= 2 && <span className="reto-score__streak">Racha ×{streak}</span>}
      {/* A new key per answer replays the bump; the gain itself shows next to Apo. */}
      <span key={`value-${answers.length}`} className={`reto-score__value${gain > 0 ? ' reto-score__value--bump' : ''}`}>
        {shown}
      </span>
      <span className="reto-score__unit">puntos</span>
    </p>
  )
}

function ResultScore({ value }) {
  return <>{useCountUp(value, { duration: 900, from: 0 })}</>
}

/**
 * What the AI found right, what is missing, and then a possible answer: the
 * student wrote theirs first, so seeing one now is the payoff, not a shortcut.
 */
function ExplanationReview({ review, modelAnswer }) {
  return (
    <dl className="reto-review">
      {review?.verdict === 'skipped' && (
        <div className="reto-review__row reto-review__row--skipped">
          <dt>Sin evaluación</dt>
          <dd>La IA no respondió, así que esta pregunta no suma puntos. Compara tú con la respuesta posible.</dd>
        </div>
      )}
      {review?.good && (
        <div className="reto-review__row reto-review__row--good">
          <dt>Lo que hiciste bien</dt>
          <dd>{review.good}</dd>
        </div>
      )}
      {review?.missing && (
        <div className="reto-review__row reto-review__row--missing">
          <dt>Te falta</dt>
          <dd>{review.missing}</dd>
        </div>
      )}
      <div className="reto-review__row reto-review__row--model">
        <dt>Una respuesta posible</dt>
        <dd>{modelAnswer}</dd>
      </div>
    </dl>
  )
}

function feedbackTone(answer) {
  if (answer.value?.verdict === 'skipped') return 'neutral'
  return answer.correct ? 'correct' : 'incorrect'
}

function feedbackTitle(item, answer) {
  if (isExplanation(item)) {
    if (answer.value?.verdict === 'skipped') return 'Sin evaluación de la IA'
    if (answer.value?.verdict === 'partial') return 'Vas por buen camino'
    return answer.correct ? 'Lo explicaste' : 'Reforzar'
  }
  return answer.correct ? 'Correcto' : 'Reforzar'
}

function streakBefore(answers) {
  let streak = 0
  for (let i = answers.length - 1; i >= 0 && answers[i].correct; i -= 1) streak += 1
  return streak
}

export default ChallengePlayPage
