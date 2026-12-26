import { useState } from 'react'
import { Link } from 'react-router-dom'
import { isReady, KINDS } from '../../core/languages/topic.js'
import Icon from '../../ui/Icon.jsx'
import ArcadeGame from '../arcade/ArcadeGame.jsx'
import '../arcade/arcade.css'
import { AiTalk, Card, Elsewhere, Lines, Mission, Watch } from './activities.jsx'
import Quiz from './Quiz.jsx'
import Writing from './Writing.jsx'

/** One activity on its own screen. When it is done, the button leads to the next one. */
function ActivityPage({ topic, activity, progress, path }) {
  const [finished, setFinished] = useState(false)
  const topicPath = `${path}/${topic.id}`
  const next = topic.activities[topic.activities.indexOf(activity) + 1]
  const forward = next ? { to: `${topicPath}/${next.id}`, en: 'Next activity', es: `Sigue: ${next.title}` } : { to: topicPath, en: 'Back to the topic', es: 'Volver al tema' }

  function finish(result) {
    // A game with every exercise skipped was not played.
    if (result && result.total === 0) return
    progress.complete(activity.id, result)
    setFinished(true)
  }

  const back = <Link to={topicPath} className="lang__back"><Icon name="back" size={16} /> {topic.title}</Link>
  const error = progress.error && <p role="alert">{progress.error}</p>

  if (activity.kind === 'juego') {
    return (
      <section className="arcade-page arcade-page--play">
        {back}
        {error}
        <ArcadeGame game={activity.game} solo exit={forward} onFinish={finish} />
      </section>
    )
  }

  const shared = { topic, activity, onDone: finish, finished, note: progress.entry.notes[activity.id], onNote: (value) => progress.note(activity.id, value) }
  const Body = { ficha: Card, oido: Quiz, practica: Quiz, escribir: Writing, recurso: Watch, hablar: Lines, ia: AiTalk, externo: Elsewhere, mision: Mission }[activity.kind]

  return (
    <section className="lang">
      {back}
      <header className="lang__head">
        <p className="lang__muted">{KINDS[activity.kind].label}{isReady(topic) && ` · ${topic.activities.indexOf(activity) + 1} de ${topic.activities.length}`}</p>
        <h1>{activity.title}</h1>
      </header>
      {error}
      <Body {...shared} />
      {finished && (
        <div className="lang__done" role="status">
          <p><b>Actividad hecha.</b></p>
          <Link to={forward.to} className="btn-primary">{forward.es}</Link>
        </div>
      )}
    </section>
  )
}

export default ActivityPage
