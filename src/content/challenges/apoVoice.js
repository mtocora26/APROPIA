import { isCalibrated } from '../../core/challenge/challenge.js'

/**
 * What Apo says on each answer. It sounds like a person, not a machine,
 * because it reacts to what actually happened (what you picked, how fast,
 * the streak, coming back from a miss) and because each situation has a few
 * ways of saying it. Short on purpose: read at a glance, or heard.
 *
 * Tone: pícaro, de «tú», sin exclamaciones y sin prometer repasos que la
 * plataforma no agenda.
 */

const LINES = {
  correct: {
    recuperar: ['Lo sacaste de memoria. Así se queda.', 'Eso salió de tu cabeza, no de la pantalla.', 'Sin mirar y bien. Así se estudia.'],
    detectar: ['La pillaste. Eso es leer con lupa.', 'Viste la trampa antes que yo.', 'Nada se te escapa hoy.'],
    conectar: ['Ideas conectadas. Ahora se sostienen.', 'Todo en su lugar.', 'Encajaste las piezas.'],
    explicar: ['Lo explicaste. Ya es tuyo.', 'Eso lo dice alguien que entendió.', 'Si lo explicas así, lo entendiste.'],
  },
  wrong: {
    recuperar: ['Mira la azul y sigue.', 'Esta es de las que se aprenden fallando.', 'Ya sabes cuál repasar.'],
    detectar: ['La falsa se escondió bien.', 'Esa trampa engaña a muchos.', 'Lee la falsa otra vez: ahí está el truco.'],
    conectar: ['Una pareja se cruzó. Mira cuál.', 'Casi todo encaja. Revisa la que falló.', 'Se mezclaron dos. Pasa hasta en las mejores familias.'],
    explicar: ['Vas armando la idea. Mira qué falta.', 'Ahí hay algo. Complétalo con lo que falta.', 'Buen intento. Lee lo que te faltó.'],
  },
  fast: ['Rapidísimo.', 'Ni lo pensaste.', 'Eso fue al instante.'],
  justInTime: ['Al límite, pero bien.', 'Justo a tiempo.'],
  recovered: ['Y te recuperaste de la anterior.', 'La anterior ya quedó atrás.'],
  timeout: ['El reloj ganó esta. A la próxima, confía en tu primera idea.', 'Se acabó el tiempo. Responder aunque dudes también enseña.'],
  partial: ['Vas bien. Te falta un pedazo.', 'Estás cerca. Mira qué te faltó.'],
  aiFailed: ['La IA no respondió. Compara tú; esta no suma.'],
  calibration: {
    sureRight: ['Seguro y acertaste: bien calibrado.', 'Dijiste que sabías, y sabías.'],
    sureWrong: ['Estabas seguro y fallaste: esa conviene repasarla.', 'Te sentías seguro. Justo esas son las que engañan.'],
    unsureWrong: ['Dudaste y fallaste: sabías que no sabías. Eso también cuenta.', 'Tu duda tenía razón. Eso es conocerte.'],
    unsureRight: ['Dudaste y acertaste: sabes más de lo que crees.', 'Ves, sí sabías.'],
  },
}

const FAST_SHARE = 0.35
const LATE_SHARE = 0.8
const STREAK_TO_MENTION = 3

/** Same question, same line: stable across re-renders, different between questions. */
export function pick(options, seed) {
  let hash = 0
  for (const char of String(seed)) hash = (hash * 31 + char.charCodeAt(0)) | 0
  return options[Math.abs(hash) % options.length]
}

/**
 * @param {object} input
 * @param {string} input.technique
 * @param {object} input.answer     the recorded answer ({ correct, timedOut, sure, value, elapsedMs })
 * @param {object} input.exercise
 * @param {number | null} input.limitMs
 * @param {object[]} input.before   answers before this one
 * @returns {{ pose: string, say: string }}
 */
export function apoSays({ technique, answer, exercise, limitMs, before = [] }) {
  const seed = exercise.id
  if (answer.value?.verdict === 'skipped') return { pose: 'guino', say: pick(LINES.aiFailed, seed) }
  if (answer.timedOut) return { pose: 'ups', say: pick(LINES.timeout, seed) }

  if (technique === 'calibrar') return calibrationSays(answer, seed)
  if (answer.value?.verdict === 'partial') return { pose: 'guino', say: pick(LINES.partial, seed) }

  if (!answer.correct) {
    // Naming what they picked shows Apo saw their answer, not just the score.
    const picked = exercise.type === 'choice' && typeof answer.value === 'string' ? `Elegiste «${answer.value}».` : ''
    return { pose: 'ups', say: join(picked, pick(LINES.wrong[technique], seed)) }
  }

  const share = limitMs && answer.elapsedMs != null ? answer.elapsedMs / limitMs : null
  let pace = ''
  if (share != null && share < FAST_SHARE) pace = pick(LINES.fast, seed)
  else if (share != null && share > LATE_SHARE) pace = pick(LINES.justInTime, seed)

  const streak = streakEndingHere(before) + 1
  const after = streak >= STREAK_TO_MENTION
    ? `${streak} seguidas.`
    : before.at(-1) && !before.at(-1).correct ? pick(LINES.recovered, seed) : ''

  return { pose: 'celebra', say: join(pace, pick(LINES.correct[technique], seed), after) }
}

function calibrationSays(answer, seed) {
  const lines = LINES.calibration
  const key = answer.sure ? (answer.correct ? 'sureRight' : 'sureWrong') : answer.correct ? 'unsureRight' : 'unsureWrong'
  let pose = 'guino'
  if (answer.correct && answer.sure) pose = 'celebra'
  else if (!answer.correct && answer.sure) pose = 'ups'
  return { pose, say: pick(lines[key], seed), calibrated: isCalibrated(answer) }
}

function streakEndingHere(before) {
  let streak = 0
  for (let i = before.length - 1; i >= 0 && before[i].correct; i -= 1) streak += 1
  return streak
}

function join(...parts) {
  return parts.filter(Boolean).join(' ')
}
