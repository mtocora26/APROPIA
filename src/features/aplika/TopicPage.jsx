import { useState } from 'react'
import { Link } from 'react-router-dom'
import { topicPlace } from '../../content/aplika/topics.js'
import { RESOURCE_TYPES, createResource, playerFor, typeLabel } from '../../core/resources/resource.js'
import GameTile from '../games/GameTile.jsx'
import { CATALOG } from './gameCatalog.js'
import { APLIKA_GAMES_PATH } from './paths.js'
import { loadResources, resourceRepository } from './topicResources.js'
import './topic.css'

/** The open resource, large for the shared screen. Pages that cannot be embedded open in a new tab. */
function Player({ resource }) {
  const player = playerFor(resource.url)
  return (
    <figure className="topic-player">
      {player?.kind === 'marco' && (
        <iframe key={player.src} src={player.src} title={resource.titulo} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
      )}
      {player?.kind === 'imagen' && <img src={player.src} alt={resource.titulo} />}
      {player?.kind === 'video' && <video key={player.src} src={player.src} controls />}
      {player?.kind === 'audio' && <audio key={player.src} src={player.src} controls />}
      {!player && <p>Esta página se abre en otra pestaña.</p>}
      <figcaption>
        <span>{resource.titulo}</span>
        <a href={resource.url} target="_blank" rel="noreferrer" className={player ? 'topic-player__out' : 'btn-primary'}>Abrir en otra pestaña</a>
      </figcaption>
    </figure>
  )
}

const EMPTY = { url: '', titulo: '', tipo: '' }

function AddResource({ topic, onAdd }) {
  const [form, setForm] = useState(EMPTY)
  const [message, setMessage] = useState(null)
  const field = (name) => ({ value: form[name], onChange: (event) => setForm((current) => ({ ...current, [name]: event.target.value })) })

  function submit(event) {
    event.preventDefault()
    try {
      onAdd(createResource({ ...form, tema: topic.id, id: crypto.randomUUID().slice(0, 8), createdAt: new Date().toISOString() }))
      setForm(EMPTY)
      setMessage(null)
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <details className="topic-add">
      <summary>Agregar un recurso</summary>
      <form onSubmit={submit} noValidate>
        <label>Enlace de YouTube, Drive u otra página<input className="field" type="url" {...field('url')} placeholder="https://" /></label>
        <label>Nombre<input className="field" {...field('titulo')} maxLength={100} /></label>
        <label>
          Tipo
          <select className="field" {...field('tipo')}>
            <option value="">Detectar</option>
            {RESOURCE_TYPES.map((type) => <option key={type.id} value={type.id}>{type.label}</option>)}
          </select>
        </label>
        <button type="submit" className="btn-secondary">Guardar</button>
        {message && <p role="alert">{message}</p>}
      </form>
    </details>
  )
}

/** One topic: its material on the left, the open one large on the right, and its games below. */
function TopicPage({ topic }) {
  const [{ resources, error }, setState] = useState(loadResources)
  const list = resources.filter((item) => item.tema === topic.id)
  const [openId, setOpenId] = useState(null)
  const open = list.find((item) => item.id === openId)
  const games = CATALOG.filter((game) => game.tema === topic.id)

  function add(resource) {
    resourceRepository.add(resource)
    setState(loadResources())
    setOpenId(resource.id)
  }

  function remove(resource) {
    if (!window.confirm(`¿Quitar «${resource.titulo}» de este tema?`)) return
    resourceRepository.remove(resource.id)
    setState(loadResources())
  }

  return (
    <section className="games topic">
      <header className="topic__head">
        <Link to={APLIKA_GAMES_PATH} className="games__back">← Todos los juegos</Link>
        <h1>{topic.es}</h1>
        <p className="games__sub">{topic.en !== topic.es && <span lang="en">{topic.en} · </span>}{topicPlace(topic)}</p>
      </header>

      {error && <p role="alert">{error.message}. No se muestran tus enlaces.</p>}

      <div className="topic__body">
        <div className="topic__side">
          <h2>Material</h2>
          {list.length === 0 && <p className="gallery__empty">Todavía no hay material de este tema.</p>}
          <ul className="topic__list">
            {list.map((item) => (
              <li key={item.id}>
                <button type="button" className="topic-item" aria-pressed={item.id === openId} onClick={() => setOpenId(item.id)}>
                  <span>{item.titulo}</span>
                  <small>{typeLabel(item.tipo)} · {item.own ? 'tuyo' : item.external ? 'externo' : 'academia'}</small>
                </button>
                {item.own && <button type="button" className="topic-item__remove" aria-label={`Quitar ${item.titulo}`} onClick={() => remove(item)}>Quitar</button>}
              </li>
            ))}
          </ul>
          {!error && <AddResource topic={topic} onAdd={add} />}
        </div>
        {open ? <Player resource={open} /> : <p className="topic__hint">{list.length > 0 ? 'Elige un material para verlo aquí en grande.' : 'Lo que agregues se ve aquí en grande.'}</p>}
      </div>

      <h2>Juegos</h2>
      <div className="gallery">
        {games.length === 0 ? <p className="gallery__empty">Todavía no hay juegos de este tema.</p> : (
          <ul className="gallery__tiles">
            {games.map((game) => <li key={game.id}><GameTile game={game} /></li>)}
          </ul>
        )}
      </div>
    </section>
  )
}

export default TopicPage
