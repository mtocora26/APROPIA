import { Link } from 'react-router-dom'
import { APLIKA_GAMES_PATH } from '../../aplika/paths.js'
import Bi from './Bi.jsx'

/** End of a game whose summary is for the tutor only: the students see no results, the tutor opens them apart. */
function GameDone() {
  return (
    <div className="games-stage games-stage--col practice-summary">
      <h2><Bi en="Finished." es="Terminado." /></h2>
      <div className="games-row">
        <Link className="btn-primary" to={APLIKA_GAMES_PATH}><Bi en="Back to games" es="Volver a los juegos" /></Link>
      </div>
    </div>
  )
}

export default GameDone
