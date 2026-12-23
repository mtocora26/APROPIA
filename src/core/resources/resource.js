/** A class resource: a link the tutor opens on the shared screen. */

export const RESOURCE_TYPES = [
  { id: 'video', label: 'Video' },
  { id: 'audio', label: 'Audio' },
  { id: 'imagen', label: 'Imagen' },
  { id: 'pdf', label: 'PDF' },
  { id: 'web', label: 'Página web' },
]
export const MAX_TITLE_LENGTH = 100

export function typeLabel(tipo) {
  return RESOURCE_TYPES.find((type) => type.id === tipo)?.label ?? 'Enlace'
}

/** The link as a URL, or null when it is not a complete http(s) address. */
function parse(url) {
  try {
    const parsed = new URL(String(url).trim())
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed : null
  } catch {
    return null
  }
}

/** Seconds of "90", "90s" or "1m30s" (the `t` of a YouTube link). */
function seconds(value) {
  const match = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(value ?? '')
  return match ? Number(match[1] ?? 0) * 3600 + Number(match[2] ?? 0) * 60 + Number(match[3] ?? 0) : 0
}

function youtubeId(url) {
  const host = url.hostname.replace(/^(www|m|music)\./, '')
  const parts = url.pathname.split('/').filter(Boolean)
  let id = null
  if (host === 'youtu.be') id = parts[0]
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') id = ['embed', 'shorts', 'live'].includes(parts[0]) ? parts[1] : url.searchParams.get('v')
  return /^[\w-]{11}$/.test(id ?? '') ? id : null
}

/**
 * How the link is shown inside the page: `{ kind: 'marco' | 'imagen' | 'audio' | 'video', src }`,
 * or null for pages that do not let others embed them (those open in a new tab).
 */
export function playerFor(link) {
  const url = parse(link)
  if (!url) return null

  const youtube = youtubeId(url)
  if (youtube) {
    const start = seconds(url.searchParams.get('t') ?? url.searchParams.get('start'))
    return { kind: 'marco', src: `https://www.youtube-nocookie.com/embed/${youtube}?rel=0${start ? `&start=${start}` : ''}` }
  }

  const file = /^\/file\/d\/([\w-]+)/.exec(url.pathname)?.[1] ?? (url.pathname === '/open' ? url.searchParams.get('id') : null)
  if (url.hostname === 'drive.google.com' && /^[\w-]+$/.test(file ?? '')) return { kind: 'marco', src: `https://drive.google.com/file/d/${file}/preview` }

  // A page on http cannot load inside this one (https), so only secure files are shown here.
  if (url.protocol !== 'https:') return null
  if (/\.(png|jpe?g|gif|webp|svg)$/i.test(url.pathname)) return { kind: 'imagen', src: url.href }
  if (/\.(mp3|m4a|ogg|wav)$/i.test(url.pathname)) return { kind: 'audio', src: url.href }
  if (/\.(mp4|webm)$/i.test(url.pathname)) return { kind: 'video', src: url.href }
  return null
}

/** Best guess of the type of a link; Drive does not say it, so there the tutor chooses. */
export function guessType(link) {
  const url = parse(link)
  if (!url) return 'web'
  if (youtubeId(url) || /\.(mp4|webm)$/i.test(url.pathname)) return 'video'
  if (/\.(mp3|m4a|ogg|wav)$/i.test(url.pathname)) return 'audio'
  if (/\.(png|jpe?g|gif|webp|svg)$/i.test(url.pathname)) return 'imagen'
  if (/\.pdf$/i.test(url.pathname)) return 'pdf'
  return 'web'
}

/** Builds a valid resource or throws with a message for the form. */
export function createResource({ id, tema, titulo, url, tipo, createdAt }) {
  const parsed = parse(url)
  if (!parsed) throw new TypeError('Pega el enlace completo, con https://')
  const title = String(titulo ?? '').trim().replace(/\s+/g, ' ')
  if (title === '') throw new TypeError('Ponle un nombre al recurso')
  if (title.length > MAX_TITLE_LENGTH) throw new TypeError(`El nombre no puede superar ${MAX_TITLE_LENGTH} caracteres`)
  return validateResource({ id, tema, titulo: title, url: parsed.href, tipo: tipo || guessType(url), createdAt })
}

/** Returns `resource` if valid, otherwise throws. */
export function validateResource(resource) {
  const texts = ['id', 'tema', 'titulo', 'url', 'createdAt']
  if (typeof resource !== 'object' || resource === null || texts.some((key) => typeof resource[key] !== 'string' || resource[key] === '')) {
    throw new TypeError('El recurso guardado no es válido')
  }
  if (!parse(resource.url) || !RESOURCE_TYPES.some((type) => type.id === resource.tipo)) throw new TypeError('El recurso guardado no es válido')
  return resource
}
