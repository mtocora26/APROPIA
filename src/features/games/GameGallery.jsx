import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LEVELS, topicPlace } from '../../content/aplika/topics.js'
import { CATALOG, MECHANICS, NO_TOPIC, catalogByTopic } from '../aplika/gameCatalog.js'
import { aplikaTopicPath } from '../aplika/paths.js'
import { loadResources } from '../aplika/topicResources.js'
import GameTile from './GameTile.jsx'

const LEVEL_KEY = 'apropia.gameLevel'

function loadLevel() {
  try {
    const saved = localStorage.getItem(LEVEL_KEY)
    return LEVELS.includes(saved) ? saved : ''
  } catch {
    return ''
  }
}

const gamesIn = (groups) => groups.reduce((sum, group) => sum + group.games.length, 0)

function MaterialLink({ topic, count }) {
  return (
    <Link to={aplikaTopicPath(topic.id)} className="gallery__material" aria-label={`${count > 0 ? `Material (${count})` : 'Agregar material'}: ${topic.es}`}>
      {count > 0 ? `Material (${count}) →` : 'Agregar material →'}
    </Link>
  )
}

/** The single catalog: arcade and earlier games together, grouped by the topic they practise. The level is remembered. */
function GameGallery() {
  const [nivel, setNivel] = useState(loadLevel)
  const [mecanica, setMecanica] = useState('')
  const [texto, setTexto] = useState('')
  const [resources] = useState(() => loadResources().resources)
  const groups = catalogByTopic({ nivel, mecanica, texto })
  const found = gamesIn(groups)

  function pickLevel(value) {
    setNivel(value)
    try {
      localStorage.setItem(LEVEL_KEY, value)
    } catch {
      // The level is a convenience; the page works without remembering it.
    }
  }

  function clear() {
    pickLevel('')
    setMecanica('')
    setTexto('')
  }

  return (
    <div className="gallery">
      <div className="gallery__filters">
        <div className="gallery__levels" role="group" aria-label="Nivel">
          {['', ...LEVELS].map((level) => (
            <button key={level} type="button" className="gallery-tab" aria-pressed={nivel === level} onClick={() => pickLevel(level)}>
              {level || 'Todos'} <span className="gallery-tab__n">{level ? gamesIn(catalogByTopic({ nivel: level })) : CATALOG.length}</span>
            </button>
          ))}
        </div>
        <label className="gallery__field">
          Buscar tema
          <input type="search" value={texto} onChange={(event) => setTexto(event.target.value)} placeholder="pasado, compras, used to" />
        </label>
        <label className="gallery__field">
          Cómo se juega
          <select value={mecanica} onChange={(event) => setMecanica(event.target.value)}>
            <option value="">Todas las formas</option>
            {MECHANICS.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>

      <p className="gallery__count" role="status">
        {found === 0 ? 'Ningún juego coincide.' : `${found} ${found === 1 ? 'juego' : 'juegos'} en ${groups.length} ${groups.length === 1 ? 'tema' : 'temas'}`}
        {(nivel || mecanica || texto) && <button type="button" className="gallery__clear" onClick={clear}>Quitar filtros</button>}
      </p>

      {groups.map(({ topic, games }) => (
        <section key={topic.id} className="gallery__group" aria-labelledby={`tema-${topic.id}`}>
          <header className="gallery__topic">
            <h2 id={`tema-${topic.id}`}>{topic.es}</h2>
            <p>{topic.en !== topic.es && <span lang="en">{topic.en} · </span>}{topic.nivel && topicPlace(topic)}</p>
            {topic !== NO_TOPIC && <MaterialLink topic={topic} count={resources.filter((item) => item.tema === topic.id).length} />}
          </header>
          {games.length === 0 ? <p className="gallery__empty">Todavía no hay juegos de este tema.</p> : (
            <ul className="gallery__tiles">
              {games.map((game) => <li key={game.id}><GameTile game={game} /></li>)}
            </ul>
          )}
        </section>
      ))}
    </div>
  )
}

export default GameGallery
