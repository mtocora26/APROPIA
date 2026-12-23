import { useState } from 'react'
import { modality, parseNames } from '../../core/games/players.js'

/** Who is in class today. The tutor types the names; the games take turns between them. */
function PlayersPanel({ names, onChange }) {
  const [text, setText] = useState(names.join(', '))

  function commit(value) {
    setText(value)
    onChange(parseNames(value))
  }

  return (
    <div className="games-players">
      <label className="games-players__field">
        <span>Quiénes juegan hoy (nombre y apellido: así queda en el historial)</span>
        <input className="field" value={text} onChange={(event) => commit(event.target.value)} placeholder="Nombre y apellido, separados por coma (Yireth Ortiz, Juana Moreno)" />
      </label>
      <span className="games-players__mode" aria-live="polite">{modality(names.length)}</span>
    </div>
  )
}

export default PlayersPanel
