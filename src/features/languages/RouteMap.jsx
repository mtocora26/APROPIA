import { Link } from 'react-router-dom'
import { currentTopic, topicProgress } from '../../core/languages/progress.js'
import { isReady } from '../../core/languages/topic.js'
import Icon from '../../ui/Icon.jsx'

function status(topic, entry) {
  const progress = topicProgress(topic, entry)
  if (progress.mastered) return 'Dominado'
  if (progress.complete) return 'Completado'
  if (!isReady(topic)) return topic.activities.length > 1 ? 'Escribir y charlar' : 'Charla con la IA'
  return progress.done ? `${progress.done} de ${progress.total} actividades` : `${progress.total} actividades`
}

/** Every topic of a route, by level. Nothing is locked. */
function RouteMap({ title, topics, entry, path, children }) {
  const current = currentTopic(topics, entry)
  const next = current && topicProgress(current, entry).next
  const levels = [...new Set(topics.map((topic) => topic.level))]

  return (
    <>
      <h1>{title}</h1>
      {current && (
        <Link to={`${path}/${current.id}/${next.id}`} className="lang__go">
          <span>
            <b>Tema {current.n}: {current.title}</b>
            <span>Sigue: {next.title}</span>
          </span>
          <Icon name="forward" size={24} />
        </Link>
      )}
      {children}
      {levels.map((level) => {
        const list = topics.filter((topic) => topic.level === level)
        const done = list.filter((topic) => topicProgress(topic, entry).complete).length
        return (
          <details key={level} className="lang__level" open={level === (current ?? topics[0]).level}>
            <summary><b>{level}</b> <span>{done} de {list.length} temas</span></summary>
            <ol className="lang__topics">
              {list.map((topic) => (
                <li key={topic.id}>
                  <Link to={`${path}/${topic.id}`} className="lang__topic" data-ready={isReady(topic) || undefined}>
                    <span className="lang__n">{topic.n}</span>
                    <span>
                      <b>{topic.title}</b>
                      <small>{status(topic, entry)}</small>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </details>
        )
      })}
    </>
  )
}

export default RouteMap
