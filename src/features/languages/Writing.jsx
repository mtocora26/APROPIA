import { useRef, useState } from 'react'
import { shuffle } from '../../core/arcade/engine.js'
import { writingPrompt } from '../../core/languages/topic.js'
import { ACCENTS, checkWriting, countWords } from '../../core/languages/writing.js'
import { isSpeechAvailable, speechLang } from '../../core/speech/speech.js'
import SpeakButton from '../../ui/SpeakButton.jsx'

/** The keyboard must not fix or complete what the learner is practising. */
const RAW = { spellCheck: false, autoCorrect: 'off', autoCapitalize: 'off', autoComplete: 'off' }

/** A text box with buttons for the letters with accents of the language. */
function AccentField({ language, value, onChange, ...props }) {
  const field = useRef(null)

  function insert(letter) {
    const { selectionStart: from, selectionEnd: to } = field.current
    onChange(value.slice(0, from) + letter + value.slice(to))
    requestAnimationFrame(() => {
      field.current.focus()
      field.current.setSelectionRange(from + 1, from + 1)
    })
  }

  return (
    <>
      <textarea ref={field} className="field" lang={speechLang(language)} value={value} onChange={(event) => onChange(event.target.value)} {...RAW} {...props} />
      {ACCENTS[language] && (
        <div className="lang__accents" role="group" aria-label="Letras con acento">
          {ACCENTS[language].map((letter) => (
            <button key={letter} type="button" className="btn-secondary" onPointerDown={(event) => event.preventDefault()} onClick={() => insert(letter)}>{letter}</button>
          ))}
        </div>
      )}
    </>
  )
}

const VERDICTS = { ok: 'Correcto.', acentos: 'Casi: revisa los acentos.', no: 'No exactamente.' }

/** «frases»: read Spanish and write it. «dictado»: hear it and write it. Only the first try counts; what was missed comes back. */
function Sentences({ topic, activity, onDone, finished }) {
  const dictation = activity.mode === 'dictado'
  const lang = speechLang(topic.language)
  const [queue, setQueue] = useState(() => shuffle(activity.items))
  const [typed, setTyped] = useState('')
  const [verdict, setVerdict] = useState(null)
  const [tried, setTried] = useState({})
  const item = queue[0]
  const right = Object.values(tried).filter(Boolean).length

  function check(event) {
    event?.preventDefault()
    if (verdict || !typed.trim()) return
    const result = checkWriting(typed, item.answers)
    setVerdict(result)
    if (!(item.id in tried)) setTried({ ...tried, [item.id]: result === 'ok' })
  }

  /** `ok`: it goes out of the queue; otherwise it comes back at the end. */
  function next(ok) {
    const following = ok ? queue.slice(1) : [...queue.slice(1), item]
    setQueue(following)
    setTyped('')
    setVerdict(null)
    if (following.length === 0) onDone({ right, total: activity.items.length })
  }

  /** The learner's sentence is also right and was not in the list. */
  function accept() {
    const score = { ...tried, [item.id]: true }
    setTried(score)
    const following = queue.slice(1)
    setQueue(following)
    setTyped('')
    setVerdict(null)
    if (following.length === 0) onDone({ right: Object.values(score).filter(Boolean).length, total: activity.items.length })
  }

  if (dictation && !isSpeechAvailable()) {
    return <p role="alert">Este navegador no puede leer en voz alta, así que el dictado no se puede hacer aquí. Prueba con Chrome o Edge.</p>
  }

  if (!item) {
    return (
      <div className="lang__card">
        <p className="lang__score">{right} de {activity.items.length}</p>
        <p>bien al primer intento.</p>
        {finished && (
          <button type="button" className="btn-secondary" onClick={() => { setQueue(shuffle(activity.items)); setTried({}) }}>Repetir</button>
        )}
      </div>
    )
  }

  return (
    <form className="lang__card" onSubmit={check}>
      <p className="lang__muted">Quedan {queue.length}</p>
      {dictation ? (
        <p className="lang__listen">
          <SpeakButton key={item.id} text={item.answers[0]} lang={lang} label="Escuchar la frase" /> <b>Escribe lo que oyes</b>
        </p>
      ) : (
        <p className="lang__prompt">{item.es}</p>
      )}
      <div className="lang__field">
        <AccentField
          key={item.id}
          language={topic.language}
          value={typed}
          onChange={setTyped}
          rows={2}
          aria-label="Tu respuesta"
          readOnly={Boolean(verdict)}
          onKeyDown={(event) => {
            if (event.key !== 'Enter' || event.shiftKey) return
            event.preventDefault()
            check()
          }}
        />
      </div>
      {!verdict && <button type="submit" className="btn-primary lang__next" disabled={!typed.trim()}>Comprobar</button>}
      {verdict && (
        <>
          <p role="status" className="lang__verdict" data-state={verdict}><b>{VERDICTS[verdict]}</b></p>
          <p lang={lang}><SpeakButton text={item.answers[0]} lang={lang} label="Escuchar la respuesta" /> {item.answers[0]}</p>
          {dictation && item.es && <p className="lang__muted">{item.es}</p>}
          {verdict === 'no' && !dictation && <button type="button" className="btn-secondary" onClick={accept}>Mi frase también es correcta</button>}
          <button type="button" className="btn-primary lang__next" onClick={() => next(verdict === 'ok')}>Siguiente</button>
        </>
      )}
    </form>
  )
}

const MIN_WORDS = 10

/** Free writing: a task, a draft that is saved, a self-check and a request to paste in an AI to be corrected. */
function FreeText({ topic, activity, note = '', onNote, onDone, finished }) {
  const [text, setText] = useState(note)
  const [copied, setCopied] = useState('')
  const lang = speechLang(topic.language)
  const words = countWords(text)
  const min = activity.min ?? MIN_WORDS
  const save = () => text !== note && onNote(text)
  const prompt = writingPrompt(topic, activity, text)

  async function copy() {
    save()
    try {
      await navigator.clipboard.writeText(prompt)
      setCopied('Copiado. Pégalo en el chat de la IA.')
    } catch {
      setCopied('No se pudo copiar. Abre «Ver el pedido» y cópialo a mano.')
    }
  }

  return (
    <div className="lang__card">
      <p>{activity.intro}</p>
      <ul className="lang__steps">{activity.points.map((point) => <li key={point}>{point}</li>)}</ul>
      {activity.example && (
        <details>
          <summary>Ver un ejemplo</summary>
          <p lang={lang}>{activity.example}</p>
        </details>
      )}
      <div className="lang__field" onBlur={save}>
        <AccentField language={topic.language} value={text} onChange={setText} rows={7} aria-label="Tu texto" />
        <p className="lang__muted">{words} {words === 1 ? 'palabra' : 'palabras'} · mínimo {min}</p>
      </div>
      <fieldset className="lang__field">
        <legend><b>Antes de pedir la corrección, revisa</b></legend>
        {activity.checks.map((check) => (
          <label key={check} className="lang__check"><input type="checkbox" /> {check}</label>
        ))}
      </fieldset>
      <section className="lang__block">
        <h2>Que la IA lo corrija</h2>
        <div className="lang__actions">
          <button type="button" className="btn-primary" disabled={words === 0} onClick={copy}>Copiar para corregir</button>
          <a className="btn-secondary" href="https://gemini.google.com/app" target="_blank" rel="noreferrer">Abrir Gemini</a>
          <a className="btn-secondary" href="https://chatgpt.com/" target="_blank" rel="noreferrer">Abrir ChatGPT</a>
        </div>
        {copied && <p role="status">{copied}</p>}
        <details>
          <summary>Ver el pedido</summary>
          <p className="lang__instruction">{prompt}</p>
        </details>
      </section>
      {!finished && <button type="button" className="btn-primary" disabled={words < min} onClick={() => { save(); onDone() }}>Ya lo escribí</button>}
    </div>
  )
}

function Writing(props) {
  return props.activity.mode === 'texto' ? <FreeText {...props} /> : <Sentences {...props} />
}

export default Writing
