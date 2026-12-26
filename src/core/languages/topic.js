/**
 * Un tema de una ruta de idiomas (ver docs/idiomas/MODULO.md):
 *
 *   Topic { id, n, language, level, title, source, sound, talk, mission?, activities }
 *     source  de qué syllabus sale, en una línea
 *     n       número en la ruta; puede empezar en 0
 *     sound   { es, en } qué se cuida al pronunciar (en, solo en inglés)
 *     talk    { scene, focus, points: [3], role? } temario de la charla con la IA de voz
 *   Activity { id, kind, title, ...lo que pida su tipo }
 *     escribir, según `mode`:
 *       'frases'  items [{ id, es, answers }]: se ve en español y se escribe en el idioma; answers: modelo y otras válidas
 *       'dictado' items [{ id, answers, es? }]: se oye answers[0] y se escribe
 *       'texto'   { intro, points, checks, min?, example? }: redacción libre que corrige una IA
 *
 * El tema solo ordena las piezas; el progreso se guarda aparte (progress.js).
 */
export const KINDS = Object.freeze({
  ficha: { label: 'Entender', icon: 'file' },
  oido: { label: 'Oír', icon: 'volume' },
  juego: { label: 'Jugar', icon: 'play' },
  practica: { label: 'Practicar', icon: 'check' },
  escribir: { label: 'Escribir', icon: 'code' },
  recurso: { label: 'Ver y escuchar', icon: 'window' },
  hablar: { label: 'Decirlo', icon: 'mic' },
  ia: { label: 'Charla con la IA', icon: 'chat' },
  externo: { label: 'En otra app', icon: 'globe' },
  mision: { label: 'Misión', icon: 'flag' },
})

/** Las que tienen respuesta correcta: de ellas sale «Dominado». */
export const isScored = ({ kind, mode }) => ['oido', 'juego', 'practica'].includes(kind) || (kind === 'escribir' && mode !== 'texto')

/** Un tema está listo cuando ya tiene su ficha; mientras tanto solo ofrece escribir y charlar. */
export const isReady = (topic) => topic.activities.some((activity) => activity.kind === 'ficha')

const REQUIRED = { ficha: ['blocks'], oido: ['items'], juego: ['game'], practica: ['items'], hablar: ['lines'], recurso: ['url', 'by', 'tasks'], externo: ['intro', 'links'], ia: [], mision: ['steps', 'checks'], escribir: ['mode'] }
const WRITING = { frases: ['items'], dictado: ['items'], texto: ['intro', 'points', 'checks'] }
const filled = (value) => (Array.isArray(value) ? value.length > 0 : Boolean(value))

export function validateTopic(topic) {
  const fail = (message) => {
    throw new TypeError(`Tema ${topic?.id ?? '?'}: ${message}`)
  }
  for (const key of ['id', 'language', 'level', 'title', 'source', 'sound', 'talk', 'activities']) if (!filled(topic[key])) fail(`falta ${key}`)
  if (!Number.isInteger(topic.n) || topic.n < 0) fail('n debe ser un número')
  if (!TALKS[topic.language]) fail(`no hay charla para el idioma ${topic.language}`)
  if (!topic.sound.es || (talkLang(topic) === 'en' && !topic.sound.en)) fail('sound necesita es, y en si la charla va en inglés')
  if (!topic.talk.scene || !topic.talk.focus || topic.talk.points?.length !== 3) fail('la charla necesita scene, focus y 3 puntos')
  const ids = new Set()
  topic.activities.forEach((activity, index) => {
    if (!KINDS[activity.kind]) fail(`tipo desconocido: ${activity.kind}`)
    if (!activity.id || !activity.title || ids.has(activity.id)) fail(`actividad sin título o con id repetido: ${activity.id}`)
    ids.add(activity.id)
    for (const key of REQUIRED[activity.kind]) if (!filled(activity[key])) fail(`${activity.id}: falta ${key}`)
    if (activity.kind === 'escribir') {
      if (!WRITING[activity.mode]) fail(`${activity.id}: modo desconocido`)
      for (const key of WRITING[activity.mode]) if (!filled(activity[key])) fail(`${activity.id}: falta ${key}`)
      for (const item of activity.items ?? []) {
        if (!item.id || !item.answers?.length || item.answers.some((answer) => !answer) || (activity.mode === 'frases' && !item.es)) fail(`${activity.id}: ejercicio incompleto`)
      }
    }
    if (topic.activities[index - 1]?.kind === activity.kind) fail(`${activity.id}: dos seguidas del mismo tipo`)
  })
  if (isReady(topic)) {
    const kinds = topic.activities.map((activity) => activity.kind)
    if (kinds.length < 5 || kinds.length > 13) fail('un tema completo tiene de 5 a 13 actividades')
    for (const kind of ['ficha', 'oido', 'juego', 'hablar', 'ia']) if (!kinds.includes(kind)) fail(`falta una actividad de tipo ${kind}`)
  }
  return topic
}

const numbered = (points) => points.map((point, index) => `${index + 1}. ${point}`)

/** Una charla por idioma. `lang`: en qué idioma están escritos el temario y la instrucción. */
const TALKS = {
  en: { lang: 'en', write: englishTalk, correct: englishCorrection },
  fr: { lang: 'es', write: frenchTalk, correct: frenchCorrection },
}

export const talkLang = (topic) => TALKS[topic.language].lang

function englishTalk(topic, old) {
  const { scene, focus, points } = topic.talk
  return [
    `Act as my English conversation partner. I'm a Spanish speaker and I want to practise at ${topic.level} level. We'll talk by voice.`,
    `Situation: ${scene}`,
    `Help me use: ${focus}.`,
    'Talk about these points, one question at a time:',
    ...numbered(points),
    'Keep your turns short so I talk more than you, and don\'t interrupt me.',
    `When I say "feedback", stop the conversation. Tell me my 3 most important mistakes with the correct sentence. Then help me with pronunciation, especially ${topic.sound.en}: say a sentence, let me repeat it, and tell me exactly which words you heard.`,
    ...(old.length ? [`Last time I made these mistakes. Check if I repeat them: ${old.join(' / ')}`] : []),
  ]
}

/** Para quien empieza de cero: la IA habla despacio y ayuda en español. */
function frenchTalk(topic, old) {
  const { scene, focus, points, role } = topic.talk
  return [
    role ?? `Eres mi compañero de conversación en francés. Hablo español y soy principiante: usa francés de nivel ${topic.level}. Vamos a hablar por voz.`,
    `Situación: ${scene}`,
    `Ayúdame a usar: ${focus}.`,
    'Vamos por estos puntos, una pregunta corta a la vez:',
    ...numbered(points),
    'Habla despacio y no me interrumpas. Si me equivoco, di la frase correcta y pídeme repetirla. Si me bloqueo, ayúdame en español.',
    `Cuando yo diga «feedback», para. Dime en español mis 3 errores principales, con la frase correcta. Luego ayúdame con la pronunciación, sobre todo con esto: ${topic.sound.es}. Di una palabra o frase, deja que la repita y dime exactamente qué oíste.`,
    ...(old.length ? [`La última vez cometí estos errores. Fíjate si los repito: ${old.join(' / ')}`] : []),
  ]
}

function englishCorrection(topic, activity, text) {
  return [
    `Correct my writing. I'm a Spanish speaker at ${topic.level} level.`,
    `The task (in Spanish): ${activity.intro}`,
    ...numbered(activity.points),
    'For each mistake, quote it, give the correction and explain why in one short sentence. Then give me the whole text corrected, without making it harder, and tell me one thing to practise.',
    'My text:',
    text,
  ]
}

function frenchCorrection(topic, activity, text) {
  return [
    `Corrige mi texto en francés. Hablo español y soy principiante (nivel ${topic.level}).`,
    `La tarea era: ${activity.intro}`,
    ...numbered(activity.points),
    'Por cada error, cópialo, da la corrección y explica por qué en una frase corta, en español. Revisa también los acentos. Luego muéstrame el texto completo corregido, sin hacerlo más difícil, y dime una cosa para practicar.',
    'Mi texto:',
    text,
  ]
}

/** El pedido de corrección de una redacción libre. */
export const writingPrompt = (topic, activity, text) => TALKS[topic.language].correct(topic, activity, text.trim()).join('\n')

/** Lo que se pega en Gemini o ChatGPT antes de abrir la voz. `mistakes`: los errores que anotaste la última vez. */
export function aiPrompt(topic, mistakes = []) {
  const old = mistakes.map((text) => text.trim()).filter(Boolean)
  return TALKS[topic.language].write(topic, old).join('\n')
}
