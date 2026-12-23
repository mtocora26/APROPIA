import { modality } from '../../core/games/players.js'
import PlayersPanel from './PlayersPanel.jsx'

/** "Clase · Pareja · Ana, Luis": who plays today, as a small dropdown in the page header. */
function ClassMenu({ names, onChange }) {
  return (
    <details className="games__help">
      <summary>
        <span>Clase</span> {[modality(names.length), ...names].join(' · ')}
      </summary>
      <PlayersPanel names={names} onChange={onChange} />
    </details>
  )
}

export default ClassMenu
