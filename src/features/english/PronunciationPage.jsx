import { useEffect, useState } from 'react'
import { appEvents } from '../../app/appEvents.js'
import { PRONUNCIATION_SETS } from '../../content/english/pronunciation.js'
import { PRONUNCIATION_THEORY } from '../../content/english/theory.js'
import { isLearned, pickSession, recordAnswer } from '../../core/english/pronunciation.js'
import { APP_EVENTS } from '../../core/events/eventBus.js'
import { isOwnProfile, recordActivity } from '../../core/gamification/activity.js'
import { localDateKey } from '../../core/gamification/playerStats.js'
import { isSpeechAvailable } from '../../core/speech/speech.js'
import DictationButton from '../../ui/DictationButton.jsx'
import SpeakButton from '../../ui/SpeakButton.jsx'
import { useStudents } from '../students/studentContext.js'
import EnglishNav from './EnglishNav.jsx'
import RecordButton from './RecordButton.jsx'
import Theory from './Theory.jsx'
import VoicePicker from './VoicePicker.jsx'
import './pronunciation.css'

const KEY = 'apropia.pronunciacion'

function readAll() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return data?.version === 1 ? data.students : {}
  } catch {
    return {}
  }
}

/** Decirlo: modelo, grabarse y comparar, y ver qué entiende el dictado. */
function SayIt({ item }) {
  const [heard, setHeard] = useState('')
  return (
    <div className="pron__say">
      <h2>Ahora dilo</h2>
      <p className="pron__sentence" lang="en">
        {item.sentence} <SpeakButton text={item.sentence} lang="en-US" label="Escuchar la frase" />
      </p>
      <p className="pron__muted">{item.es}</p>
      <RecordButton />
      <DictationButton value={heard} onChange={setHeard} lang="en-US" />
      {heard && (
        <p className="pron__muted">
          El navegador entendió: <span lang="en">{heard}</span>. Adivina por el contexto; no califica tus sonidos.
        </p>
      )}
    </div>
  )
}

/** Una sesión: clasificar el sonido y decirlo. Lo fallado vuelve al final hasta acertarlo. */
function Session({ set, blind, studentId, progress, onSave, onExit }) {
  const [queue, setQueue] = useState(() => pickSession(set.items, progress, localDateKey(new Date())))
  const [total] = useState(queue.length)
  const [answered, setAnswered] = useState(() => new Set())
  const [choice, setChoice] = useState(null)
  const [turn, setTurn] = useState(0)
  const item = queue[0]

  function choose(sound) {
    if (choice || !item) return
    setChoice(sound)
    if (answered.has(item.id)) return
    setAnswered(new Set(answered).add(item.id))
    onSave(item.id, sound === item.sound)
    if (isOwnProfile(studentId)) {
      recordActivity(1)
      appEvents.emit(APP_EVENTS.PROGRESS_SAVED)
    }
  }

  function next() {
    const rest = queue.slice(1)
    setQueue(choice === item.sound ? rest : [...rest, item])
    setChoice(null)
    setTurn(turn + 1)
  }

  // En el computador: 1, 2 o 3 eligen; Espacio o Enter sigue.
  useEffect(() => {
    const onKey = (event) => {
      if (event.target.closest('button, input, audio, a')) return
      const sound = set.sounds[Number(event.key) - 1]
      if (sound) choose(sound.id)
      else if (choice && (event.key === ' ' || event.key === 'Enter')) {
        event.preventDefault()
        next()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  if (!item) {
    return (
      <div className="pron__card">
        <h2>Sesión terminada</h2>
        <p>Practicaste {total} {total === 1 ? 'palabra' : 'palabras'}. Cada una queda aprendida al acertarla en tres días distintos.</p>
        <button type="button" className="btn-primary" onClick={onExit}>Volver</button>
      </div>
    )
  }

  const right = choice === item.sound
  const hidden = blind && !choice
  const rule = set.sounds.find((sound) => sound.id === item.sound)

  return (
    <div className="pron__card">
      <p className="pron__muted">{set.title} · quedan {queue.length}</p>
      <p className="pron__word" lang="en">
        {hidden ? <span lang="es">¿Qué oyes?</span> : item.show} <SpeakButton key={turn} text={item.say} lang="en-US" label={hidden ? 'Escuchar la palabra' : `Escuchar ${item.say}`} />
      </p>
      <fieldset className="pron__options">
        <legend>{set.question}</legend>
        {set.sounds.map((sound) => (
          <button
            key={sound.id}
            type="button"
            className="btn-secondary pron__option"
            data-state={choice && (sound.id === item.sound ? 'ok' : sound.id === choice ? 'no' : undefined)}
            aria-pressed={choice === sound.id}
            disabled={Boolean(choice)}
            onClick={() => choose(sound.id)}
          >
            {sound.label}
          </button>
        ))}
      </fieldset>
      {choice && (
        <>
          <p role="status" className="pron__feedback">
            <b>{right ? 'Correcto.' : `No. Es ${rule.label}.`}</b> {item.note ?? rule.rule}
          </p>
          <SayIt key={turn} item={item} />
          <button type="button" className="btn-primary pron__next" onClick={next}>Siguiente</button>
        </>
      )}
      <Theory title="Por qué se pronuncia así" blocks={PRONUNCIATION_THEORY[set.id]} />
      <button type="button" className="pron__exit" onClick={onExit}>Salir</button>
    </div>
  )
}

/** Pronunciación: escuchar, elegir el sonido, decirlo y usarlo en una frase. */
function PronunciationPage() {
  const { activeStudent } = useStudents()
  const [all, setAll] = useState(readAll)
  const [setId, setSetId] = useState(null)
  const [error, setError] = useState('')
  const [listenOnly, setListenOnly] = useState(true)
  const canListen = isSpeechAvailable()
  const progress = all[activeStudent.id] ?? {}
  const current = PRONUNCIATION_SETS.find((set) => set.id === setId)

  function save(itemId, ok) {
    const students = readAll()
    const next = { ...students, [activeStudent.id]: recordAnswer(students[activeStudent.id] ?? {}, itemId, ok, localDateKey(new Date())) }
    setAll(next)
    try {
      localStorage.setItem(KEY, JSON.stringify({ version: 1, students: next }))
      setError('')
    } catch {
      setError('No se pudo guardar tu respuesta.')
    }
  }

  return (
    <section className="pron">
      <EnglishNav />
      <h1>Pronunciación</h1>
      {error && <p role="alert">{error}</p>}
      <VoicePicker />
      {canListen && (
        <label className="pron__check">
          <input type="checkbox" checked={listenOnly} onChange={() => setListenOnly(!listenOnly)} /> Solo oír: la palabra aparece después de responder
        </label>
      )}
      {current ? (
        <Session key={`${activeStudent.id}-${current.id}`} set={current} blind={canListen && listenOnly} studentId={activeStudent.id} progress={progress} onSave={save} onExit={() => setSetId(null)} />
      ) : (
        <ul className="pron__sets">
          {PRONUNCIATION_SETS.map((set) => (
            <li key={set.id}>
              <button type="button" className="pron__set" onClick={() => setSetId(set.id)}>
                <b>{set.title}</b>
                <span>{set.items.filter((item) => isLearned(progress[item.id])).length} de {set.items.length} aprendidas</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {!current && PRONUNCIATION_SETS.map((set) => (
        <Theory key={set.id} title={`Teoría: ${set.title}`} blocks={PRONUNCIATION_THEORY[set.id]} />
      ))}
    </section>
  )
}

export default PronunciationPage
