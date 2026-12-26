import { Link } from 'react-router-dom'
import { topicProgress } from '../../core/languages/progress.js'
import { isReady, isScored, KINDS } from '../../core/languages/topic.js'
import Icon from '../../ui/Icon.jsx'
import Meter from '../../ui/Meter.jsx'

function detail(activity, record) {
  if (!record) return KINDS[activity.kind].label
  if (isScored(activity) && record.best !== null) return `Hecha · mejor resultado ${Math.round(record.best * 100)} %`
  return 'Hecha'
}

/** One topic: its activities in order, what is done and what comes next. */
function TopicView({ topic, topics, entry, path }) {
  const progress = topicProgress(topic, entry)
  const following = topics.find((item) => item.n === topic.n + 1)

  return (
    <>
      <Link to={path} className="lang__back"><Icon name="back" size={16} /> Todo el plan</Link>
      <header className="lang__head">
        <p className="lang__muted">{topic.level} · Tema {topic.n} de {topics.at(-1).n}</p>
        <h1>{topic.title}</h1>
        <p>Pronunciación: {topic.sound.es}</p>
        <p className="lang__muted">{topic.source}</p>
      </header>

      {isReady(topic) ? (
        <p className="lang__meter">
          <Meter value={progress.done} max={progress.total} segments={progress.total} label={`${progress.done} de ${progress.total} actividades`} />
          <span>{progress.done} de {progress.total}</span>
        </p>
      ) : (
        <p>Este tema está en construcción. Mientras tanto, ya puedes practicarlo escribiendo y hablando con la IA.</p>
      )}

      <ol className="lang__activities">
        {topic.activities.map((activity) => {
          const record = entry.activities[activity.id]
          return (
            <li key={activity.id}>
              <Link to={`${path}/${topic.id}/${activity.id}`} className="lang__activity" aria-current={isReady(topic) && activity === progress.next ? 'step' : undefined}>
                <Icon name={KINDS[activity.kind].icon} size={22} />
                <span>
                  <b>{activity.title}</b>
                  <small>{detail(activity, record)}</small>
                </span>
                {record ? <Icon name="check" size={20} /> : <Icon name="forward" size={20} />}
              </Link>
            </li>
          )
        })}
      </ol>

      {progress.complete && (
        <div className="lang__done">
          <p>
            <b>{progress.mastered ? 'Tema dominado.' : 'Tema completado.'}</b>{' '}
            {!progress.mastered && 'Para dominarlo, repite otro día los ejercicios con respuesta y acierta el 80 %.'}
          </p>
          {following && <Link to={`${path}/${following.id}`} className="btn-primary">Siguiente tema: {following.title}</Link>}
        </div>
      )}
    </>
  )
}

export default TopicView
