import { TECHNIQUES } from '../../core/challenge/challenge.js'
import Apo from '../../ui/apo/Apo.jsx'

/**
 * Apo next to the technique this question practices, and what Apo has to say
 * about it. `quiet` (on the answer) keeps only the technique: Apo has moved
 * down to the feedback.
 */
function TechniqueCoach({ technique, pose = 'picaro', line, quiet = false }) {
  const info = TECHNIQUES[technique]
  return (
    <aside className={`reto-coach${quiet ? ' reto-coach--quiet' : ''}`} aria-label="Técnica de estudio">
      {/* Keyed by pose: Apo hops each time he changes face. */}
      {!quiet && (
        <span key={pose} className="reto-coach__apo">
          <Apo pose={pose} size={64} />
        </span>
      )}
      <div className="reto-coach__text">
        <p className="reto-coach__technique">
          <span className="label">Técnica</span> {info.name}
        </p>
        {!quiet && <p className="reto-coach__line">{line ?? info.why}</p>}
      </div>
    </aside>
  )
}

export default TechniqueCoach
