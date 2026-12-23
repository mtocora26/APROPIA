import { useState } from 'react'
import DictationButton from '../../ui/DictationButton.jsx'

const AI_TIMEOUT_MS = 15_000
// One or two sentences: long enough to explain, short enough to judge fast.
const MAX_CHARS = 600
const MIN_CHARS = 10

/**
 * "Explica con tus palabras" with AI feedback. The AI says what is right and
 * what is missing; the page shows a possible answer only after this one is
 * sent. Answers `{ verdict, good, missing, text }`. Failed evaluations keep
 * the explanation available for editing and retrying, and offer an honest way
 * on: `{ verdict: 'skipped', text }` scores nothing and says so.
 */
function ExplanationAnswer({ exercise, onAnswer, disabled, onHint, onChecking }) {
  const [text, setText] = useState('')
  const [status, setStatus] = useState('writing') // writing | checking | sent
  const [error, setError] = useState('')
  const [showHint, setShowHint] = useState(false)
  const hint = exercise.hints?.[0]
  const ready = text.trim().length >= MIN_CHARS

  async function send() {
    if (disabled || !ready || status !== 'writing') return
    setError('')
    setStatus('checking')
    onChecking?.(true)
    try {
      const response = await fetch('/api/evaluar-explicacion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: exercise.prompt, modelAnswer: exercise.modelAnswer, answer: text }),
        signal: AbortSignal.timeout(AI_TIMEOUT_MS),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || 'La IA no pudo evaluar tu explicación. Intenta de nuevo.')
      if (!['ok', 'partial', 'miss'].includes(data.verdict)) {
        throw new Error('La evaluación llegó incompleta. Intenta de nuevo.')
      }
      setStatus('sent')
      onAnswer({ verdict: data.verdict, good: data.good, missing: data.missing, text })
    } catch (failure) {
      setError(failure.name === 'TimeoutError'
        ? 'La evaluación tardó demasiado. Tu explicación sigue aquí; vuelve a enviarla.'
        : failure instanceof TypeError
          ? 'No pudimos conectar con la IA. Revisa tu conexión y vuelve a enviar tu explicación.'
          : failure.message)
      setStatus('writing')
    } finally {
      onChecking?.(false)
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      send()
    }
  }

  const locked = disabled || status !== 'writing'

  return (
    <form
      className="reto-explain"
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
    >
      <label className="reto-explain__label" htmlFor="reto-explain-text">
        Escríbelo con tus palabras, en una o dos frases
      </label>
      <textarea
        id="reto-explain-text"
        rows={4}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        disabled={locked}
        maxLength={MAX_CHARS}
        placeholder="Puedes empezar con «Porque…» o «Significa que…»"
        aria-describedby="reto-explain-help"
        autoFocus
      />
      <div className="reto-explain__meta" id="reto-explain-help">
        {/* Speaking is faster than typing on a booth laptop. */}
        <DictationButton value={text} onChange={(said) => setText(said.slice(0, MAX_CHARS))} disabled={locked} />
        {hint && !locked && (
          showHint ? (
            <p className="reto-explain__hint">
              <span className="label">Pista</span> {hint}
            </p>
          ) : (
            <button
              type="button"
              className="reto-explain__hint-toggle"
              onClick={() => {
                setShowHint(true)
                onHint?.()
              }}
            >
              Ver una pista
            </button>
          )
        )}
        <span className="reto-explain__count">
          {text.length} / {MAX_CHARS}
        </span>
      </div>

      {error && <p className="reto-explain__note" role="alert">{error}</p>}

      <div className="reto-explain__actions">
        <button type="submit" className="btn-primary" disabled={locked || !ready}>
          {{ checking: 'La IA está leyendo…', sent: 'Explicación enviada' }[status] ?? (error ? 'Reintentar evaluación' : 'Enviar explicación')}
        </button>
        {error && status === 'writing' && (
          <button type="button" className="reto-explain__skip" onClick={() => onAnswer({ verdict: 'skipped', text })}>
            Seguir sin la IA
          </button>
        )}
        {status === 'writing' && !error && <span className="reto-explain__shortcut">Ctrl + Enter para enviar</span>}
      </div>
    </form>
  )
}

export default ExplanationAnswer
