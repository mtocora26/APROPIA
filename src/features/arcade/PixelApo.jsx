import PixelSprite from './PixelSprite.jsx'
import { apoSprite } from './sprites.js'

/** Apo in 8-bit. `pose` changes the face; the CSS makes it bob, jump (celebra) or shake (ups) in steps. */
function PixelApo({ pose = 'picaro', scale = 8 }) {
  return (
    <span className="pixel-apo" data-pose={pose} key={pose}>
      <PixelSprite rows={apoSprite(pose)} scale={scale} />
    </span>
  )
}

export default PixelApo
