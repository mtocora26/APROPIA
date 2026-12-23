import { createHash } from 'node:crypto'
import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'
import { PREPARED_CHALLENGES } from '../src/content/challenges/prepared.js'
import { isExplanation, isQuickExercise, QUESTION_COUNT } from '../src/core/challenge/challenge.js'
import { generateChallenge } from '../server/generarReto.js'

const root = fileURLToPath(new URL('../', import.meta.url))

export function toPreparedTopic(challenge, topic) {
  const questions = challenge.questions
  if (!Array.isArray(questions) || questions.length !== QUESTION_COUNT
    || !questions.slice(0, -1).every(isQuickExercise)
    || !isExplanation(questions.at(-1)) || !questions.at(-1).modelAnswer?.trim()) {
    throw new Error('La ronda necesita cuatro preguntas rapidas y una explicacion con respuesta modelo.')
  }
  const digest = createHash('sha256').update(topic.trim().toLocaleLowerCase('es')).digest('hex').slice(0, 12)
  const id = `preparado-${digest}`
  return {
    id,
    title: challenge.title,
    subtitle: 'Preguntas preparadas con Gemini',
    language: 'es',
    source: 'gemini',
    sourceTopic: topic.trim(),
    preparedAt: new Date().toISOString(),
    questions: questions.map((question, index) => ({ ...question, id: `${id}-q${index + 1}` })),
  }
}

async function main() {
  const topics = process.argv.slice(2).map((topic) => topic.trim()).filter(Boolean)
  if (topics.length === 0) {
    throw new Error('Uso: npm run preparar:demo -- "Fotosintesis" "Leyes de Newton"')
  }
  const env = { ...loadEnv('development', root, ''), ...process.env }
  if (!env.GEMINI_API_KEY) throw new Error('Configura GEMINI_API_KEY para preparar las preguntas mientras tengas internet.')
  Object.assign(process.env, env, { AI_PROVIDER: 'gemini' })

  const prepared = new Map(PREPARED_CHALLENGES.map((topic) => [topic.id, topic]))
  for (const topic of topics) {
    console.log(`Preparando preguntas con Gemini: ${topic}...`)
    const challenge = toPreparedTopic(await generateChallenge({ topic }), topic)
    prepared.set(challenge.id, challenge)
  }
  const content = `export const PREPARED_CHALLENGES = ${JSON.stringify([...prepared.values()], null, 2)}\n`
  await writeFile(new URL('../src/content/challenges/prepared.js', import.meta.url), content, 'utf8')
  console.log(`Guardadas ${prepared.size} rondas. Revisa las preguntas antes de la feria.`)
  console.log('Luego ejecuta npm run dev:local: preguntas guardadas y retroalimentacion de Qwen en vivo.')
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
}