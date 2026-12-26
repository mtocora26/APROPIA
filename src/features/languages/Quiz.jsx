import { useEffect, useState } from 'react'
import { shuffle } from '../../core/arcade/engine.js'
import { isSpeechAvailable, speechLang } from '../../core/speech/speech.js'
import SpeakButton from '../../ui/SpeakButton.jsx'

/** «practica» shows a sentence with a gap; «oido» only plays one of the options, chosen at random. */
function prepare(items, listening) {
  return shuffle(items).map((item) => (listening ? { ...item, answer: shuffle(item.options)[0] } : { ...item, options: shuffle(item.options) }))
}

/** Choose the answer. Only the first try counts; what was missed comes back at the end. */
function Quiz({ topic, activity, onDone, finished }) {
  const listening = activity.kind === 'oido'
  const lang = speechLang(topic.language)
  const [queue, setQueue] = useState(() => prepare(activity.items, listening))
  const [choice, setChoice] = useState(null)
  const [tried, setTried] = useState({})
  const item = queue[0]
  const right = Object.values(tried).filter(Boolean).length

  function choose(option) {
    if (choice || !item) return
    setChoice(option)
    if (!(item.id in tried)) setTried({ ...tried, [item.id]: option === item.answer })
  }

  function next() {
    const rest = queue.slice(1)
    const following = choice === item.answer ? rest : [...rest, item]
    setQueue(following)
    setChoice(null)
    if (following.length === 0) onDone({ right, total: activity.items.length })
  }

  // En el computador: los números eligen; Espacio o Enter sigue.
  useEffect(() => {
    const onKey = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.target.closest('button, input, textarea, select, a, audio')) return
      const option = item?.options[Number(event.key) - 1]
      if (option) choose(option)
      else if (choice && (event.key === ' ' || event.key === 'Enter')) {
        event.preventDefault()
        next()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  if (listening && !isSpeechAvailable()) {
    return <p role="alert">Este navegador no puede leer en voz alta, así que esta actividad no se puede hacer aquí. Prueba con Chrome o Edge.</p>
  }

  if (!item) {
    return (
      <div className="lang__card">
        <p className="lang__score">{right} de {activity.items.length}</p>
        <p>bien al primer intento.</p>
        {finished && (
          <button type="button" className="btn-secondary" onClick={() => { setQueue(prepare(activity.items, listening)); setTried({}) }}>Repetir</button>
        )}
      </div>
    )
  }

  const spoken = listening ? item.answer : item.prompt.replace('___', item.answer)

  return (
    <div className="lang__card">
      <p className="lang__muted">Quedan {queue.length}</p>
      {listening ? (
        <p className="lang__listen">
          <SpeakButton key={queue.length} text={item.answer} lang={lang} label="Escuchar la frase" /> <b>¿Cuál oíste?</b>
        </p>
      ) : (
        <>
          <p className="lang__prompt" lang={lang}>{item.prompt}</p>
          {item.es && <p className="lang__muted">{item.es}</p>}
        </>
      )}
      <div className="lang__options">
        {item.options.map((option) => (
          <button
            key={option}
            type="button"
            lang={lang}
            className="btn-secondary lang__option"
            data-state={choice ? (option === item.answer ? 'ok' : option === choice ? 'no' : undefined) : undefined}
            disabled={Boolean(choice)}
            onClick={() => choose(option)}
          >
            {option}
          </button>
        ))}
      </div>
      {choice && (
        <>
          <p role="status"><b>{choice === item.answer ? 'Correcto.' : 'No.'}</b> {item.why}</p>
          {listening ? (
            <ul className="lang__compare">
              {item.options.map((option) => (
                <li key={option} lang={lang}><SpeakButton text={option} lang={lang} label={`Escuchar: ${option}`} /> {option}</li>
              ))}
            </ul>
          ) : (
            <p lang={lang}><SpeakButton text={spoken} lang={lang} label="Escuchar la frase" /> {spoken}</p>
          )}
          <button type="button" className="btn-primary lang__next" onClick={next}>Siguiente</button>
        </>
      )}
    </div>
  )
}

export default Quiz
