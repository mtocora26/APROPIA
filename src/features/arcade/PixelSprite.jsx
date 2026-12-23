import { PALETTE } from './sprites.js'

/** Runs of the same color in a row, so a sprite is a few rectangles instead of one per pixel. */
function runs(rows) {
  const rects = []
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const color = row[x]
      let end = x + 1
      while (end < row.length && row[end] === color) end += 1
      if (color !== '.') rects.push({ x, y, w: end - x, color })
      x = end
    }
  })
  return rects
}

/** A sprite of `sprites.js` as crisp pixels, `scale` screen pixels per sprite pixel. */
function PixelSprite({ rows, scale = 6, className = '', label }) {
  const width = rows[0].length
  const height = rows.length
  return (
    <svg
      className={`pixel-sprite ${className}`.trim()}
      width={width * scale}
      height={height * scale}
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {runs(rows).map((rect) => (
        <rect key={`${rect.x}-${rect.y}`} x={rect.x} y={rect.y} width={rect.w} height={1} fill={PALETTE[rect.color] ?? rect.color} />
      ))}
    </svg>
  )
}

export default PixelSprite
