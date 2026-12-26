import { useState } from 'react'

/** El contexto de una pregunta: título, texto, imagen y tabla del cuadernillo. `full`: sin recortar el texto. */
export function ContextBox({ context, full = false }) {
  const [open, setOpen] = useState(false)
  if (!context) return null
  const long = !full && (context.body ?? '').length > 620
  return (
    <div className="saber-context">
      {context.title && <strong>{context.title}</strong>}
      {context.body && (
        <p className={`saber-context__body${long && !open ? ' saber-context__body--clip' : ''}`}>{context.body}</p>
      )}
      {long && (
        <button type="button" className="saber-link" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? 'Leer menos' : 'Leer más'}
        </button>
      )}
      {context.image && <img className="saber-context__image" src={context.image.src} alt={context.image.alt || context.title || 'Imagen del cuadernillo'} />}
      {context.wordBank && (
        <ul className="saber-wordbank" aria-label="Banco de palabras">
          {context.wordBank.map((w) => (
            <li key={w.key}>
              <b>{w.key}</b> {w.text}
            </li>
          ))}
        </ul>
      )}
      {context.table && (
        <div className="saber-table" tabIndex={0} role="region" aria-label="Tabla de datos">
          <table>
            <thead>
              <tr>
                {context.table.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {context.table.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

/**
 * Pregunta con sus opciones. `revealed`: muestra cuál era la correcta y cuál se eligió.
 * El padre cambia la `key` por pregunta para reiniciar el estado.
 */
function QuestionView({ question, context, selected, revealed, disabled, onSelect }) {
  const [picked, setTab] = useState(null)
  // Un caso corto se lee junto a la pregunta; uno largo o con tabla va en su propia pestaña.
  const split = Boolean(context && (context.table || context.image || context.wordBank || (context.body ?? '').length > 280))
  const tab = picked ?? (revealed ? 'pregunta' : 'caso')

  return (
    <div className={`saber-question${split ? ` saber-question--split saber-question--${tab}` : ''}`}>
      {split && (
        <div className="saber-switch" role="group" aria-label="Ver el caso o la pregunta">
          {[['caso', 'Caso'], ['pregunta', 'Pregunta']].map(([id, label]) => (
            <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>
      )}
      <ContextBox context={context} />
      <p className="saber-question__prompt">{question.prompt}</p>
      <ol className="saber-options">
        {question.options.map((option, index) => {
          const isCorrect = revealed && option.key === question.correctOption
          const isWrong = revealed && option.key === selected && option.key !== question.correctOption
          return (
            <li key={option.key}>
              <button
                type="button"
                className={`saber-option${selected === option.key ? ' saber-option--picked' : ''}${isCorrect ? ' saber-option--correct' : ''}${isWrong ? ' saber-option--wrong' : ''}`}
                disabled={disabled}
                onClick={() => onSelect(option.key)}
                aria-keyshortcuts={String(index + 1)}
              >
                <b>{option.key}</b>
                <span>{option.text}</span>
                {isCorrect && <em className="saber-option__tag saber-option__tag--ok">Correcta</em>}
                {isWrong && <em className="saber-option__tag saber-option__tag--bad">Tu respuesta</em>}
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export default QuestionView
