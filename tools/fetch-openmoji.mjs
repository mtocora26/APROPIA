// Baja a public/img/openmoji/ los SVG de OpenMoji que el contenido usa y aún no están.
// Uso: npm run openmoji            (descarga lo que falta)
//      npm run openmoji -- --check (solo lista lo que falta; sale con 1 si falta algo)
//
// OpenMoji (https://openmoji.org) es CC BY-SA 4.0: ver la sección «Créditos» del README.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { openMojiName } from '../src/content/courses/english-tenses/pictureBank.js'
import { usedEmoji } from '../src/content/courses/english-tenses/usedEmoji.js'

const VERSION = '15.0.0'
const SOURCE = `https://cdn.jsdelivr.net/npm/openmoji@${VERSION}/color/svg`
const OUT = join(fileURLToPath(new URL('..', import.meta.url)), 'public', 'img', 'openmoji')
const checkOnly = process.argv.includes('--check')

// Algunos archivos de OpenMoji llevan el selector FE0F en el nombre y otros no: se prueban las variantes.
const variants = (name) => [...new Set([name, name.replace(/-FE0F/g, ''), name.includes('FE0F') ? name : `${name}-FE0F`])]

async function download(emoji) {
  const name = openMojiName(emoji)
  for (const variant of variants(name)) {
    const response = await fetch(`${SOURCE}/${variant}.svg`)
    if (response.ok) {
      writeFileSync(join(OUT, `${name}.svg`), await response.text())
      return true
    }
  }
  return false
}

const missing = usedEmoji().filter((emoji) => !existsSync(join(OUT, `${openMojiName(emoji)}.svg`)))

if (missing.length === 0) {
  console.log('Todas las imágenes de OpenMoji están en public/img/openmoji/.')
} else if (checkOnly) {
  console.log(`Faltan ${missing.length}: ${missing.join(' ')}`)
  process.exit(1)
} else {
  mkdirSync(OUT, { recursive: true })
  const failed = []
  for (const emoji of missing) {
    if (!(await download(emoji))) failed.push(emoji)
  }
  console.log(`Descargadas ${missing.length - failed.length} de ${missing.length}.`)
  if (failed.length > 0) {
    console.log(`Sin SVG en OpenMoji ${VERSION} (se verán con el emoji del sistema): ${failed.join(' ')}`)
    process.exitCode = 1
  }
}
