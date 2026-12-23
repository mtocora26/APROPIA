import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { setTimeout } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const env = { ...loadEnv('development', root, ''), ...process.env, AI_PROVIDER: 'ollama' }
const url = new URL(env.OLLAMA_URL || 'http://127.0.0.1:11434')
const model = env.OLLAMA_MODEL || 'qwen3:4b'
const portable = join(homedir(), '.local/share/apropia-ollama')
const portableBinary = join(portable, 'bin/ollama')
let server
let vite
let serverFailure

function stop() {
  vite?.kill('SIGTERM')
  server?.kill('SIGTERM')
}

process.on('SIGINT', stop)
process.on('SIGTERM', stop)

async function catalog() {
  const response = await fetch(new URL('/api/tags', url), { signal: AbortSignal.timeout(2000) })
  if (!response.ok) throw new Error('Ollama no responde correctamente.')
  return response.json()
}

async function main() {
  if (!['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
    throw new Error('La demo local requiere OLLAMA_URL en localhost.')
  }
  let available = await catalog().catch(() => null)
  if (!available) {
    const binary = env.OLLAMA_BIN || (existsSync(portableBinary) ? portableBinary : 'ollama')
    const serverEnv = {
      ...env,
      OLLAMA_HOST: url.host,
      OLLAMA_NO_CLOUD: '1',
      OLLAMA_CONTEXT_LENGTH: '2048',
      OLLAMA_NUM_PARALLEL: '1',
      OLLAMA_FLASH_ATTENTION: '1',
      ...(binary === portableBinary ? { HOME: portable, OLLAMA_MODELS: join(portable, 'models') } : {}),
    }
    server = spawn(binary, ['serve'], { env: serverEnv, stdio: 'inherit' })
    server.on('error', () => { serverFailure = new Error('No encontramos Ollama. Instala Ollama o configura OLLAMA_BIN.') })
    server.on('exit', () => { serverFailure = new Error('El servidor Ollama se detuvo.') })
    const deadline = Date.now() + 30_000
    while (!available && Date.now() < deadline) {
      if (serverFailure) throw serverFailure
      await setTimeout(300)
      available = await catalog().catch(() => null)
    }
    if (!available) throw new Error('Ollama no inicio a tiempo.')
  }

  if (!available.models?.some((item) => item.name === model || item.model === model)) {
    throw new Error(`El modelo ${model} no esta descargado. Descargalo en Ollama antes de la demo.`)
  }
  if (model.endsWith(':cloud')) throw new Error('La demo requiere un modelo local, no un modelo cloud.')
  console.log(`Preparando ${model} local. La primera carga puede tardar un minuto...`)
  const warmup = await fetch(new URL('/api/chat', url), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(180_000),
    body: JSON.stringify({
      model,
      stream: false,
      think: false,
      keep_alive: -1,
      options: { num_ctx: 2048, num_predict: 8, temperature: 0 },
      messages: [{ role: 'user', content: 'Responde solo: listo.' }],
    }),
  })
  const result = await warmup.json()
  if (!warmup.ok || !result.message?.content) throw new Error('No pudimos precargar el modelo local. Revisa Ollama.')
  console.log(`IA local lista: ${model}. Proveedor ollama, sin respaldo en la nube.`)
  vite = spawn(process.execPath, [join(root, 'node_modules/vite/bin/vite.js'), '--host', '127.0.0.1', '--port', '5174', ...process.argv.slice(2)], {
    cwd: root,
    env: { ...env, OLLAMA_URL: url.origin, OLLAMA_MODEL: model },
    stdio: 'inherit',
  })
  vite.on('error', (error) => {
    console.error(error.message)
    stop()
    process.exitCode = 1
  })
  vite.on('exit', (code) => {
    server?.kill('SIGTERM')
    process.exitCode = code || 0
  })
}

main().catch((error) => {
  console.error(error.message)
  stop()
  process.exitCode = 1
})