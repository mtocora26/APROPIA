import { useRef, useState } from 'react'
import ClockFace from './ClockFace.jsx'
import { digital, LEVELS, minuteFromAngle, moveMinute, numericPhrase, randomTime, spokenPhrase } from './clockLogic.js'

/** Free play: the tutor moves the hands (drag or buttons), hides the answer and asks "What time is it?". */
function ClockLab() {
  const [time, setTime] = useState({ h: 7, m: 30 })
  const [level, setLevel] = useState(2)
  const [hidden, setHidden] = useState(false)
  const dragging = useRef(false)
  const box = useRef(null)

  const spoken = spokenPhrase(time.h, time.m)
  const numeric = numericPhrase(time.h, time.m)

  function pointAt(event) {
    const rect = box.current.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    const minute = minuteFromAngle((Math.atan2(dx, -dy) * 180) / Math.PI)
    setTime((current) => moveMinute(current, minute))
  }

  return (
    <div className="games-stage">
      <div
        className="games-clockbox"
        ref={box}
        onPointerDown={(event) => {
          dragging.current = true
          event.currentTarget.setPointerCapture?.(event.pointerId)
          pointAt(event)
        }}
        onPointerMove={(event) => dragging.current && pointAt(event)}
        onPointerUp={() => { dragging.current = false }}
        onPointerCancel={() => { dragging.current = false }}
      >
        <ClockFace h={time.h} m={time.m} />
      </div>

      <div className="games-side">
        <p className="games-lead">Arrastra la aguja larga o usa los botones.</p>
        <div className={hidden ? 'games-blur' : undefined} aria-hidden={hidden || undefined}>
          <p className="games-digital">{digital(time.h, time.m)}</p>
          <p className="games-say">It’s {spoken}.</p>
          {numeric !== spoken && <p className="games-say games-say--alt">or: {numeric}</p>}
        </div>

        <div className="games-row">
          <button type="button" className="btn-secondary" onClick={() => setTime((t) => ({ ...t, h: (t.h % 12) + 1 }))}>+ hora</button>
          <button type="button" className="btn-secondary" onClick={() => setTime((t) => ({ ...t, h: ((t.h + 10) % 12) + 1 }))}>− hora</button>
          {[0, 15, 30, 45].map((m) => (
            <button key={m} type="button" className="games-chip" aria-pressed={time.m === m} onClick={() => setTime((t) => ({ ...t, m }))}>
              :{String(m).padStart(2, '0')}
            </button>
          ))}
        </div>

        <div className="games-row">
          <button type="button" className="btn-primary" onClick={() => setTime((t) => randomTime(level, t))}>Hora al azar</button>
          <button type="button" className="btn-secondary" aria-pressed={hidden} onClick={() => setHidden((v) => !v)}>
            {hidden ? 'Mostrar respuesta' : 'Ocultar respuesta'}
          </button>
        </div>

        <LevelPicker level={level} onChange={setLevel} />
      </div>
    </div>
  )
}

export function LevelPicker({ level, onChange }) {
  return (
    <div className="games-row" role="group" aria-label="Dificultad">
      {LEVELS.map((item) => (
        <button key={item.id} type="button" className="games-chip" aria-pressed={level === item.id} onClick={() => onChange(item.id)}>
          {item.label} <small>{item.hint}</small>
        </button>
      ))}
    </div>
  )
}

export default ClockLab
