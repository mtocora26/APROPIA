// Niveles: la lista de verbos de una estudiante, con las secciones tal como ella las tiene.
// Los verbos viven una sola vez en verbData.js; aquí solo se referencian por id. Un verbo
// puede aparecer en varias secciones (play está en «-ed», «vocal + y» y «no duplican»).
export const VERB_LEVELS = [
  {
    id: 'sara',
    title: 'Verbos de Sara',
    sections: [
      {
        id: 'irregular',
        title: 'Irregulares',
        verbIds: [
          'be', 'become', 'begin', 'break', 'bring', 'build', 'buy', 'catch', 'choose', 'come', 'cost', 'cut', 'do', 'draw',
          'drink', 'drive', 'eat', 'fall', 'feel', 'find', 'fly', 'forget', 'get', 'give', 'go', 'have', 'hear', 'know',
          'leave', 'lose', 'make', 'meet', 'pay', 'put', 'read', 'run', 'say', 'see', 'sell', 'send', 'sing', 'sit', 'sleep',
          'speak', 'spend', 'take', 'teach', 'tell', 'think', 'write',
        ],
      },
      {
        id: 'regular',
        title: 'Regulares: -ed',
        verbIds: [
          'accept', 'act', 'add', 'answer', 'arrive', 'ask', 'believe', 'call', 'change', 'clean', 'close', 'cook', 'dance',
          'decide', 'enjoy', 'explain', 'finish', 'help', 'invite', 'jump', 'like', 'listen', 'live', 'look', 'love', 'need',
          'open', 'paint', 'play', 'practice', 'rain', 'remember',
        ],
      },
      { id: 'vowel-y', title: 'Terminan en vocal + y', verbIds: ['enjoy', 'play', 'stay', 'pray', 'delay', 'destroy'] },
      {
        id: 'double',
        title: 'Doblan la última consonante',
        verbIds: ['stop', 'plan', 'drop', 'clap', 'grab', 'hug', 'jog', 'rub', 'shop', 'skip', 'slip', 'trip'],
      },
      { id: 'no-double', title: 'No doblan la consonante (w, x, y)', verbIds: ['fix', 'mix', 'snow', 'show', 'play', 'stay'] },
    ],
  },
]

/** Every verb id of a level, each once, in the order of its sections. */
export function levelVerbIds(level) {
  return [...new Set(level.sections.flatMap((section) => section.verbIds))]
}
