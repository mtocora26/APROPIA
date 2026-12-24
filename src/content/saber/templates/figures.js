/** Dibujos simples para los casos de geometría: SVG en línea, sin archivos. */
const escape = (text) => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;')

export const rect = (x, y, w, h, fill = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#111" stroke-width="2"/>`
export const circle = (x, y, r, fill = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#111" stroke-width="2"/>`
export const line = (x1, y1, x2, y2, color = '#111', width = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"/>`
export const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#111"/>`
export const label = (x, y, text, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="sans-serif" font-size="14" fill="#111">${escape(text)}</text>`

export function figure(alt, parts, height = 220) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="${height}" viewBox="0 0 320 ${height}"><rect width="320" height="${height}" fill="#fff"/>${parts.join('')}</svg>`
  return { src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`, alt }
}
