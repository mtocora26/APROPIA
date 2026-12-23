import { useEffect, useRef, useState } from 'react'
import { ACTIVITIES, WHEEL_TIMES } from './gamesData.js'
import { digital, routineAnswer } from './clockLogic.js'

const COLORS = ['var(--accent)', 'var(--state-dominio)', 'var(--state-refuerzo)', '#b08cff']
const SLICE = 360 / 8
const SPIN_MS = 3400

function wheelSlices(labels) {
  const center = 160
  const radius = 150
  return labels.map((label, i) => {
    const from = (i * SLICE * Math.PI) / 180
    const to = ((i + 1) * SLICE * Math.PI) / 180
    const x1 = center + radius * Math.sin(from)
    const y1 = center - radius * Math.cos(from)
    const x2 = center + radius * Math.sin(to)
    const y2 = center - radius * Math.cos(to)
    const mid = i * SLICE + SLICE / 2
    const flip = mid > 180
    return { label, i, path: `M160 160 L${x1} ${y1} A150 150 0 0 1 ${x2} ${y2} Z`, mid, flip }
  })
}

function Wheel({ labels, rotation, name }) {
  return (
    <div className="games-wheelbox">
      <div className="games-wheelbox__pointer" />
      <svg viewBox="0 0 320 320" className="games-wheel" style={{ transform: `rotate(${rotation}deg)` }} role="img" aria-label={name}>
        {wheelSlices(labels).map((slice) => (
          <g key={slice.i}>
            <path d={slice.path} fill={COLORS[slice.i % 4]} stroke="var(--bg)" strokeWidth="3" />
            <text
              transform={`rotate(${slice.flip ? slice.mid + 90 : slice.mid - 90} 160 160)`}
              x={slice.flip ? 116 : 204}
              y="167"
              textAnchor={slice.flip ? 'end' : 'start'}
              className="games-wheel__label"
            >
              {slice.label}
            </text>
          </g>
        ))}
        <circle cx="160" cy="160" r="18" fill="var(--bg)" stroke="var(--ink)" strokeWidth="4" />
      </svg>
    </div>
  )
}

/** Index of the slice under the pointer after rotating by `degrees`. */
function sliceAt(degrees) {
  return Math.floor(((360 - (degrees % 360)) % 360) / SLICE)
}

/** Two wheels (what I do, what time): the student says the whole sentence. */
function DaySpinner() {
  const [rotation, setRotation] = useState([0, 0])
  const [pick, setPick] = useState(null)
  const [spinning, setSpinning] = useState(false)
  const [showQ, setShowQ] = useState(false)
  const [showA, setShowA] = useState(false)
  const timeout = useRef(null)

  useEffect(() => () => clearTimeout(timeout.current), [])

  function spin() {
    if (spinning) return
    const next = [rotation[0] + 1440 + Math.random() * 360, rotation[1] + 1800 + Math.random() * 360]
    setRotation(next)
    setSpinning(true)
    setPick(null)
    setShowQ(false)
    setShowA(false)
    timeout.current = setTimeout(() => {
      setSpinning(false)
      setPick({ activity: ACTIVITIES[sliceAt(next[0])], time: WHEEL_TIMES[sliceAt(next[1])] })
    }, SPIN_MS)
  }

  return (
    <div className="games-stage games-stage--wide">
      <div className="games-wheels">
        <div>
          <Wheel labels={ACTIVITIES.map((a) => a.short)} rotation={rotation[0]} name="Wheel of daily activities" />
          <p className="games-cap">What I do</p>
        </div>
        <div>
          <Wheel labels={WHEEL_TIMES.map((t) => digital(t.h, t.m))} rotation={rotation[1]} name="Wheel of times" />
          <p className="games-cap">What time</p>
        </div>
      </div>

      <div className="games-side">
        <button type="button" className="btn-primary games-spin" onClick={spin} disabled={spinning}>¡Girar!</button>
        <div className="games-result" aria-live="polite">
          <p className="games-big">{spinning ? '…' : pick ? `${pick.activity.verb} · ${digital(pick.time.h, pick.time.m)}` : '?'}</p>
          {pick && showQ && <p className="games-say">What time do you {pick.activity.verb}?</p>}
          {pick && showA && (
            <p className="games-say games-say--good">{routineAnswer(pick.activity.verb, pick.time.h, pick.time.m)}</p>
          )}
        </div>
        <div className="games-row">
          <button type="button" className="btn-secondary" disabled={!pick} onClick={() => setShowQ(true)}>Mostrar pregunta</button>
          <button type="button" className="btn-secondary" disabled={!pick} onClick={() => setShowA(true)}>Mostrar respuesta</button>
        </div>
      </div>
    </div>
  )
}

export default DaySpinner
