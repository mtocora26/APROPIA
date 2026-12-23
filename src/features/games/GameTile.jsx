import { Link } from 'react-router-dom'
import AplikaIcon from '../../ui/AplikaIcon.jsx'

/** Card of a game in the catalog: what it practises first, then its name and how it is played. */
function GameTile({ game }) {
  return (
    <Link to={game.to} className="gallery-tile">
      <AplikaIcon name={game.icono} size={48} className="gallery-tile__icon" />
      <span className="gallery-tile__title">{game.foco}</span>
      <span className="gallery-tile__what">{game.titulo}</span>
      <span className="gallery-tile__min">
        {game.arcade && <b>Arcade · </b>}{game.mecanica}{game.ejercicios ? ` · ${game.ejercicios} ejercicios` : ''}
      </span>
    </Link>
  )
}

export default GameTile
