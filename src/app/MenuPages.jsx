import { Link } from 'react-router-dom'
import { COURSES } from '../content/courses/index.js'
import { ENGLISH_ROUTE } from '../content/languages/en/route.js'
import { FRENCH_ROUTE } from '../content/languages/fr/route.js'
import { listLessons } from '../domain/course.js'
import { coursePath } from '../features/lessons/paths.js'
import Icon from '../ui/Icon.jsx'
import { LANGUAGE_COURSE_IDS, SECTIONS } from './navigation.js'

const LANGUAGE_NAMES = { 'english-tenses': 'Inglés', 'italian-a1': 'Italiano' }

function Cards({ title, cards }) {
  return (
    <section className="home">
      <h1>{title}</h1>
      <div className="home__actions">
        {cards.map(({ to, icon, name, meta }) => (
          <Link key={to} to={to} className="tile">
            <span className="tile__icon"><Icon name={icon} size={28} /></span>
            <span className="tile__text">
              <span className="tile__title">{name}</span>
              <span className="tile__meta">{meta}</span>
            </span>
            <Icon name="forward" size={20} />
          </Link>
        ))}
      </div>
    </section>
  )
}

export function LearnPage() {
  const [languages, saber] = SECTIONS.find((section) => section.id === 'aprendo').items
  return (
    <Cards
      title="Aprendo"
      cards={[
        { to: languages.to, icon: languages.icon, name: languages.label, meta: 'Inglés, francés e italiano' },
        { to: saber.to, icon: saber.icon, name: saber.label, meta: 'Practicar, ruta y progreso' },
      ]}
    />
  )
}

export function LanguagesPage() {
  const cards = LANGUAGE_COURSE_IDS.map((id) => {
    if (id === 'english-tenses') return { to: '/ingles/plan', icon: 'chat', name: LANGUAGE_NAMES[id], meta: `${ENGLISH_ROUTE.length} temas, de B1 a C1` }
    const course = COURSES.find((entry) => entry.id === id)
    return { to: coursePath(id), icon: 'chat', name: LANGUAGE_NAMES[id], meta: `${listLessons(course).length} lecciones` }
  })
  const french = { to: '/frances/plan', icon: 'chat', name: 'Francés', meta: `${FRENCH_ROUTE.length} temas, de cero a A2` }
  return <Cards title="Idiomas" cards={cards.toSpliced(1, 0, french)} />
}
