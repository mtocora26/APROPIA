import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SABER } from '../../content/saber/index.js'
import { buildRoute, MASTERY_ACCURACY, MASTERY_WINDOW, routeModules, topicKey } from '../../core/saber/route.js'
import Panel from '../../ui/Panel.jsx'
import { SABER_READING_PATH, SABER_ROUTE_PATH } from './paths.js'
import ReadingTemplate from './ReadingTemplate.jsx'
import { saberRepository } from './repository.js'
import { Example } from './TopicTheory.jsx'
import Writing from './Writing.jsx'

function load() {
  try {
    return { sessions: saberRepository.getSessions(), studied: saberRepository.getStudied(), error: '' }
  } catch (error) {
    return { sessions: [], studied: [], error: error.message }
  }
}

function Marks({ topic }) {
  return (
    <span className="saber-route__marks">
      {topic.studied && <em className="state">Estudiado</em>}
      {topic.mastered && <em className="state state--dominio">Dominado</em>}
    </span>
  )
}

const score = (topic) =>
  topic.results.length
    ? `${topic.results.length} de ${topic.total} respondidas · ${topic.results.filter(Boolean).length} bien`
    : `${topic.total} preguntas`

/** Una casilla por pregunta del tema: las respondidas en orden y después las que faltan. */
function Progress({ topic }) {
  return (
    <section className="saber-progress-cells" aria-label="Tu avance en este tema">
      <p>
        <b>{score(topic)}</b>
        {topic.results.length > 0 && topic.results.length < topic.total && ` · sigues en la ${topic.results.length + 1}`}
      </p>
      <ol>
        {Array.from({ length: topic.total }, (_, i) => {
          const ok = topic.results[i]
          const state = ok === undefined ? 'sin responder' : ok ? 'bien' : 'mal'
          return (
            <li key={i} className={ok === undefined ? undefined : ok ? 'is-ok' : 'is-bad'} aria-label={`Pregunta ${i + 1}: ${state}`}>
              {i + 1}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function practiceLabel({ results, total }) {
  if (!results.length) return `Practicar este tema (${total} preguntas)`
  return results.length < total ? `Continuar en la pregunta ${results.length + 1} de ${total}` : `Repasar las ${total} preguntas`
}

const isWide = () => globalThis.matchMedia?.('(min-width: 601px)').matches ?? true

/** Una parte de la ficha: abierta en pantallas anchas; en el celular se abre al tocarla. */
function Fold({ title, open = false, children }) {
  const [initial] = useState(() => open || isWide())
  return (
    <details className="panel saber-block saber-fold" open={initial}>
      <summary><h3>{title}</h3></summary>
      {children}
    </details>
  )
}

/** La ficha de un tema: se lee, se practica y se marca como estudiada. */
function TopicSheet({ moduleId, topic, next, onToggle, onStart }) {
  return (
    <article className="saber-route">
      <Link to={`${SABER_ROUTE_PATH}/${moduleId}`} className="saber-link">Volver a la ruta</Link>
      <header>
        <p className="saber-label">{topic.area}</p>
        <h2 className="saber-section">{topic.name}</h2>
        <Marks topic={topic} />
      </header>

      <Progress topic={topic} />

      <Fold title="La idea" open>
        <p>{topic.idea}</p>
      </Fold>
      <Fold title="Cómo se hace">
        <ol>{topic.pasos.map((paso) => <li key={paso}>{paso}</li>)}</ol>
      </Fold>
      <Fold title={topic.masEjemplos ? 'Ejemplos resueltos' : 'Ejemplo resuelto'}>
        {[topic.ejemplo, ...(topic.masEjemplos ?? [])].map((example) => <Example key={example.enunciado} example={example} />)}
      </Fold>
      <Fold title="Trampa típica">
        <p>{topic.trampa}</p>
      </Fold>
      <p className="saber-route__source">
        Ficha de elaboración propia. En el examen: {topic.icfes}. {topic.nivel}
      </p>

      <div className="saber-actions">
        <div className="saber-dock">
          <button type="button" className="btn-primary" onClick={() => onStart('training', { moduleId, source: 'todas', topic: topic.id })}>
            {practiceLabel(topic)}
          </button>
          {topic.variants && (
            <button type="button" className="btn-primary" onClick={() => onStart('training', { moduleId, topic: topic.id, variants: true })}>
              {topic.variantsCount ? 'Prueba con datos nuevos' : 'Prueba con situaciones nuevas'}
            </button>
          )}
        </div>
        <button type="button" className="btn-secondary" aria-pressed={topic.studied} onClick={onToggle}>
          {topic.studied ? 'Quitar la marca de estudiado' : 'Marcar como estudiado'}
        </button>
        {next && <Link to={`${SABER_ROUTE_PATH}/${moduleId}/${next.id}`} className="saber-link">Siguiente: {next.name}</Link>}
      </div>
      <p className="saber-route__source">
        «Dominado» pide {MASTERY_ACCURACY * 100} % de aciertos en tus últimas {MASTERY_WINDOW} preguntas nuevas (mínimo {topic.needed}).
        Solo cuenta el primer intento, y solo en preguntas de nivel Saber Pro
        (las de Saber 11 y TyT sirven para practicar).
        {topic.variants && !topic.variantsCount && ' La prueba con datos nuevos también es solo práctica: sus textos se repiten.'}
      </p>
    </article>
  )
}

/** Módulos de la ruta. Comunicación Escrita no tiene preguntas de opción múltiple: va por etapas. */
function ModuleTabs({ modules, moduleId }) {
  return (
    <nav aria-label="Módulos" className="saber-tabs saber-tabs--modules">
      {[...modules.map((m) => m.id), 'CE'].map((id) => (
        <Link key={id} to={`${SABER_ROUTE_PATH}/${id}`} aria-current={id === moduleId ? 'page' : undefined}>
          {SABER.getModule(id).name}
        </Link>
      ))}
    </nav>
  )
}

/** Ruta de estudio: `/saber/ruta/:moduleId?/:topicId?` */
function SaberRoute({ onStart }) {
  const params = useParams()
  if (params.moduleId === 'CE') {
    return <Writing key={params.topicId ?? 'inicio'} stageId={params.topicId} tabs={<ModuleTabs modules={routeModules(SABER)} moduleId="CE" />} />
  }
  if (params.moduleId === 'LC' && params.topicId === 'leer') return <ReadingTemplate onStart={onStart} />
  return <ModuleRoute params={params} onStart={onStart} />
}

function ModuleRoute({ params, onStart }) {
  const modules = routeModules(SABER)
  const moduleId = modules.some((m) => m.id === params.moduleId) ? params.moduleId : modules[0].id
  const [saved, setSaved] = useState(load)
  const route = buildRoute(SABER, moduleId, saved)
  const index = route.topics.findIndex((t) => t.id === params.topicId)
  const topic = route.topics[index]

  function toggle() {
    try {
      saberRepository.setStudied(topicKey(moduleId, topic.id), !topic.studied)
      setSaved(load())
    } catch (error) {
      setSaved({ ...saved, error: error.message })
    }
  }

  const error = saved.error && <p role="alert" className="saber-error">{saved.error}</p>

  if (topic) {
    return (
      <>
        {error}
        <TopicSheet key={topic.id} moduleId={moduleId} topic={topic} next={route.topics[index + 1]} onToggle={toggle} onStart={onStart} />
      </>
    )
  }

  return (
    <div className="saber-route">
      {error}
      <header>
        <h2 className="saber-section">{SABER.getModule(moduleId).name}</h2>
        <p className="saber-route__source">
          {route.studiedCount} de {route.topics.length} temas estudiados · {route.masteredCount} dominados
        </p>
      </header>
      <ModuleTabs modules={modules} moduleId={moduleId} />
      {moduleId === 'LC' && (
        <Link to={SABER_READING_PATH} className="saber-door">
          <b>Leer con plantilla</b>
          <small>Cuatro preguntas para entender cualquier texto, con una lectura modelo para comparar</small>
        </Link>
      )}
      {route.areas.map((area) => (
        <Panel key={area.id} className="saber-block">
          <h3>{area.name}</h3>
          <ul className="saber-route__list">
            {area.topics.map((t) => (
              <li key={t.id}>
                <Link to={`${SABER_ROUTE_PATH}/${moduleId}/${t.id}`}>
                  <span>{t.name}</span>
                  <Marks topic={t} />
                  <small>{score(t)}</small>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      ))}
    </div>
  )
}

export default SaberRoute
