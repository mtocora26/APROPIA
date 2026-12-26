import { useState } from 'react'
import { Link } from 'react-router-dom'
import { COURSES } from '../content/courses/index.js'
import PlayerStatsCard from '../features/gamification/PlayerStatsCard.jsx'
import Icon from '../ui/Icon.jsx'
import { lastVisit } from './lastVisit.js'
import { sectionOf } from './navigation.js'

const SABER_PAGES = { ruta: 'Saber · Ruta', progreso: 'Saber · Progreso' }

/** The course name when the last page was inside one; if not, the place in the menu. */
function placeName(path) {
  const [, root, id] = path.split('/')
  const course = root === 'curso' && COURSES.find((entry) => entry.id === id)
  if (course) return course.title
  if (root === 'saber') return SABER_PAGES[id] ?? 'Saber · Practicar'
  return sectionOf(path)?.items.find((item) => item.match(path))?.label ?? path
}

function Door({ to, icon, title, meta, feature }) {
  return (
    <Link to={to} className={`tile${feature ? ' tile--feature' : ''}`}>
      <span className="tile__icon"><Icon name={icon} size={28} /></span>
      <span className="tile__text">
        <span className="tile__title">{title}</span>
        <span className="tile__meta">{meta}</span>
      </span>
      <Icon name="forward" size={20} />
    </Link>
  )
}

/** The entry page: the streak, today's goal and where to pick up. */
function TodayPage({ stats }) {
  const [last] = useState(lastVisit)

  return (
    <section className="home">
      <h1>Hoy</h1>
      <PlayerStatsCard stats={stats} />
      <div className="home__actions">
        {last ? (
          <Door to={last} icon="play" title="Continuar donde quedé" meta={placeName(last)} feature />
        ) : (
          <>
            <Door to="/saber/ruta" icon="route" title="Ruta de Saber" meta="Área, tema, ficha y práctica" />
            <Door to="/ingles/plan" icon="globe" title="Plan de inglés" meta="Temas de B1 a C1" />
          </>
        )}
      </div>
    </section>
  )
}

export default TodayPage
