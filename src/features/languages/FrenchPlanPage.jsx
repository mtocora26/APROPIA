import { useParams } from 'react-router-dom'
import { FRENCH_ROUTE } from '../../content/languages/fr/route.js'
import VoicePicker from '../english/VoicePicker.jsx'
import '../english/pronunciation.css'
import ActivityPage from './ActivityPage.jsx'
import RouteMap from './RouteMap.jsx'
import TopicView from './TopicView.jsx'
import { useRouteProgress } from './useRouteProgress.js'
import './languages.css'

const PATH = '/frances/plan'

/** The French plan, from zero to A2. Its progress is kept apart from English. */
function FrenchPlanPage() {
  const { topicId, activityId } = useParams()
  const progress = useRouteProgress('fr')
  const topic = FRENCH_ROUTE.find((item) => item.id === topicId)
  const activity = topic?.activities.find((item) => item.id === activityId)

  if (activity) return <ActivityPage key={activity.id} topic={topic} activity={activity} progress={progress} path={PATH} />

  return (
    <section className="lang">
      {progress.error && <p role="alert">{progress.error}</p>}
      {topic ? (
        <TopicView topic={topic} topics={FRENCH_ROUTE} entry={progress.entry} path={PATH} />
      ) : (
        <RouteMap title="Mi plan de francés" topics={FRENCH_ROUTE} entry={progress.entry} path={PATH}>
          <VoicePicker language="fr" sample="Tu, tout. Bonjour, je m’appelle Claire." />
        </RouteMap>
      )}
    </section>
  )
}

export default FrenchPlanPage
