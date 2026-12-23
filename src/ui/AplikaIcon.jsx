import { ICONS } from './aplika-icons.js'

/**
 * One of the Aplika illustrations (src/ui/aplika-icons.js, 64x64, own artwork).
 * The SVG strings are ours, not user input. Decorative: the text next to it carries the meaning.
 */
function AplikaIcon({ name, size = 64, className }) {
  const inner = ICONS[name]
  if (!inner) return null

  return <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={{ __html: inner }} />
}

export default AplikaIcon
