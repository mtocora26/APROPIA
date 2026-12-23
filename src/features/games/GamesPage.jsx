import { useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { TOPICS, topicOf } from '../../content/aplika/topics.js'
import { APLIKA_GAMES_HISTORY_PATH, APLIKA_GAMES_PATH } from '../aplika/paths.js'
import TopicPage from '../aplika/TopicPage.jsx'
import AskAnswer from './AskAnswer.jsx'
import ClockLab from './ClockLab.jsx'
import DayOrder from './DayOrder.jsx'
import DaySpinner from './DaySpinner.jsx'
import GameGallery from './GameGallery.jsx'
import { GAMES } from './gamesData.js'
import MemoryMatch from './MemoryMatch.jsx'
import MimeGame from './MimeGame.jsx'
import ClassMenu from './ClassMenu.jsx'
import PracticeGame from './practice/PracticeGame.jsx'
import Scoreboard from './Scoreboard.jsx'
import SentenceBuilder from './SentenceBuilder.jsx'
import TeamChallenge from './TeamChallenge.jsx'
import './games.css'

const DEFAULT_TEAMS = ['Azul', 'Naranja', 'Verde']
const PLAYERS_KEY = 'apropia.gamePlayers'

function loadPlayers() {
  try {
    const saved = JSON.parse(localStorage.getItem(PLAYERS_KEY) ?? '[]')
    return Array.isArray(saved) ? saved.filter((name) => typeof name === 'string') : []
  } catch {
    return []
  }
}

function savePlayers(names) {
  try {
    localStorage.setItem(PLAYERS_KEY, JSON.stringify(names))
  } catch {
    // Names are a convenience; the games work without saving them.
  }
}

/** The tutor runs the games while sharing the screen: pick one from the gallery, play, come back. */
function GamesPage() {
  const { gameId } = useParams()
  const [params] = useSearchParams()
  const [teams, setTeams] = useState(() => DEFAULT_TEAMS.map((name) => ({ name, score: 0 })))
  const [teamCount, setTeamCount] = useState(3)
  const [names, setNames] = useState(loadPlayers)

  const game = gameId ? GAMES.find((item) => item.id === gameId) : null
  if (gameId && !game) return <Navigate to={APLIKA_GAMES_PATH} replace />

  const activeTeams = teams.slice(0, teamCount)
  // Games that draw lots between students need at least two names.
  const drawn = names.length >= 2 ? names : Array.from({ length: 6 }, (_, i) => `Estudiante ${i + 1}`)

  function changeNames(next) {
    setNames(next)
    savePlayers(next)
  }
  function rename(index, name) {
    setTeams((all) => all.map((team, i) => (i === index ? { ...team, name } : team)))
  }
  function point(index, delta) {
    setTeams((all) => all.map((team, i) => (i === index ? { ...team, score: Math.max(0, team.score + delta) } : team)))
  }

  const topic = TOPICS.find((item) => item.id === params.get('tema'))
  if (!game && topic) return <TopicPage key={topic.id} topic={topic} />

  if (!game) {
    return (
      <section className="games">
        <header className="games__head">
          <div>
            <h1>Juegos de clase</h1>
            <p className="games__sub">Todos los juegos, ordenados por el tema que se practica.</p>
          </div>
          <div className="games-bar">
            <ClassMenu names={names} onChange={changeNames} />
            <Link to={APLIKA_GAMES_HISTORY_PATH} className="btn-secondary">Historial</Link>
          </div>
        </header>
        <GameGallery />
      </section>
    )
  }

  return (
    <section className="games">
      <header className="games__head">
        <div>
          <Link to={APLIKA_GAMES_PATH} className="games__back">← Todos los juegos</Link>
          <div className="games__title">
            <h1>{game.label}</h1>
            <p className="games__sub">{topicOf(game.id)?.en ?? game.bloque}</p>
          </div>
        </div>
        {!game.practice && <Scoreboard teams={activeTeams} onRename={rename} onPoint={point} onCount={setTeamCount} />}
        <div className="games-bar">
          <ClassMenu names={names} onChange={changeNames} />
          <details className="games__help">
            <summary>Cómo jugarlo</summary>
            <p className="games__tip">{game.tip}</p>
          </details>
        </div>
      </header>

      <GameBody game={game} teams={activeTeams} drawn={drawn} players={names} onPoint={point} />
    </section>
  )
}

function GameBody({ game, teams, drawn, players, onPoint }) {
  if (game.practice) return <PracticeGame key={game.id} game={game.practice} players={players} />
  switch (game.id) {
    case 'lab': return <ClockLab />
    case 'challenge': return <TeamChallenge teams={teams} onPoint={onPoint} />
    case 'spinner': return <DaySpinner />
    case 'builder': return <SentenceBuilder />
    case 'memory': return <MemoryMatch />
    case 'mime': return <MimeGame players={drawn} teams={teams} onPoint={onPoint} />
    case 'ask': return <AskAnswer players={drawn} />
    case 'order': return <DayOrder />
    default: return null
  }
}

export default GamesPage
