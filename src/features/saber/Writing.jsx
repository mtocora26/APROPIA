import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ESSAYS } from '../../content/saber/index.js'
import { EXAMPLE_QUESTION, PARAGRAPHS, PLAN, STAGES } from '../../content/saber/writing.js'
import { recordActivity } from '../../core/gamification/activity.js'
import { checkPlan, checkStance, paragraphsText, planText } from '../../core/saber/writing.js'
import Panel from '../../ui/Panel.jsx'
import { SABER_WRITING_PATH } from './paths.js'
import { saberRepository } from './repository.js'
import { useSaved } from './useSaved.js'
import WriteField from './WriteField.jsx'
import WritingExam from './WritingExam.jsx'
import WritingQuiz from './WritingQuiz.jsx'
import WritingReview from './WritingReview.jsx'

/** Lo que suma a la meta del día revisar un ensayo completo: cuesta más que una pregunta. */
const ESSAY_ACTIVITY = 5

const sourceOf = (essay) => (essay.generated ? 'Elaboración propia' : `Oficial del ICFES${essay.source?.exam ? `, ${essay.source.exam}` : ''}`)

/** Portada: las seis etapas en orden y las últimas revisiones guardadas. */
function StageList({ writing, tabs }) {
  const next = STAGES.find((s) => !writing.done.includes(s.id))
  const reviews = writing.reviews.slice(-5).reverse()
  return (
    <div className="saber-route">
      <header>
        <h2 className="saber-section">Comunicación Escrita</h2>
        <p className="saber-route__source">{writing.done.length} de {STAGES.length} etapas hechas</p>
      </header>
      {tabs}
      <Panel className="saber-block">
        <h3>Seis etapas, de la primera línea al ensayo con reloj</h3>
        <ul className="saber-route__list">
          {STAGES.map((s) => (
            <li key={s.id}>
              <Link to={`${SABER_WRITING_PATH}/${s.id}`}>
                <span>{s.n}. {s.name}</span>
                {writing.done.includes(s.id) ? <em className="state state--dominio">Hecha</em> : s === next && <em className="state">Sigue esta</em>}
                <small className="saber-stage__sub">{s.sub}</small>
              </Link>
            </li>
          ))}
        </ul>
      </Panel>
      {reviews.length > 0 && (
        <Panel className="saber-block">
          <h3>Tus últimas revisiones</h3>
          <ul>
            {reviews.map((r) => (
              <li key={r.at}>
                {new Date(r.at).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })}: nivel {r.level} aproximado, {r.words} palabras. {ESSAYS.find((e) => e.id === r.topicId)?.title}
              </li>
            ))}
          </ul>
        </Panel>
      )}
      <p className="saber-route__source">
        En el examen son 40 minutos y un solo ensayo a mano: 10 para planear y 30 para escribir. Los ejercicios y la plantilla son de elaboración propia. Los niveles y los tiempos son del ICFES.
      </p>
    </div>
  )
}

function TopicPicker({ topic, onChange }) {
  return (
    <Panel className="saber-block saber-stack">
      <label className="saber-field">
        <span>Tema</span>
        <select className="field" value={topic.id} onChange={(e) => onChange(e.target.value)}>
          {ESSAYS.map((e) => <option key={e.id} value={e.id}>{e.title}{e.generated ? '' : ' (oficial)'}</option>)}
        </select>
      </label>
      <p>{topic.context}</p>
      <p className="saber-question__prompt">{topic.prompt}</p>
      <p className="saber-route__source">{sourceOf(topic)}</p>
    </Panel>
  )
}

function FirstLine({ topic, value, onChange }) {
  const [checked, setChecked] = useState(null)
  const result = checked === value ? checkStance(value, topic.prompt) : null
  return (
    <Panel className="saber-block saber-stack">
      <h3>Ahora tú: la primera línea</h3>
      <WriteField id="primera-linea" label="Responde la pregunta en una oración" value={value} onChange={onChange} />
      <button type="button" className="btn-secondary" disabled={!value.trim()} onClick={() => setChecked(value)}>Revisar</button>
      {result && (
        <ul role="status">
          <li>{result.stance ? 'Se ve tu postura.' : 'No veo tu postura. Di si estás de acuerdo, en desacuerdo o solo en parte.'}</li>
          {result.topic !== null && <li>{result.topic ? 'Usas las palabras de la pregunta.' : 'Faltan palabras clave de la pregunta. Revisa que respondas esa pregunta y no una parecida.'}</li>}
          <li>{result.reason ? 'Das una razón.' : 'Agrega una razón con «porque».'}</li>
        </ul>
      )}
    </Panel>
  )
}

function Plan({ plan, onChange, showCheck }) {
  const [checked, setChecked] = useState(null)
  const result = checked === plan ? checkPlan(plan) : null
  const problems = result && [
    !result.stance && 'Falta tu postura en una frase completa.',
    !result.reasons && 'Faltan razones: escribe las dos.',
    result.sameReason && 'Tus dos razones se parecen mucho. Busca una distinta: de dinero, de salud, de justicia, de convivencia.',
    !result.examples && 'Cada razón necesita su ejemplo concreto.',
    !result.objection && 'Falta la objeción o tu respuesta a ella.',
  ].filter(Boolean)
  return (
    <Panel className="saber-block saber-stack">
      <h3>Tu plan</h3>
      {PLAN.map((f) => (
        <WriteField key={f.id} id={`plan-${f.id}`} label={f.name} help={f.help} rows={2} value={plan[f.id] ?? ''} onChange={(v) => onChange({ ...plan, [f.id]: v })} />
      ))}
      {showCheck && <button type="button" className="btn-secondary" onClick={() => setChecked(plan)}>Revisar el plan</button>}
      {result && (
        <div role="status">
          {problems.length ? <ul>{problems.map((p) => <li key={p}>{p}</li>)}</ul> : <p>El plan tiene todas sus partes. Sigue con los párrafos.</p>}
        </div>
      )}
    </Panel>
  )
}

function PlanNotes({ plan }) {
  const text = planText(plan)
  return (
    <details className="panel saber-block saber-fold">
      <summary><h3>Tu plan para este tema</h3></summary>
      {text ? <p className="saber-context__body">{text}</p> : <p>Todavía no tienes plan. <Link to={`${SABER_WRITING_PATH}/planear`} className="saber-link">Hacerlo en la etapa 2</Link></p>}
    </details>
  )
}

function ParagraphFields({ values, onChange }) {
  return (
    <Panel className="saber-block saber-stack">
      <h3>Tus cuatro párrafos</h3>
      {PARAGRAPHS.map((p, i) => (
        <WriteField key={p.id} id={`parrafo-${p.id}`} label={`${i + 1}. ${p.name}`} help={p.help} rows={5} value={values[p.id] ?? ''} starter={p.starter} onChange={(v) => onChange({ ...values, [p.id]: v })}>
          <details className="saber-sample">
            <summary>Ver un ejemplo</summary>
            <p className="saber-route__source">{EXAMPLE_QUESTION}</p>
            <p>{p.ejemplo}</p>
          </details>
        </WriteField>
      ))}
    </Panel>
  )
}

function EssayField({ value, onChange }) {
  return (
    <Panel className="saber-block saber-stack">
      <h3>Tu ensayo</h3>
      <WriteField id="ensayo" label="Texto completo" help={`Deja un renglón entre párrafos: ${PARAGRAPHS.map((p) => p.name.toLowerCase()).join(', ')}.`} rows={16} value={value} onChange={onChange} />
    </Panel>
  )
}

function Stage({ stage, writing, update }) {
  const topic = ESSAYS.find((e) => e.id === writing.topicId) ?? ESSAYS[0]
  const draft = writing.drafts[topic.id] ?? {}
  const setDraft = (patch) => update((w) => ({ ...w, drafts: { ...w.drafts, [topic.id]: { ...w.drafts[topic.id], ...patch } } }))
  const markDone = () => update((w) => (w.done.includes(stage.id) ? w : { ...w, done: [...w.done, stage.id] }))
  const [reviewing, setReviewing] = useState(false)
  const [theoryOpen] = useState(() => !writing.done.includes(stage.id))
  const has = (kind) => stage.kind.split('+').includes(kind)
  const field = has('paragraphs') ? 'paragraphs' : stage.id === 'real' ? 'exam' : 'essay'
  const text = field === 'paragraphs' ? paragraphsText(draft.paragraphs ?? {}) : draft[field] ?? ''
  const next = STAGES[stage.n]
  // El ensayo con reloj no ofrece el texto hasta que termina el tiempo.
  const timing = has('real') && writing.exam?.topicId === topic.id && !writing.exam.ended

  function saveReview({ words, level, marks }) {
    recordActivity(ESSAY_ACTIVITY)
    update((w) => ({ ...w, reviews: [...w.reviews, { at: Date.now(), topicId: topic.id, stage: stage.id, words, level, marks }] }))
    markDone()
  }

  function pickTopic(id) {
    setReviewing(false)
    update((w) => ({ ...w, topicId: id }))
  }

  return (
    <article className="saber-route">
      <Link to={SABER_WRITING_PATH} className="saber-link">Volver a las etapas</Link>
      <header>
        <p className="saber-label">Etapa {stage.n} de {STAGES.length}</p>
        <h2 className="saber-section">{stage.name}</h2>
      </header>
      <details className="panel saber-block saber-fold" open={theoryOpen}>
        <summary><h3>Lo que necesitas saber</h3></summary>
        <ul>{stage.teoria.map((t) => <li key={t}>{t}</li>)}</ul>
      </details>

      {has('quiz') && (
        <WritingQuiz
          stageId={stage.id}
          seen={writing.seen}
          onAnswered={(id) => update((w) => ({ ...w, seen: [...w.seen.filter((x) => x !== id), id] }))}
          onDone={markDone}
        />
      )}
      {stage.kind !== 'quiz' && !timing && <TopicPicker topic={topic} onChange={pickTopic} />}
      {has('write') && <FirstLine key={topic.id} topic={topic} value={draft.stance ?? ''} onChange={(stance) => setDraft({ stance })} />}
      {has('plan') && <Plan key={topic.id} plan={draft.plan ?? {}} onChange={(plan) => setDraft({ plan })} showCheck />}
      {has('paragraphs') && (
        <>
          <PlanNotes plan={draft.plan ?? {}} />
          <ParagraphFields values={draft.paragraphs ?? {}} onChange={(paragraphs) => setDraft({ paragraphs })} />
        </>
      )}
      {has('essay') && (
        <>
          <PlanNotes plan={draft.plan ?? {}} />
          <EssayField value={text} onChange={(essay) => setDraft({ essay })} />
        </>
      )}
      {has('real') && (
        <WritingExam topic={topic} exam={writing.exam?.topicId === topic.id ? writing.exam : null} onExam={(exam) => update((w) => ({ ...w, exam }))} />
      )}
      {has('real') && !timing && <EssayField value={text} onChange={(exam) => setDraft({ exam })} />}

      {(has('paragraphs') || has('essay') || has('real')) && !timing && (
        reviewing && text.trim()
          ? <WritingReview key={topic.id} topic={topic} text={text} stageName={stage.name} draft={draft} onDraft={setDraft} onSave={saveReview} />
          : <button type="button" className="btn-primary" disabled={!text.trim()} onClick={() => setReviewing(true)}>Revisar mi texto</button>
      )}
      {next && <Link to={`${SABER_WRITING_PATH}/${next.id}`} className="saber-link">Siguiente etapa: {next.name}</Link>}
    </article>
  )
}

/** Comunicación Escrita: `/saber/ruta/CE/:stage?` */
function Writing({ stageId, tabs }) {
  const [writing, update, error] = useSaved(() => saberRepository.getWriting(), (value) => saberRepository.saveWriting(value))
  const stage = STAGES.find((s) => s.id === stageId)
  return (
    <>
      {error && <p role="alert" className="saber-error">{error}</p>}
      {writing && (stage ? <Stage stage={stage} writing={writing} update={update} /> : <StageList writing={writing} tabs={tabs} />)}
    </>
  )
}

export default Writing
