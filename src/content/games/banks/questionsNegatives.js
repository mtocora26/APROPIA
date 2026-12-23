// Questions and negatives. Games "arma-frase" (word order) and "auxiliar" (do / does / don’t / doesn’t).

/** [correct sentence, extra token that does not belong, etiqueta, explanation] */
const BUILD_ROWS = [
  ['Does she like fish?', 'likes', 'orden-s-tras-does', 'Después de does el verbo va sin s.'],
  ['They don’t eat breakfast at home', 'doesn’t', 'orden-auxiliar', 'They → don’t, no doesn’t.'],
  ['What time does he have lunch?', 'has', 'orden-s-tras-does', 'Con does el verbo queda en base: have.'],
  ['My father doesn’t drink coffee', 'drinks', 'orden-s-tras-does', 'Después de doesn’t el verbo va sin s.'],
  ['Do you have lunch at noon?', 'does', 'orden-auxiliar', 'You → do, no does.'],
  ['How often do you eat rice?', 'does', 'orden-auxiliar', 'You → do, no does.'],
  ['I never drink soda', 'don’t', 'orden-adverbio', 'El adverbio va antes del verbo; never ya es negativo.'],
  ['She always has breakfast at 7:00', 'have', 'orden-adverbio', 'El adverbio va antes del verbo: always has.'],
]

export const ARMA_FRASE = BUILD_ROWS.map(([sentence, extra, etiqueta, explicacion], index) => ({
  id: `g2-${String(index + 1).padStart(3, '0')}`,
  juego: 'arma-frase',
  enunciado: 'Ordena las fichas. Sobra una.',
  opciones: [...sentence.split(' '), extra],
  respuesta: sentence,
  etiqueta,
  explicacion,
}))

/** [sentence with gap, answer, explanation] */
const AUX_ROWS = [
  ['___ you like fish?', 'do', 'You → do.'],
  ['___ she eat meat?', 'does', 'She → does.'],
  ['He ___ drink coffee.', 'doesn’t', 'He → doesn’t.'],
  ['We ___ eat pork.', 'don’t', 'We → don’t.'],
  ['What time ___ your mother cook?', 'does', 'Your mother = she → does.'],
  ['They ___ have breakfast at home.', 'don’t', 'They → don’t.'],
  ['___ your brother like soup?', 'does', 'Your brother = he → does.'],
  ['I ___ eat fish.', 'don’t', 'I → don’t.'],
  ['___ they drink milk?', 'do', 'They → do.'],
  ['My sister ___ eat eggs.', 'doesn’t', 'My sister = she → doesn’t.'],
  ['What time ___ you have dinner?', 'do', 'You → do.'],
  ['___ he study at night?', 'does', 'He → does.'],
  ['You ___ drink soda.', 'don’t', 'You → don’t.'],
  ['She ___ like salad.', 'doesn’t', 'She → doesn’t.'],
  ['___ we have lunch at noon?', 'do', 'We → do.'],
  ['The baby ___ eat rice.', 'doesn’t', 'The baby = it → doesn’t.'],
]

const THIRD_PERSON = ['does', 'doesn’t']
const AUX_TAGS = { do: 'aux-do', does: 'aux-does', 'don’t': 'aux-dont', 'doesn’t': 'aux-doesnt' }

export const AUXILIAR = AUX_ROWS.map(([enunciado, respuesta, explicacion], index) => ({
  id: `g3-${String(index + 1).padStart(3, '0')}`,
  juego: 'auxiliar',
  enunciado,
  opciones: ['do', 'does', 'don’t', 'doesn’t'],
  respuesta,
  etiqueta: AUX_TAGS[respuesta],
  tambien: [THIRD_PERSON.includes(respuesta) ? 'persona-he-she-it' : 'persona-i-you-we-they'],
  explicacion,
}))

export const QUESTIONS_NEGATIVES_ETIQUETAS = {
  'orden-s-tras-does': 'Orden: verbo sin s después de does / doesn’t',
  'orden-auxiliar': 'Orden: auxiliar correcto',
  'orden-adverbio': 'Orden: adverbio bien ubicado',
  'aux-do': 'Auxiliar: do',
  'aux-does': 'Auxiliar: does',
  'aux-dont': 'Auxiliar: don’t',
  'aux-doesnt': 'Auxiliar: doesn’t',
  'persona-i-you-we-they': 'Persona: I, you, we, they',
  'persona-he-she-it': 'Persona: he, she, it',
}
