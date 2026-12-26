import { spawn, spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { startKokoro } from './kokoro.mjs'

// One command: starts MongoDB in Docker (data persists in a named volume), the Kokoro voice and Vite.
const NAME = 'apropia-mongo'
// 27018 on the host so it doesn't clash with a local MongoDB service on 27017.
const PORT = process.env.APROPIA_MONGO_PORT || '27018'
const URI = `mongodb://127.0.0.1:${PORT}`

function docker(...args) {
  return spawnSync('docker', args, { encoding: 'utf8' })
}

function ensureMongo() {
  const state = docker('inspect', '-f', '{{.State.Running}}', NAME)

  if (state.status !== 0) {
    const run = docker('run', '-d', '--name', NAME, '-p', `127.0.0.1:${PORT}:27017`, '-v', 'apropia-mongo-data:/data/db', 'mongo:7')
    return run.status === 0 || run.stderr
  }
  if (state.stdout.trim() !== 'true') {
    const start = docker('start', NAME)
    return start.status === 0 || start.stderr
  }
  return true
}

// With Atlas configured in .env.local (MONGODB_URI=mongodb+srv://…) Docker is not needed.
function atlasConfigured() {
  try {
    return /^MONGODB_URI=\s*["']?mongodb\+srv:\/\//m.test(readFileSync('.env.local', 'utf8'))
  } catch {
    return false
  }
}

const atlas = atlasConfigured()
const result = atlas ? 'atlas' : ensureMongo()
if (atlas) {
  console.log('MongoDB Atlas (MONGODB_URI de .env.local); no se usa Docker')
} else if (result === true) {
  console.log(`MongoDB listo en ${URI} (contenedor apropia-mongo)`)
} else {
  console.warn(`No se pudo iniciar MongoDB (${String(result).trim()}). Se usará solo localStorage.`)
}

const stopKokoro = startKokoro()
const vite = spawn('npx', ['vite', ...process.argv.slice(2)], {
  stdio: 'inherit',
  shell: process.platform === 'win32', // npx is npx.cmd on Windows
  env: atlas ? process.env : { ...process.env, MONGODB_URI: process.env.MONGODB_URI || URI },
})
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => vite.kill(signal))
vite.on('exit', (code) => {
  stopKokoro()
  process.exit(code ?? 0)
})
