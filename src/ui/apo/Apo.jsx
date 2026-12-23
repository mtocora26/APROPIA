import './apo.js'

/**
 * Apo, the Apropia mascot (`apo-mascota/`). Only the figure: what Apo says is
 * rendered next to it by the caller, in the app's own type and shapes, so it
 * is read once by screen readers and the figure stays decorative.
 *
 * @param {{ pose?: 'picaro' | 'guino' | 'celebra' | 'sin-trampa' | 'ups' | 'piensa' | 'apurado', size?: number }} props
 */
function Apo({ pose = 'picaro', size = 72 }) {
  return (
    <span className="apo" aria-hidden="true">
      <apo-mascot pose={pose} size={String(size)} />
    </span>
  )
}

export default Apo
