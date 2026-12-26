import { useEffect, useRef, useState } from 'react'
import Icon from '../../ui/Icon.jsx'

/** Grabarse y oírse para comparar con el modelo. El audio se queda en la página: no se sube ni se guarda. */
function RecordButton() {
  const [recording, setRecording] = useState(false)
  const [audio, setAudio] = useState(null)
  const [error, setError] = useState('')
  const recorder = useRef(null)

  useEffect(() => () => {
    if (recorder.current?.state === 'recording') recorder.current.stop()
  }, [])
  useEffect(() => () => audio && URL.revokeObjectURL(audio), [audio])

  if (typeof MediaRecorder === 'undefined' || !navigator.mediaDevices) return null

  async function start() {
    setError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const next = new MediaRecorder(stream)
      const chunks = []
      next.ondataavailable = (event) => chunks.push(event.data)
      next.onstop = () => {
        stream.getTracks().forEach((track) => track.stop())
        setRecording(false)
        setAudio(URL.createObjectURL(new Blob(chunks, { type: next.mimeType })))
      }
      next.start()
      recorder.current = next
      setRecording(true)
    } catch {
      setError('No pude usar el micrófono. Revisa el permiso del navegador.')
    }
  }

  return (
    <div className="pron__record">
      <button type="button" className="btn-secondary" aria-pressed={recording} onClick={recording ? () => recorder.current.stop() : start}>
        <Icon name={recording ? 'stop' : 'mic'} size={18} /> {recording ? 'Parar' : 'Grabarme'}
      </button>
      {audio && !recording && <audio controls src={audio} aria-label="Tu grabación" />}
      {error && <p role="alert">{error}</p>}
    </div>
  )
}

export default RecordButton
