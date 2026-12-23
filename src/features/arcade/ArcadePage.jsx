import { Link, Navigate, useParams } from 'react-router-dom'
import { topicOf } from '../../content/aplika/topics.js'
import { arcadeGame } from '../../content/arcade/games.js'
import { APLIKA_GAMES_PATH } from '../aplika/paths.js'
import ArcadeGame from './ArcadeGame.jsx'
import './arcade.css'

const KEYS = [
  ['1 2 3 4', 'elegir (en «producir»: 1 bien, 2 no)'],
  ['Espacio', 'avanzar'],
  ['H', 'pista'],
  ['R', 'revelar'],
  ['S', 'saltar'],
  ['Z', 'deshacer'],
  ['M', 'sonido'],
]

/** One arcade game on the shared screen. The list of games is the catalog in /aplika/juegos. */
function ArcadePage() {
  const { gameId } = useParams()
  const game = arcadeGame(gameId)
  if (!game) return <Navigate to={APLIKA_GAMES_PATH} replace />

  return (
    <section className="arcade-page arcade-page--play">
      <div className="arcade-page__bar">
        <Link to={APLIKA_GAMES_PATH} className="games__back">← Todos los juegos</Link>
        <details className="arcade-help">
          <summary>Teclas</summary>
          <dl className="arcade-keys">
            {KEYS.map(([key, what]) => (
              <div key={key}><dt><kbd>{key}</kbd></dt><dd>{what}</dd></div>
            ))}
          </dl>
        </details>
      </div>
      <ArcadeGame key={game.id} game={game} topic={topicOf(game.id)} />
    </section>
  )
}

export default ArcadePage
