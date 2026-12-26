import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { SABER } from '../../content/saber/index.js'
import { REVIEW_BATCH } from '../../core/saber/review.js'
import { STAGES } from '../../content/saber/writing.js'
import { EXPRESS_DURATIONS, expressCount, MODES, simulacro2Count, trainingModules, trainingPool } from '../../core/saber/modes.js'
import Panel from '../../ui/Panel.jsx'
import { DailyGoal, DailySettings } from './SaberDaily.jsx'
import { SABER_ROUTE_PATH, SABER_WRITING_PATH } from './paths.js'

const SOURCE_LABELS = { oficial: 'Oficial ICFES', generado: 'Entrenamiento propio', simulacro2: 'Simulacro 2026-2' }
const TRAIN_SOURCES = [['todas', 'Todas'], ['oficial', 'Solo oficiales'], ['propio', 'Banco propio']]
const pendingLabel = (n) => `${n} ${n === 1 ? 'pendiente' : 'pendientes'}`

/** Grupo de opciones como fichas: una sola (`radio`) o varias (`checkbox`). */
function Chips({ legend, type, name, options, value, onChange }) {
  const isOn = (id) => (type === 'radio' ? value === id : value.includes(id))
  return (
    <fieldset className="saber-field">
      <legend>{legend}</legend>
      <div className="saber-chips">
        {options.map(({ id, label, hint }) => (
          <label key={id} className={`saber-chip${isOn(id) ? ' saber-chip--on' : ''}`}>
            <input type={type} name={name} checked={isOn(id)} onChange={() => onChange(id)} />
            <span>{label}</span>
            {hint && <small>{hint}</small>}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/** Elige el modo y sus opciones; `onStart(mode, options)` arma la sesión (puede lanzar un error legible). */
function SaberHome({ snapshot, startError, onToday, onGoal, onStart }) {
  const { dueCount, dueByModule, daily, goal } = snapshot
  const modules = SABER.choiceModules
  const [mode, setMode] = useState('practice')
  const [moduleId, setModuleId] = useState(modules[0].id)
  const [competencia, setCompetencia] = useState('')
  const [duration, setDuration] = useState(30)
  const [expressModules, setExpressModules] = useState(['RC', 'LC', 'CC', 'IN'])
  const [sources, setSources] = useState(['oficial'])
  const [trainModule, setTrainModule] = useState('Todas')
  const [trainSource, setTrainSource] = useState('todas')
  const [topic, setTopic] = useState('')
  const [area, setArea] = useState('Todas')
  const [stageId, setStageId] = useState(STAGES[0].id)
  const navigate = useNavigate()
  const [reviewModule, setReviewModule] = useState('Todos')
  const [error, setError] = useState('')
  // En el celular los demás modos empiezan cerrados: lo primero es la meta de hoy y la ruta.
  const [moreOpen] = useState(() => globalThis.matchMedia?.('(min-width: 601px)').matches ?? true)

  const toggle = (list, setList, id) => setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id])
  // Comunicación Escrita se entrena escribiendo: en vez de preguntas, abre una de sus etapas.
  const writing = mode === 'training' && trainModule === 'CE'
  const topicList = trainModule !== 'Todas' ? SABER.topics[trainModule]?.list ?? [] : []
  const reviewFilter = dueByModule[reviewModule] ? reviewModule : null
  const pending = reviewFilter ? dueByModule[reviewFilter] : dueCount
  const current = MODES.find((m) => m.id === mode)
  const moduleChips = modules.map((m) => ({ id: m.id, label: m.id, hint: m.name }))

  function count() {
    switch (mode) {
      case 'practice': return SABER.officialOf(moduleId).filter((q) => !competencia || q.competencia === competencia).length
      case 'simulation': return SABER.officialOf(moduleId).length
      case 'express': return expressCount(SABER, expressModules, sources)
      case 'review': return Math.min(pending, REVIEW_BATCH)
      case 'training': return trainingPool(SABER, { moduleId: trainModule, source: trainSource, topic: topic || null }).length
      default: return simulacro2Count(SABER, area)
    }
  }

  function submit(event) {
    event.preventDefault()
    setError('')
    if (writing) {
      navigate(`${SABER_WRITING_PATH}/${stageId}`)
      return
    }
    const options = {
      practice: { moduleId, competencia: competencia || undefined },
      simulation: { moduleId },
      express: { durationMinutes: duration, modules: expressModules, sources },
      review: { moduleFilter: reviewFilter },
      training: { moduleId: trainModule, source: trainSource, topic: topic || null },
      simulacro2: { area },
    }[mode]
    try {
      onStart(mode, options)
    } catch (err) {
      setError(err.message)
    }
  }

  const n = count()
  const extra = {
    simulation: ' · ' + Math.round((n * (SABER.getModule(moduleId)?.targetSeconds ?? 0)) / 60) + ' min contra el reloj',
    express: ' · ' + duration + ' min',
  }[mode] ?? ''

  return (
    <form className="saber-home" onSubmit={submit}>
      <DailyGoal daily={daily} onStart={onToday} error={startError} />

      <Link to={SABER_ROUTE_PATH} className="saber-study">
        <b>Estudiar por temas</b>
        <small>Razonamiento, Lectura Crítica y Comunicación Escrita</small>
      </Link>

      <details className="saber-more" open={moreOpen}>
      <summary><h2 className="saber-section">Más formas de practicar</h2></summary>

      <div className="saber-layout">
        <fieldset className="saber-modes">
          <legend>1 · Elige cómo practicar</legend>
          {MODES.filter((m) => m.id !== 'today').map((m) => (
            <label key={m.id} className={`saber-mode${mode === m.id ? ' saber-mode--on' : ''}`}>
              <input type="radio" name="mode" checked={mode === m.id} onChange={() => setMode(m.id)} />
              <i aria-hidden="true" />
              <span className="saber-mode__text">
                <b>{m.title}</b>
                <small>{m.text}</small>
              </span>
              {m.id === 'review' && dueCount > 0 && <em className="saber-mode__badge">{dueCount}</em>}
            </label>
          ))}
        </fieldset>

        <Panel featured as="div" className="saber-setup">
          <p className="saber-label">2 · Ajusta</p>
          <h2 className="saber-setup__title">{current.title}</h2>
          <p className="saber-setup__text">{current.text}</p>

          {(mode === 'practice' || mode === 'simulation') && (
            <Chips legend="Módulo" type="radio" name="module" options={moduleChips} value={moduleId} onChange={(id) => { setModuleId(id); setCompetencia('') }} />
          )}
          {mode === 'practice' && (
            <label className="saber-field">
              <span>Competencia</span>
              <select className="field" value={competencia} onChange={(e) => setCompetencia(e.target.value)}>
                <option value="">Todas</option>
                {SABER.competenciasOf(moduleId).map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
          )}
          {mode === 'express' && (
            <>
              <Chips legend="Duración" type="radio" name="dur" options={EXPRESS_DURATIONS.map((d) => ({ id: d, label: `${d} min` }))} value={duration} onChange={setDuration} />
              <Chips legend="Áreas" type="checkbox" name="areas" options={moduleChips} value={expressModules} onChange={(id) => toggle(expressModules, setExpressModules, id)} />
              <Chips legend="Fuentes" type="checkbox" name="src" options={Object.entries(SOURCE_LABELS).map(([id, label]) => ({ id, label }))} value={sources} onChange={(id) => toggle(sources, setSources, id)} />
            </>
          )}
          {mode === 'training' && (
            <>
              <Chips legend="Módulo" type="radio" name="tmod" options={[{ id: 'Todas', label: 'Todas' }, ...trainingModules(SABER).map((m) => ({ id: m.id, label: m.id, hint: m.name })), { id: 'CE', label: 'CE', hint: SABER.getModule('CE').name }]} value={trainModule} onChange={(id) => { setTrainModule(id); setTopic('') }} />
              {writing ? (
                <label className="saber-field">
                  <span>Etapa</span>
                  <select className="field" value={stageId} onChange={(e) => setStageId(e.target.value)}>
                    {STAGES.map((s) => <option key={s.id} value={s.id}>{s.n}. {s.name}</option>)}
                  </select>
                </label>
              ) : (
                <Chips legend="Fuente" type="radio" name="tsrc" options={TRAIN_SOURCES.map(([id, label]) => ({ id, label }))} value={trainSource} onChange={setTrainSource} />
              )}
              {topicList.length > 0 && (
                <label className="saber-field">
                  <span>Tema</span>
                  <select className="field" value={topic} onChange={(e) => setTopic(e.target.value)}>
                    <option value="">Todos</option>
                    {topicList.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </label>
              )}
            </>
          )}
          {mode === 'simulacro2' && (
            <Chips legend="Área" type="radio" name="area" options={['Todas', ...SABER.simulacro2Areas()].map((id) => ({ id, label: id }))} value={area} onChange={setArea} />
          )}
          {mode === 'review' && dueCount > 0 && (
            <Chips
              legend="Módulo"
              type="radio"
              name="rmod"
              options={[{ id: 'Todos', label: 'Todos', hint: pendingLabel(dueCount) }, ...modules.filter((m) => dueByModule[m.id]).map((m) => ({ id: m.id, label: m.id, hint: pendingLabel(dueByModule[m.id]) }))]}
              value={reviewFilter ?? 'Todos'}
              onChange={setReviewModule}
            />
          )}
          {mode === 'review' && dueCount === 0 && <p className="saber-setup__text">No tienes nada pendiente. Lo que fallas vuelve de una vez; lo que aciertas, al día siguiente o más tarde.</p>}

          {error && <p role="alert" className="saber-error">{error}</p>}
          <div className="saber-start">
            <button type="submit" className="btn-primary" disabled={!writing && n === 0}>Empezar</button>
            <p className="saber-start__count">
              {writing ? <><b>{STAGES.length}</b> etapas</> : <><b>{n}</b> preguntas{mode === 'review' && pending > n ? ` de ${pending} pendientes` : extra}</>}
            </p>
          </div>
        </Panel>
      </div>

      </details>

      <DailySettings goal={goal} onGoal={onGoal} />
    </form>
  )
}

export default SaberHome
