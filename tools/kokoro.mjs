import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'

const HEALTH = 'http://127.0.0.1:8787/health'
const SERVER = fileURLToPath(new URL('./kokoro-server/server.py', import.meta.url))
const WINDOWS = process.platform === 'win32'
// The same places server.py looks in.
const HOME = process.env.KOKORO_HOME || (WINDOWS ? join(homedir(), 'kokoro') : '/opt/kokoro-tts')
const PYTHON = join(HOME, 'venv', ...(WINDOWS ? ['Scripts', 'python.exe'] : ['bin', 'python3']))
const START_TIMEOUT_MS = 60_000

async function isRunning() {
  try {
    return (await fetch(HEALTH, { signal: AbortSignal.timeout(1000) })).ok
  } catch {
    return false
  }
}

/**
 * Starts the Kokoro voice next to the dev server. It never blocks it: without Kokoro the browser voices are used.
 * @returns {() => void} stops it, only if it was started here
 */
export function startKokoro() {
  let child
  let ended = false

  async function start() {
    if (await isRunning()) return console.log('Voz Kokoro: ya estaba encendida')
    if (ended) return
    if (!existsSync(PYTHON)) return console.log(`Voz Kokoro: no está instalada en ${HOME}. Se usan las voces del navegador.`)

    let problem = ''
    child = spawn(PYTHON, [SERVER], { stdio: ['ignore', 'ignore', 'pipe'], windowsHide: true })
    child.stderr.on('data', (chunk) => { problem = (problem + chunk).slice(-2000) })
    child.on('error', (error) => { problem = error.message })
    child.on('close', () => {
      if (!ended) console.warn(`Voz Kokoro: se apagó. ${problem.trim().split('\n').at(-1)}`)
      ended = true
    })

    const deadline = Date.now() + START_TIMEOUT_MS
    while (!ended && Date.now() < deadline) {
      if (await isRunning()) return console.log('Voz Kokoro: lista')
      await wait(500)
    }
    if (!ended) console.warn('Voz Kokoro: está tardando en encender. Mientras tanto se usan las voces del navegador.')
  }

  start()
  return () => {
    ended = true
    child?.kill()
  }
}
