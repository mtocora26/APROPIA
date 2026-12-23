import { VERBS } from '../../decks/verbData.js'
import { ingOf } from '../../decks/verbForms.js'
import { VERB_PICTURES } from '../../decks/verbPictures.js'

// Banco visual: palabra (en inglés o español) → emoji. Cada emoji se muestra con su SVG de
// OpenMoji (public/img/openmoji/). Para ilustrar más ejercicios, añade palabras aquí.
const BANK = {
  '📚': 'study studying studied studies learn learned learning homework',
  '🏫': 'school student students teacher',
  '📝': 'exam test report',
  '🚶': 'go went gone going caminando walk walked',
  '🏃': 'run running ran',
  '🏊': 'swim swimming swam pool',
  '😴': 'sleep sleeping slept durmiendo',
  '🍳': 'cook cooking cooked cocinando cocinaron dinner',
  '🍣': 'sushi',
  '📖': 'read reading leyendo book books novela',
  '✉️': 'letter email send',
  '🎧': 'listen listening music radio song',
  '🎬': 'watch watching watched movie film show',
  '🎮': 'play playing played game jugando jugaron videojuegos',
  '⚽': 'football',
  '🎉': 'party',
  '📞': 'phone call called',
  '✍️': 'write wrote writing written',
  '🍽️': 'eat ate eaten breakfast',
  '🛒': 'buy bought comprando',
  '💰': 'money dinero billetera',
  '🌧️': 'rain raining rainy',
  '🥶': 'cold',
  '😫': 'tired',
  '😊': 'happy',
  '🏖️': 'beach playa',
  '🏠': 'house home casa',
  '🌳': 'garden yard park',
  '🎤': 'sing singing sang',
  '💃': 'dance dancing danced',
  '💬': 'talk talking talked spoke hablaron',
  '⏳': 'wait waiting waited',
  '💼': 'work working worked office oficina project',
  '🧑‍⚕️': 'doctor nurse',
  '🧑‍🤝‍🧑': 'friend friends',
  '👪': 'mother grandmother sister brother',
  '🎁': 'gift regalo',
  '🔑': 'keys',
  '👓': 'glasses',
  '🪟': 'window',
  '🚗': 'car auto',
  '✈️': 'trip',
  '🏚️': 'earthquake',
  '👶': 'baby',
  '🚿': 'shower',
  '🧹': 'clean',
  '💔': 'break broke broken',
  '🚪': 'open',
  '🥛': 'leche',
  '🥚': 'huevos',
  '🍎': 'manzanas',
  '💧': 'agua',
  '🧃': 'jugo',
  '🎂': 'pastel',
  '🕯️': 'velas',
  '🥤': 'bebidas',
  '⏰': 'noon',
  '🌅': 'morning',
  '🌙': 'night',
  '🤝': 'help meet',
  '💭': 'remember thought know think',
  '🏗️': 'build built',
  '🛬': 'arrive arrived',
  '🎒': 'bring brought bags',
  '🎈': 'decorando',
  '🧁': 'horneando',
  '🏆': 'ganando',
  '🛋️': 'sala',
  '🪑': 'sit sitting table mesa',
}

// Todas las formas de cada verbo con imagen (go, went, gone, going). Las palabras del banco
// mandan: el último que se agrega al Map gana.
const VERB_WORDS = VERBS.filter((verb) => VERB_PICTURES[verb.id]).flatMap((verb) =>
  [verb.base, verb.past, verb.participle, ingOf(verb.base)].map((word) => [word, VERB_PICTURES[verb.id]]),
)

const PICTURE_BY_WORD = new Map([
  ...VERB_WORDS,
  ...Object.entries(BANK).flatMap(([emoji, words]) => words.split(' ').map((word) => [word, emoji])),
])

export const BANK_EMOJIS = [...new Set([...Object.keys(BANK), ...Object.values(VERB_PICTURES)])]

/** First bank emoji whose word appears in the text, or null. */
export function pictureFor(...texts) {
  const words = texts
    .filter((text) => typeof text === 'string')
    .join(' ')
    .toLowerCase()
    .match(/[a-záéíóúñ]+/g)

  for (const word of words ?? []) {
    if (PICTURE_BY_WORD.has(word)) return PICTURE_BY_WORD.get(word)
  }
  return null
}

/** OpenMoji file name for an emoji (without extension): "1F3E0", "1F9D1-200D-2695-FE0F". */
export function openMojiName(emoji) {
  return [...emoji].map((char) => char.codePointAt(0).toString(16).toUpperCase()).join('-')
}
