import { useEffect, useRef, useState } from 'react'

/**
 * Voice to text with the browser's speech recognition (Chrome, Edge, Safari).
 * Where it does not exist (Firefox) `supported` is false and the caller hides
 * the button. In Chrome the audio is transcribed by Google's servers.
 *
 * What is said is appended to the text there was when dictation started, and
 * shown as it is recognized.
 */
const Recognition = typeof window === 'undefined' ? null : window.SpeechRecognition || window.webkitSpeechRecognition

const ERRORS = {
  'not-allowed': 'Permite el micrófono en el navegador para dictar.',
  'service-not-allowed': 'Permite el micrófono en el navegador para dictar.',
  'no-speech': 'No te escuché. Toca el micrófono y habla otra vez.',
  'audio-capture': 'No encontramos un micrófono.',
  network: 'El dictado necesita internet.',
}

/** The text there was before dictating, plus what has been said so far. */
export function mergeDictation(base, transcripts) {
  const said = transcripts.join(' ').replace(/\s+/g, ' ').trim()
  const before = base.trimEnd()
  if (!said) return before
  return before ? `${before} ${said}` : said
}

export function useDictation({ value, onChange, lang = 'es-CO' }) {
  const [listening, setListening] = useState(false)
  const [error, setError] = useState('')
  const recognition = useRef(null)
  const latest = useRef({ value, onChange })

  useEffect(() => {
    latest.current = { value, onChange }
  })

  useEffect(() => () => recognition.current?.abort(), [])

  function start() {
    if (!Recognition || listening) return
    const base = latest.current.value
    const engine = new Recognition()
    engine.lang = lang
    engine.continuous = true
    engine.interimResults = true

    engine.onresult = (event) => {
      latest.current.onChange(mergeDictation(base, Array.from(event.results, (result) => result[0].transcript)))
    }
    engine.onerror = (event) => {
      if (event.error !== 'aborted') setError(ERRORS[event.error] ?? 'El dictado falló. Intenta de nuevo o escribe.')
    }
    engine.onend = () => {
      setListening(false)
      recognition.current = null
    }

    setError('')
    recognition.current = engine
    setListening(true)
    engine.start()
  }

  function stop() {
    recognition.current?.stop()
  }

  return { supported: Boolean(Recognition), listening, error, start, stop }
}
