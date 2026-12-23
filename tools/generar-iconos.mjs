// Genera los iconos de la PWA a partir de public/favicon.svg. Uso: node tools/generar-iconos.mjs
import { readFile } from 'node:fs/promises'
import sharp from 'sharp'

const BG = '#0d0f12'
const svg = await readFile(new URL('../public/favicon.svg', import.meta.url))
const out = (name) => new URL(`../public/icons/${name}`, import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')

/** El logo ocupa `ratio` del lado, centrado sobre el fondo grafito (la versión «maskable» deja margen de seguridad). */
async function icon(name, size, ratio) {
  const inner = Math.round(size * ratio)
  const logo = await sharp(svg, { density: 384 }).resize(inner, inner).png().toBuffer()
  await sharp({ create: { width: size, height: size, channels: 4, background: BG } })
    .composite([{ input: logo, gravity: 'center' }])
    .png()
    .toFile(out(name))
  console.log('✓', name)
}

await icon('icon-192.png', 192, 1)
await icon('icon-512.png', 512, 1)
await icon('icon-maskable-512.png', 512, 0.62)
await icon('apple-touch-icon.png', 180, 0.86)
