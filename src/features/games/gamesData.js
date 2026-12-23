import { PRACTICE_GAMES } from '../../content/games/index.js'

// Content for the class games. Everything students read or say is in English;
// the tutor-facing labels (tips, buttons) are in Spanish.

/** `short` goes on the wheel, `verb` completes "What time do you ___?". */
export const ACTIVITIES = [
  { short: 'get up', verb: 'get up' },
  { short: 'breakfast', verb: 'have breakfast' },
  { short: 'go to work', verb: 'go to work' },
  { short: 'lunch', verb: 'have lunch' },
  { short: 'study', verb: 'study' },
  { short: 'dinner', verb: 'have dinner' },
  { short: 'gym', verb: 'go to the gym' },
  { short: 'go to bed', verb: 'go to bed' },
]

export const WHEEL_TIMES = [
  { h: 6, m: 30 }, { h: 7, m: 15 }, { h: 8, m: 0 }, { h: 12, m: 30 },
  { h: 1, m: 0 }, { h: 4, m: 45 }, { h: 7, m: 30 }, { h: 10, m: 0 },
]

/** Words in the right order; the game shuffles them. */
export const SENTENCES = [
  ['I', 'get up', 'at', 'six thirty'],
  ['We', 'have lunch', 'at', 'one o’clock'],
  ['I', 'go to bed', 'at', 'ten o’clock'],
  ['What time', 'do you', 'get up?'],
  ['You', 'study', 'at', 'four thirty'],
  ['What time', 'do you', 'have dinner?'],
  ['I', 'go to the gym', 'at', 'seven forty-five'],
  ['She', 'goes to work', 'at', 'eight o’clock'],
  ['He', 'has breakfast', 'at', 'seven fifteen'],
]

export const MEMORY_PAIRS = [
  { h: 3, m: 0 }, { h: 7, m: 30 }, { h: 9, m: 15 }, { h: 11, m: 45 }, { h: 6, m: 0 }, { h: 2, m: 30 },
]

/** What the mimer acts out; the class guesses with "Do you ... at ...?". */
export const MIME_CARDS = [
  { verb: 'wake up', time: { h: 6, m: 30 } },
  { verb: 'brush your teeth', time: { h: 7, m: 0 } },
  { verb: 'take a shower', time: { h: 7, m: 15 } },
  { verb: 'have breakfast', time: { h: 7, m: 45 } },
  { verb: 'go to work', time: { h: 8, m: 30 } },
  { verb: 'study English', time: { h: 4, m: 0 } },
  { verb: 'cook dinner', time: { h: 6, m: 45 } },
  { verb: 'watch TV', time: { h: 9, m: 0 } },
  { verb: 'play football', time: { h: 5, m: 30 } },
  { verb: 'go to bed', time: { h: 10, m: 15 } },
  { verb: 'take the bus', time: { h: 7, m: 50 } },
  { verb: 'wash the dishes', time: { h: 8, m: 15 } },
]

/** `starter` starts the sentence the student should build. */
export const QUESTIONS = [
  { q: 'What time do you get up?', starter: 'I get up at ...' },
  { q: 'What time do you have breakfast?', starter: 'I have breakfast at ...' },
  { q: 'What time do you go to work or school?', starter: 'I go to ... at ...' },
  { q: 'What time do you have lunch?', starter: 'I have lunch at ...' },
  { q: 'What time do you have dinner?', starter: 'I have dinner at ...' },
  { q: 'What time do you go to bed?', starter: 'I go to bed at ...' },
  { q: 'What do you do in the morning?', starter: 'In the morning, I ...' },
  { q: 'What do you do in the evening?', starter: 'In the evening, I ...' },
  { q: 'What do you do on weekends?', starter: 'On weekends, I ...' },
  { q: 'Do you get up early or late?', starter: 'I get up early / late.' },
  { q: 'When do you study English?', starter: 'I study English on ... at ...' },
  { q: 'What’s your favorite time of the day? Why?', starter: 'My favorite time is ... because ...' },
]

/** A day told in order. `events` are already in the right sequence; the game shuffles them. */
export const DAYS = [
  {
    who: 'Ana',
    events: [
      { text: 'gets up', part: 'in the morning', time: { h: 6, m: 30 } },
      { text: 'has breakfast', part: 'in the morning', time: { h: 7, m: 15 } },
      { text: 'goes to work', part: 'in the morning', time: { h: 8, m: 0 } },
      { text: 'has lunch', part: 'in the afternoon', time: { h: 12, m: 30 } },
      { text: 'goes to the gym', part: 'in the evening', time: { h: 6, m: 0 } },
      { text: 'goes to bed', part: 'at night', time: { h: 10, m: 30 } },
    ],
  },
  {
    who: 'Carlos',
    events: [
      { text: 'wakes up', part: 'in the morning', time: { h: 7, m: 0 } },
      { text: 'takes a shower', part: 'in the morning', time: { h: 7, m: 15 } },
      { text: 'goes to school', part: 'in the morning', time: { h: 7, m: 45 } },
      { text: 'has lunch', part: 'in the afternoon', time: { h: 1, m: 0 } },
      { text: 'does homework', part: 'in the afternoon', time: { h: 4, m: 30 } },
      { text: 'watches TV', part: 'in the evening', time: { h: 8, m: 0 } },
    ],
  },
]

/** `tip` is what the tutor needs to run the game without thinking. */
const CLOCK_GAMES = [
  { id: 'lab', icon: 'clock', short: 'Leer y decir la hora', label: 'Reloj', tip: 'Mueve la aguja larga o usa los botones. Oculta la respuesta, pregunta “What time is it?” y luego muéstrala.' },
  { id: 'challenge', icon: 'qmark', short: '¿Qué hora es? por equipos', label: 'Reto por equipos', tip: 'Los equipos van por turnos. Muestra el reloj, dales 15 segundos, revela y suma el punto con el botón verde.' },
  { id: 'spinner', icon: 'sunrise', short: 'Rutinas con dos ruedas', label: 'Ruleta del día', tip: 'Gira las dos ruedas. Cada estudiante dice la frase completa (“I get up at six thirty”). Primero pregunta, luego muestra la respuesta modelo.' },
  { id: 'builder', icon: 'pencil', short: 'Ordenar palabras en frases', label: 'Armar frases', tip: 'Ellos te dicen qué palabra tocar primero, segundo… Practica el orden de la frase.' },
  { id: 'memory', icon: 'book', short: 'Parejas de reloj y hora', label: 'Memoria', tip: 'Ellos dicen dos números de carta. Mismo reloj y misma hora escrita = pareja.' },
  { id: 'mime', icon: 'cat', short: 'Actuar y preguntar', label: 'Mímica', tip: 'Saca una carta y mándale la actividad por chat privado a quien actúa (o déjalo mirar la pantalla un momento). Los demás preguntan “Do you ... at ...?”.' },
  { id: 'ask', icon: 'mic', short: 'Preguntas de rutina en parejas', label: 'Pregunta y responde', tip: 'La app elige quién pregunta y quién responde. Si se traba, dale la pista para empezar la frase.' },
  { id: 'order', icon: 'girl', short: 'Ordenar el día de Ana', label: 'El día de Ana', tip: 'Ordenen la rutina. Al acertar salen las frases completas en tercera persona (she gets up, he has…).' },
]

export const CLOCK_BLOQUE = 'What time is it? · Daily routine'

/**
 * Every game in the page, grouped by `bloque` (the syllabus block). The clock games above are
 * class-specific; the practice games come from the shared catalog (content/games), where adding
 * one needs no change here.
 */
export const GAMES = [
  ...CLOCK_GAMES.map((game) => ({ ...game, bloque: CLOCK_BLOQUE })),
  ...PRACTICE_GAMES.map((game) => ({
    id: game.id,
    label: game.titulo,
    bloque: game.bloque,
    icon: game.icono,
    practice: game,
    tip: `${game.como} Entrena: ${game.entrena}. Cuándo: ${game.momento} (${game.minutos} min).`,
  })),
]
