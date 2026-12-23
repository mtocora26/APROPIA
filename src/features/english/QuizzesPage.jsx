import { Link } from 'react-router-dom'
import { getCourse } from '../../app/courseCatalog.js'
import { buildCourseMap, LESSON_STATUS } from '../course/courseMap.js'
import { useCourseProgress } from '../../hooks/useCourseProgress.js'
import { lessonPath } from '../lessons/paths.js'
import Icon from '../../ui/Icon.jsx'
import Meter from '../../ui/Meter.jsx'
import Panel from '../../ui/Panel.jsx'
import { useProgressRepository } from '../students/studentContext.js'
import EnglishNav from './EnglishNav.jsx'
import { ENGLISH_COURSE_ID } from './useStudiedEnglish.js'
import '../course/courseMap.css'

const MAX_STARS = 3

/** Quizzes of the English course (its `standalone` modules): always open, in any order. */
function QuizzesPage() {
  const progressRepository = useProgressRepository()
  const course = getCourse(ENGLISH_COURSE_ID)
  const { progress, error } = useCourseProgress({ repository: progressRepository, courseId: ENGLISH_COURSE_ID })

  if (error) return <p role="alert">No se pudo cargar tu progreso: {error.message}</p>
  if (!progress) return <p>Cargando…</p>

  const quizzes = buildCourseMap(course, progress).modules.filter(({ module }) => module.standalone)

  return (
    <section className="course-map">
      <EnglishNav />
      <h1>Cuestionarios</h1>
      <p>Elige un quiz y practica: preguntas de selección múltiple, sin escribir. Los puedes hacer en cualquier orden.</p>

      {quizzes.map(({ module, lessons }) => (
        <Panel key={module.id} as="section" className="course-map__module">
          <header className="course-map__banner">
            <h2>{module.title}</h2>
          </header>
          <ol className="course-map__path">
            {lessons.map(({ lesson, status, stars }) => (
              <li key={lesson.id} className="course-map__step">
                <Link
                  to={lessonPath(ENGLISH_COURSE_ID, lesson.id)}
                  className={`map-node map-node--${status === LESSON_STATUS.COMPLETED ? 'completed' : 'available'}`}
                >
                  <span className="map-node__title">
                    {lesson.review && <Icon name="trophy" size={18} />}
                    {lesson.title}
                  </span>
                  {status === LESSON_STATUS.COMPLETED ? (
                    <Meter value={stars} max={MAX_STARS} segments={MAX_STARS} label={`${stars} de ${MAX_STARS} estrellas`} />
                  ) : (
                    <span className="state state--disponible">Empezar</span>
                  )}
                </Link>
              </li>
            ))}
          </ol>
        </Panel>
      ))}
    </section>
  )
}

export default QuizzesPage
