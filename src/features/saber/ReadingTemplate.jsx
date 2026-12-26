import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SABER } from '../../content/saber/index.js'
import { READING_MODELS, READING_TEMPLATE } from '../../content/saber/reading.js'
import { recordActivity } from '../../core/gamification/activity.js'
import { trainingPool } from '../../core/saber/modes.js'
import Panel from '../../ui/Panel.jsx'
import AiComment from './AiComment.jsx'
import { SABER_READING_PATH, SABER_ROUTE_PATH } from './paths.js'
import { ContextBox } from './QuestionView.jsx'
import { saberRepository } from './repository.js'
import { useSaved } from './useSaved.js'
import WriteField from './WriteField.jsx'

const LEVELS = { 1: 'Para empezar', 2: 'Intermedios', 3: 'Exigentes' }
const TEXTS = Object.entries(READING_MODELS).map(([id, model]) => ({ id, model, context: SABER.getContext(id) }))
const questionsOf = (contextId) => trainingPool(SABER, { moduleId: 'LC', contextId })
const nameOf = ({ context, model }) => context.title || model.tema

function TextList() {
  const [readings] = useState(() => {
    try {
      return saberRepository.getReadings()
    } catch {
      return {}
    }
  })
  return (
    <div className="saber-route">
      <Link to={`${SABER_ROUTE_PATH}/LC`} className="saber-link">Volver a la ruta</Link>
      <header>
        <h2 className="saber-section">Leer con plantilla</h2>
        <p>Las mismas cuatro preguntas sirven para cualquier texto del examen. Respóndelas con tus palabras, compara con la lectura modelo y luego contesta las preguntas del cuadernillo.</p>
      </header>
      {Object.entries(LEVELS).map(([level, name]) => (
        <Panel key={level} className="saber-block">
          <h3>{name}</h3>
          <ul className="saber-route__list">
            {TEXTS.filter((t) => t.model.level === Number(level)).map((t) => (
              <li key={t.id}>
                <Link to={`${SABER_READING_PATH}?texto=${t.id}`}>
                  <span>{nameOf(t)}</span>
                  {readings[t.id]?.done && <em className="state state--dominio">Leído</em>}
                  <small>{questionsOf(t.id).length} preguntas</small>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      ))}
    </div>
  )
}

function Reading({ text, onStart }) {
  const [answers, update, error] = useSaved(
    () => saberRepository.getReadings()[text.id] ?? {},
    (value) => saberRepository.saveReading(text.id, value),
  )
  const [compared, setCompared] = useState(false)
  const questions = questionsOf(text.id)
  if (!answers) return <p role="alert" className="saber-error">{error}</p>
  const missing = READING_TEMPLATE.filter((f) => !answers[f.id]?.trim() || answers[f.id].trim() === f.starter.trim())

  function compare() {
    setCompared(true)
    if (answers.done) return
    recordActivity(1)
    update((a) => ({ ...a, done: true }))
  }

  const byField = (values) => READING_TEMPLATE.map((f) => `${f.name} ${values[f.id] ?? '(sin responder)'}`).join('\n')

  return (
    <article className="saber-route">
      <Link to={SABER_READING_PATH} className="saber-link">Volver a los textos</Link>
      {error && <p role="alert" className="saber-error">{error}</p>}
      <h2 className="saber-section">{nameOf(text)}</h2>
      <ContextBox context={{ ...text.context, title: null }} full />
      <Panel className="saber-block saber-stack">
        <h3>Tu lectura</h3>
        {READING_TEMPLATE.map((f) => (
          <div key={f.id}>
            <WriteField
              id={`leer-${f.id}`}
              label={f.name}
              help={f.help}
              rows={f.id === 'partes' ? 4 : 2}
              value={answers[f.id] ?? ''}
              starter={f.starter}
              onChange={(value) => update((a) => ({ ...a, [f.id]: value }))}
            />
            {compared && <p className="saber-hint"><span><b>Lectura modelo:</b> {text.model[f.id]}</span></p>}
          </div>
        ))}
        {compared ? (
          <>
            <p>¿Dice lo mismo que la tuya con otras palabras? Si no, busca en el texto la frase que lo decide. La lectura modelo es de elaboración propia y no es la única posible.</p>
            <AiComment
              tipo="lectura"
              label="Pedir comentario a la IA"
              datos={{ texto: [text.context.title, text.context.body].filter(Boolean).join('\n'), modelo: byField(text.model), respuestas: byField(answers) }}
            />
          </>
        ) : (
          missing.length > 0 && <p className="saber-route__source">Responde las cuatro para comparar. Te {missing.length === 1 ? 'falta 1' : `faltan ${missing.length}`}.</p>
        )}
      </Panel>
      <div className="saber-actions">
        <div className="saber-dock">
          {compared ? (
            <button type="button" className="btn-primary" onClick={() => onStart('training', { moduleId: 'LC', contextId: text.id })}>
              Responder {questions.length === 1 ? 'la pregunta' : `las ${questions.length} preguntas`} de este texto
            </button>
          ) : (
            <button type="button" className="btn-primary" disabled={missing.length > 0} onClick={compare}>Comparar con la lectura modelo</button>
          )}
        </div>
      </div>
    </article>
  )
}

/** Leer con plantilla: `/saber/ruta/LC/leer?texto=ID` */
function ReadingTemplate({ onStart }) {
  const [params] = useSearchParams()
  const text = TEXTS.find((t) => t.id === params.get('texto'))
  return text ? <Reading key={text.id} text={text} onStart={onStart} /> : <TextList />
}

export default ReadingTemplate
