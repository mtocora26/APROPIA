import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { appEvents } from '../../app/appEvents.js'
import { B1_PROJECT, B1_WEEKS } from '../../content/english/route-b1.js'
import { weekProgress } from '../../core/english/route.js'
import { APP_EVENTS } from '../../core/events/eventBus.js'
import { isOwnProfile, recordActivity } from '../../core/gamification/activity.js'
import SpeakButton from '../../ui/SpeakButton.jsx'
import { useStudents } from '../students/studentContext.js'
import EnglishNav from './EnglishNav.jsx'
import RecordButton from './RecordButton.jsx'
import Theory from './Theory.jsx'
import './pronunciation.css'

const KEY = 'apropia.rutaIngles'
const PATH = '/ingles/ruta'

/** `{ [studentId]: { answers: {}, studied: [] } }` */
function readAll() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return data?.version === 1 ? data.students : {}
  } catch {
    return {}
  }
}

const shuffle = (list) => list.map((item) => [Math.random(), item]).sort((a, b) => a[0] - b[0]).map(([, item]) => item)

/** Las preguntas que faltan; si ya están todas, un repaso que no cambia el resultado. */
function Practice({ week, answers, onAnswer, onExit }) {
  const [queue] = useState(() => {
    const pending = week.questions.filter((q) => !(q.id in answers))
    return (pending.length ? pending : shuffle(week.questions)).map((q) => ({ ...q, options: shuffle(q.options) }))
  })
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState(null)
  const q = queue[index]

  if (!q) {
    return (
      <div className="pron__card">
        <h2>Terminaste</h2>
        <button type="button" className="btn-primary" onClick={onExit}>Volver a la semana</button>
      </div>
    )
  }

  function choose(option) {
    setChoice(option)
    if (!(q.id in answers)) onAnswer(q.id, option === q.answer)
  }

  const spoken = q.prompt.replace('___', q.answer)

  return (
    <div className="pron__card">
      <p className="pron__muted">Pregunta {index + 1} de {queue.length}</p>
      <p className="pron__word" lang="en">{q.prompt}</p>
      <div className="pron__choices">
        {q.options.map((option) => (
          <button
            key={option}
            type="button"
            lang="en"
            className="btn-secondary pron__option"
            data-state={choice ? (option === q.answer ? 'ok' : option === choice ? 'no' : undefined) : undefined}
            disabled={Boolean(choice)}
            onClick={() => choose(option)}
          >
            {option}
          </button>
        ))}
      </div>
      {choice && (
        <>
          <p role="status"><b>{choice === q.answer ? 'Correcto.' : 'No.'}</b> {q.why}</p>
          <p className="pron__sentence" lang="en">{spoken} <SpeakButton key={q.id} text={spoken} lang="en-US" label="Escuchar la frase" /></p>
          <button type="button" className="btn-primary pron__next" onClick={() => { setChoice(null); setIndex(index + 1) }}>Siguiente</button>
        </>
      )}
      <Theory blocks={week.theory} />
      <button type="button" className="pron__exit" onClick={onExit}>Salir</button>
    </div>
  )
}

function Week({ week, entry, onAnswer, onStudied }) {
  const [practising, setPractising] = useState(false)
  const progress = weekProgress(week, entry.answers)
  const studied = entry.studied.includes(week.n)

  if (practising) return <Practice week={week} answers={entry.answers} onAnswer={onAnswer} onExit={() => setPractising(false)} />

  return (
    <div className="pron__card">
      <Link to={PATH} className="pron__exit">← Todas las semanas</Link>
      <h2>Semana {week.n}: {week.title}</h2>
      <p>{week.goal}</p>
      <Theory blocks={week.theory} open={!studied} />
      <label className="pron__check">
        <input type="checkbox" checked={studied} onChange={() => onStudied(week.n)} /> Estudiada
      </label>
      <p className="pron__muted">
        {progress.done} de {progress.total} respondidas · {progress.right} bien al primer intento{progress.mastered ? ' · Dominada' : ''}
      </p>
      <button type="button" className="btn-primary" onClick={() => setPractising(true)}>
        {progress.done === progress.total ? 'Repasar' : progress.done ? 'Continuar' : 'Practicar'}
      </button>
      <div className="pron__say">
        <h2>Dilo</h2>
        {week.speak.map((prompt) => <p key={prompt}>{prompt}</p>)}
        <RecordButton />
      </div>
    </div>
  )
}

/** Ruta B1 semana por semana: teoría, práctica y hablar. */
function RoutePage() {
  const { week: param } = useParams()
  const { activeStudent } = useStudents()
  const [all, setAll] = useState(readAll)
  const [error, setError] = useState('')
  const entry = { answers: {}, studied: [], ...all[activeStudent.id] }
  const week = B1_WEEKS.find((item) => String(item.n) === param)

  function save(change) {
    const students = readAll()
    const before = { answers: {}, studied: [], ...students[activeStudent.id] }
    const next = { ...students, [activeStudent.id]: change(before) }
    setAll(next)
    try {
      localStorage.setItem(KEY, JSON.stringify({ version: 1, students: next }))
      setError('')
    } catch {
      setError('No se pudo guardar tu avance.')
    }
  }

  function answer(id, ok) {
    save((before) => ({ ...before, answers: { ...before.answers, [id]: ok } }))
    if (isOwnProfile(activeStudent.id)) {
      recordActivity(1)
      appEvents.emit(APP_EVENTS.PROGRESS_SAVED)
    }
  }

  function toggleStudied(n) {
    save((before) => ({ ...before, studied: before.studied.includes(n) ? before.studied.filter((x) => x !== n) : [...before.studied, n] }))
  }

  return (
    <section className="pron">
      <EnglishNav />
      <h1>Ruta B1</h1>
      {error && <p role="alert">{error}</p>}
      {week ? (
        <Week key={`${activeStudent.id}-${week.n}`} week={week} entry={entry} onAnswer={answer} onStudied={toggleStudied} />
      ) : (
        <>
          <ul className="pron__sets">
            {B1_WEEKS.map((item) => {
              const progress = weekProgress(item, entry.answers)
              const state = progress.mastered ? 'Dominada' : entry.studied.includes(item.n) ? 'Estudiada' : progress.done ? `${progress.done} de ${progress.total}` : 'Sin empezar'
              return (
                <li key={item.n}>
                  <Link to={`${PATH}/${item.n}`} className="pron__set">
                    <b>{item.n}. {item.title}</b>
                    <span>{state}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
          <h2>Semanas 11 y 12: proyecto oral</h2>
          {B1_PROJECT.map((part) => (
            <p key={part.title}><b>{part.title}.</b> {part.prompt}</p>
          ))}
          <RecordButton />
        </>
      )}
    </section>
  )
}

export default RoutePage
