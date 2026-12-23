import { Link } from 'react-router-dom'
import { COURSES } from '../content/courses/index.js'
import { listLessons } from '../domain/course.js'
import PlayerStatsCard from '../features/gamification/PlayerStatsCard.jsx'
import { coursePath } from '../features/lessons/paths.js'
import { NOTES_UPLOAD_PATH, routePlanPath } from '../features/routes/paths.js'
import '../features/routes/routes.css'
import { routeStore } from './courseCatalog.js'
import { courseIcon, groupCoursesByArea } from '../content/courses/areas.js'
import Icon from '../ui/Icon.jsx'

const EXAM_DATE = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', timeZone: 'UTC' })

function AreaSection({ icon, title, blurb, count, children }) {
  return (
    <section className="area" aria-label={title}>
      <header className="area__head">
        <span className="area__icon"><Icon name={icon} size={24} /></span>
        <div>
          <h2 className="area__title">{title}</h2>
          <p className="area__blurb">{blurb}</p>
        </div>
        <span className="area__count">{String(count).padStart(2, '0')}</span>
      </header>
      <ul className="area__grid">{children}</ul>
    </section>
  )
}

function HomePage({ stats }) {
  const routes = routeStore.list()

  return (
    <section className="home">
      <h1>APROPIA</h1>
      <p>
        Plataforma de aprendizaje <span className="mark">personalizado</span>.
      </p>

      <PlayerStatsCard stats={stats} />

      <div className="home__actions">
        <Link to="/reto" className="tile tile--feature">
          <span className="tile__icon"><Icon name="bolt" size={32} /></span>
          <span className="tile__text">
            <span className="tile__title">Reto APROPIA</span>
            <span className="tile__meta">5 preguntas contra el reloj y ranking del día</span>
          </span>
          <Icon name="forward" size={20} />
        </Link>
        <Link to={NOTES_UPLOAD_PATH} className="tile tile--cta">
          <span className="tile__icon"><Icon name="upload" size={28} /></span>
          <span className="tile__text">
            <span className="tile__title">Sube tus apuntes</span>
            <span className="tile__meta">Conviértelos en una ruta hasta el parcial</span>
          </span>
        </Link>
        <Link to="/recap" className="tile">
          <span className="tile__icon"><Icon name="refresh" size={28} /></span>
          <span className="tile__text">
            <span className="tile__title">Recap de inicio de clase</span>
            <span className="tile__meta">Qué reforzar y tarjetas vencidas</span>
          </span>
        </Link>
      </div>

      {routes.length > 0 && (
        <AreaSection icon="route" title="Mis rutas" blurb="Generadas desde tu material" count={routes.length}>
          {routes.map(({ course, examDate }) => (
            <li key={course.id}>
              <Link to={routePlanPath(course.id)} className="tile">
                <span className="tile__icon"><Icon name="spark" size={28} /></span>
                <span className="tile__text">
                  <span className="tile__title">{course.title}</span>
                  <span className="tile__meta">
                    Parcial el {EXAM_DATE.format(new Date(`${examDate}T00:00:00Z`))} · {listLessons(course).length} lecciones
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </AreaSection>
      )}

      {groupCoursesByArea(COURSES).map((area) => (
        <AreaSection key={area.id} icon={area.icon} title={area.title} blurb={area.blurb} count={area.courses.length}>
          {area.courses.map((course) => (
            <li key={course.id}>
              <Link to={coursePath(course.id)} className="tile">
                <span className="tile__icon"><Icon name={courseIcon(course.id)} size={28} /></span>
                <span className="tile__text">
                  <span className="tile__title">{course.title}</span>
                  <span className="tile__meta">
                    {course.modules.length} módulo(s) · {listLessons(course).length} lecciones
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </AreaSection>
      ))}

      <p className="home__demo">
        <Link to="/practica/demo">Ejercicio de demostración</Link>
      </p>
    </section>
  )
}

export default HomePage
