import { Link, useParams } from 'react-router-dom'
import { ENGLISH_ROUTE } from '../../content/languages/en/route.js'
import EnglishNav from '../english/EnglishNav.jsx'
import ActivityPage from './ActivityPage.jsx'
import RouteMap from './RouteMap.jsx'
import TopicView from './TopicView.jsx'
import { useRouteProgress } from './useRouteProgress.js'
import './languages.css'

const PATH = '/ingles/plan'

/** The English plan: the route, one topic and one activity. French has its own page and its own plan (FrenchPlanPage). */
function EnglishPlanPage() {
  const { topicId, activityId } = useParams()
  const progress = useRouteProgress('en')
  const topic = ENGLISH_ROUTE.find((item) => item.id === topicId)
  const activity = topic?.activities.find((item) => item.id === activityId)

  if (activity) return <ActivityPage key={activity.id} topic={topic} activity={activity} progress={progress} path={PATH} />

  return (
    <section className="lang">
      <EnglishNav />
      {progress.error && <p role="alert">{progress.error}</p>}
      {topic ? (
        <TopicView topic={topic} topics={ENGLISH_ROUTE} entry={progress.entry} path={PATH} />
      ) : (
        <RouteMap title="Mi plan de inglés" topics={ENGLISH_ROUTE} entry={progress.entry} path={PATH}>
          <Link to="/ingles/pronunciacion" className="lang__side">
            <b>Pronunciación: tu prioridad</b>
            <span>-ed, irregulares por sonido y «the»</span>
          </Link>
        </RouteMap>
      )}
    </section>
  )
}

export default EnglishPlanPage
