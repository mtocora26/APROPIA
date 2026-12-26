import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { EXAM_PLAN_MS, EXAM_WRITE_MS, examClock } from '../../core/saber/writing.js'
import { PARAGRAPHS, PLAN } from '../../content/saber/writing.js'
import Meter from '../../ui/Meter.jsx'
import Panel from '../../ui/Panel.jsx'
import { formatClock } from './format.js'

const LINES = 26

/** Hoja para escribir a mano: solo aparece al imprimir, en lugar de la app. */
function PrintSheet({ topic }) {
  return createPortal(
    <div className="saber-sheet" aria-hidden="true">
      <p>{topic.context}</p>
      <p><b>{topic.prompt}</b></p>
      <p>Plan (10 minutos): {PLAN.map((f) => f.name.toLowerCase()).join(', ')}.</p>
      <div className="saber-sheet__plan" />
      <p>Texto (30 minutos): {PARAGRAPHS.map((p) => p.name.toLowerCase()).join(', ')}.</p>
      {Array.from({ length: LINES }, (_, i) => <i key={i} />)}
    </div>,
    document.body,
  )
}

/** Reloj del ensayo: 10 minutos de plan y 30 de escritura. Guarda la hora de inicio, así sigue si se apaga la pantalla. */
function WritingExam({ topic, exam, onExam }) {
  const [now, setNow] = useState(() => Date.now())
  const running = Boolean(exam && !exam.ended)

  useEffect(() => {
    if (!running) return undefined
    const timer = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(timer)
  }, [running])

  function begin() {
    const at = Date.now()
    setNow(at)
    onExam({ topicId: topic.id, startedAt: at, writingAt: at + EXAM_PLAN_MS, ended: false })
  }

  function startWriting() {
    const at = Date.now()
    setNow(at)
    onExam({ ...exam, writingAt: at })
  }

  if (!running) {
    return (
      <Panel className="saber-block saber-stack">
        <h3>{exam ? 'Terminaste. Pasa tu texto abajo' : 'Con reloj y a mano'}</h3>
        <p>{exam ? 'Escríbelo o díctalo tal como quedó en el papel, con sus errores.' : 'Ten listo papel y lapicero. Si cierras la app, el reloj sigue.'}</p>
        <div className="saber-actions">
          <button type="button" className={exam ? 'btn-secondary' : 'btn-primary'} onClick={begin}>{exam ? 'Hacerlo otra vez' : 'Empezar los 40 minutos'}</button>
          <button type="button" className="btn-secondary" onClick={() => window.print()}>Imprimir la hoja</button>
        </div>
        <PrintSheet topic={topic} />
      </Panel>
    )
  }

  const { phase, remaining } = examClock(exam, now)
  return (
    <Panel className="saber-block saber-stack">
      <h3>{{ plan: 'Planea en el papel', write: 'Escribe a mano', over: 'Se acabó el tiempo' }[phase]}</h3>
      <p>{topic.context}</p>
      <p className="saber-question__prompt">{topic.prompt}</p>
      {phase !== 'over' && (
        <>
          <p className="saber-exam__clock" role="timer" aria-label="Tiempo restante">{formatClock(remaining)}</p>
          <Meter value={remaining} max={phase === 'plan' ? EXAM_PLAN_MS : EXAM_WRITE_MS} segments={20} label="Tiempo que queda" />
        </>
      )}
      <div className="saber-actions">
        {phase === 'plan' && <button type="button" className="btn-primary" onClick={startWriting}>Ya planeé: empezar a escribir</button>}
        {phase !== 'plan' && <button type="button" className="btn-primary" onClick={() => onExam({ ...exam, ended: true })}>{phase === 'over' ? 'Pasar mi texto' : 'Ya terminé'}</button>}
        <button type="button" className="btn-secondary" onClick={() => onExam(null)}>Cancelar</button>
      </div>
    </Panel>
  )
}

export default WritingExam
