import { useEffect, useRef, useState } from 'react'
import { clipboardPrompt, tutorPrompt } from '../../core/saber/tutorPrompts.js'

const AI_TIMEOUT_MS = 60_000

/**
 * Comentario de la IA sobre un ensayo, una lectura o una pregunta. Si la IA de Apropia no responde, «Copiar para otra
 * IA» deja en el portapapeles el mismo pedido completo, para pegarlo en cualquier chat.
 */
function AiComment({ tipo, datos, label, disabled = false }) {
  const [status, setStatus] = useState('idle') // idle | loading | done
  const [parts, setParts] = useState([])
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [manual, setManual] = useState('')
  const request = useRef(null)
  const prompt = tutorPrompt(tipo, datos)
  const off = disabled || !prompt

  useEffect(() => () => request.current?.abort(), [])

  async function ask() {
    const controller = new AbortController()
    request.current = controller
    setStatus('loading')
    setError('')
    setNotice('')
    try {
      const response = await fetch('/api/comentar-saber', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tipo, datos }),
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(AI_TIMEOUT_MS)]),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok || !Array.isArray(data.partes)) throw new Error(data.error || 'La IA no pudo responder.')
      setParts(data.partes)
      setStatus('done')
    } catch (failure) {
      if (controller.signal.aborted) return
      const reason = failure.name === 'TimeoutError' ? 'La IA tardó demasiado.' : failure instanceof TypeError ? 'No pudimos conectar con la IA.' : failure.message
      setError(`${reason} Tu texto sigue aquí. Puedes intentar de nuevo o copiar el pedido y pegarlo en otra IA.`)
      setStatus('idle')
    }
  }

  async function copy() {
    const text = clipboardPrompt(prompt)
    try {
      await navigator.clipboard.writeText(text)
      setManual('')
      setNotice('Copiado. Pégalo en ChatGPT, Gemini o Claude.')
    } catch {
      setNotice('El navegador no dejó copiar. Selecciona el texto y cópialo.')
      setManual(text)
    }
  }

  return (
    <div className="saber-ai">
      <div className="saber-actions">
        <button type="button" className="btn-secondary" onClick={ask} disabled={off || status === 'loading'}>
          {status === 'loading' ? 'Leyendo…' : label}
        </button>
        <button type="button" className="btn-secondary" onClick={copy} disabled={off}>Copiar para otra IA</button>
      </div>
      <p role="status" className="saber-route__source">{notice}</p>
      {error && <p role="alert" className="saber-error">{error}</p>}
      {manual && <textarea className="field" rows={6} readOnly value={manual} aria-label="Pedido para otra IA" onFocus={(e) => e.target.select()} />}
      {status === 'done' && (
        <div className="saber-ai__answer" aria-live="polite">
          {parts.map((part, i) => (
            <section key={i}>
              <h4>{part.titulo}</h4>
              <p>{part.texto}</p>
            </section>
          ))}
          <p className="saber-route__source">Es una orientación de la IA y puede equivocarse. No es un puntaje del ICFES.</p>
        </div>
      )}
    </div>
  )
}

export default AiComment
