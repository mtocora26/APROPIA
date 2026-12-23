import Icon from './Icon.jsx'
import { useDictation } from './useDictation.js'
import './dictation.css'

/**
 * A microphone next to a text field: speak instead of typing. Hidden where
 * the browser cannot transcribe.
 */
function DictationButton({ value, onChange, disabled = false, lang }) {
  const dictation = useDictation({ value, onChange, lang })
  if (!dictation.supported) return null

  return (
    <span className="dictation">
      <button
        type="button"
        className={`dictation__button${dictation.listening ? ' dictation__button--on' : ''}`}
        onClick={dictation.listening ? dictation.stop : dictation.start}
        disabled={disabled}
        aria-pressed={dictation.listening}
      >
        <Icon name={dictation.listening ? 'stop' : 'mic'} size={18} />
        {dictation.listening ? 'Escuchando… toca para parar' : 'Dictar'}
      </button>
      {dictation.error && (
        <span className="dictation__error" role="alert">
          {dictation.error}
        </span>
      )}
    </span>
  )
}

export default DictationButton
