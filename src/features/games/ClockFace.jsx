import { digital, handAngles } from './clockLogic.js'

const TICKS = Array.from({ length: 60 }, (_, i) => i)
const NUMBERS = Array.from({ length: 12 }, (_, i) => i + 1)

function polar(angleDeg, radius) {
  const rad = (angleDeg * Math.PI) / 180
  return { x: 150 + radius * Math.sin(rad), y: 150 - radius * Math.cos(rad) }
}

/** Analog clock. The minute hand takes the accent color so it reads from the back of the room. */
function ClockFace({ h, m, decorative = false }) {
  const angles = handAngles(h, m)
  const hourEnd = polar(angles.hour, 62)
  const minuteEnd = polar(angles.minute, 100)

  return (
    <svg
      className="clock-face"
      viewBox="0 0 300 300"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : `Clock showing ${digital(h, m)}`}
      aria-hidden={decorative || undefined}
    >
      <circle cx="150" cy="150" r="144" className="clock-face__plate" />
      {TICKS.map((i) => {
        const big = i % 5 === 0
        const from = polar(i * 6, big ? 124 : 134)
        const to = polar(i * 6, 140)
        return (
          <line
            key={i}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            className={big ? 'clock-face__tick clock-face__tick--big' : 'clock-face__tick'}
          />
        )
      })}
      {NUMBERS.map((n) => {
        const spot = polar(n * 30, 106)
        return (
          <text key={n} x={spot.x} y={spot.y + 10} textAnchor="middle" className="clock-face__number">
            {n}
          </text>
        )
      })}
      <line x1="150" y1="150" x2={hourEnd.x} y2={hourEnd.y} className="clock-face__hour" />
      <line x1="150" y1="150" x2={minuteEnd.x} y2={minuteEnd.y} className="clock-face__minute" />
      <circle cx="150" cy="150" r="10" className="clock-face__pin" />
    </svg>
  )
}

export default ClockFace
