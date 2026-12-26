import { useEffect, useState } from 'react'
import { isKokoroRunning, KOKORO_VOICE, listVoices, preferredVoiceName, setPreferredVoice, speechLang } from '../../core/speech/speech.js'
import SpeakButton from '../../ui/SpeakButton.jsx'

/** Elegir con qué voz del navegador se lee un idioma, en este dispositivo. */
function VoicePicker({ language = 'en', sample = 'I worked late, and the apple was on the table.' }) {
  const [voices, setVoices] = useState([])
  const [name, setName] = useState(() => preferredVoiceName(language))

  const [running, setRunning] = useState(true)

  useEffect(() => {
    if (name !== KOKORO_VOICE) return undefined
    let alive = true
    isKokoroRunning().then((ok) => alive && setRunning(ok))
    return () => {
      alive = false
    }
  }, [name])

  useEffect(() => {
    let alive = true
    listVoices(language).then((list) => alive && setVoices(list))
    return () => {
      alive = false
    }
  }, [language])

  return (
    <div className="pron__voice">
      <label>
        Voz
        <select
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            setPreferredVoice(language, event.target.value)
          }}
        >
          <option value="">Automática{voices[0] ? ` (${voices[0].name})` : ''}</option>
          <option value={KOKORO_VOICE}>Kokoro (este computador)</option>
          {voices.map((voice) => (
            <option key={voice.name} value={voice.name}>{voice.name} · {voice.lang}</option>
          ))}
        </select>
      </label>
      <SpeakButton text={sample} lang={speechLang(language)} label="Probar la voz" />
      {name === KOKORO_VOICE && !running && (
        <p role="status" className="pron__muted">
          Kokoro no responde: suena la voz del navegador. Enciéndelo con tools/kokoro-server/iniciar.bat.
        </p>
      )}
    </div>
  )
}

export default VoicePicker
