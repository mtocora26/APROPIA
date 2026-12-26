import { useState } from 'react'
import { CHECKLIST, RUBRIC } from '../../content/saber/writing.js'
import { analyzeEssay, rubricLevel } from '../../core/saber/writing.js'
import Panel from '../../ui/Panel.jsx'
import AiComment from './AiComment.jsx'

/** Revisión de un ensayo: lo que la app puede contar, la lista rápida, la rúbrica y el comentario de la IA. */
function WritingReview({ topic, text, stageName, draft, onDraft, onSave }) {
  const [saved, setSaved] = useState(null)
  const { words, lengths, connectors, longSentences, auto } = analyzeEssay(text, topic.prompt)
  const checks = draft.checks ?? {}
  const marks = draft.marks ?? {}
  const level = rubricLevel(marks)
  const isSaved = saved === text

  return (
    <Panel className="saber-block saber-stack" aria-label="Revisión">
      <h3>Revisa tu texto</h3>
      <p>{words} palabras en {lengths.length} {lengths.length === 1 ? 'párrafo' : 'párrafos'} ({lengths.join(', ')}).</p>
      <p>
        {connectors.length ? 'Conectores que encontré: ' : 'No encontré conectores. '}
        {connectors.map(([group, list]) => `${group.toLowerCase()} (${list.join(', ')})`).join('; ')}
        {connectors.length > 0 && '.'}
      </p>
      {longSentences.length > 0 && (
        <div>
          <p>{longSentences.length === 1 ? 'Esta oración es muy larga' : 'Estas oraciones son muy largas'}. Pártela con un punto:</p>
          {longSentences.map((s, i) => <blockquote key={i} className="saber-quote">{s}</blockquote>)}
        </div>
      )}

      <h4>Lista rápida</h4>
      <ul className="saber-checks">
        {CHECKLIST.map((item) => (
          <li key={item.id}>
            {item.auto ? (
              <p>
                <em className={`state ${auto[item.id] ? 'state--dominio' : 'state--refuerzo'}`}>{auto[item.id] ? 'Sí' : 'No lo veo'}</em>
                {item.name}
              </p>
            ) : (
              <label>
                <input type="checkbox" checked={Boolean(checks[item.id])} onChange={(e) => onDraft({ checks: { ...checks, [item.id]: e.target.checked } })} />
                {item.name}
              </label>
            )}
          </li>
        ))}
      </ul>
      <p className="saber-route__source">«Sí» y «No lo veo» salen de una revisión automática aproximada. Si no coincide con tu texto, confía en tu lectura.</p>

      <h4>Rúbrica: ¿dónde está tu texto hoy?</h4>
      {RUBRIC.map((c) => (
        <fieldset key={c.id} className="saber-rubric">
          <legend>{c.name}. {c.ask}</legend>
          {c.niveles.map((description, i) => (
            <label key={description}>
              <input type="radio" name={`rubrica-${c.id}`} checked={marks[c.id] === i + 1} onChange={() => onDraft({ marks: { ...marks, [c.id]: i + 1 } })} />
              <span><b>{i + 1}</b> {description}</span>
            </label>
          ))}
        </fieldset>
      ))}
      {level && (
        <p role="status" className="saber-hint">
          <span>
            <b>Nivel {level.level} aproximado</b> ({level.range} puntos en la escala del ICFES). Es tu autoevaluación, no un puntaje.
            {level.level < 4 && ` Para subir, empieza por: ${level.weakest.join(', ').toLowerCase()}.`}
          </span>
        </p>
      )}

      <AiComment tipo="ensayo" label="Pedir comentario a la IA" datos={{ pregunta: [topic.context, topic.prompt].filter(Boolean).join('\n\n'), etapa: stageName, texto: text }} />

      <button
        type="button"
        className="btn-primary"
        disabled={!level || isSaved}
        onClick={() => {
          onSave({ words, level: level.level, marks })
          setSaved(text)
        }}
      >
        {isSaved ? 'Revisión guardada' : level ? 'Guardar esta revisión' : 'Marca los tres aspectos para guardar'}
      </button>
    </Panel>
  )
}

export default WritingReview
