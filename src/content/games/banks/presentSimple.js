// Present simple, he / she / it (+s). Game "conjugador".
// To add content: add a line to ROWS. [subject + gap sentence, base verb, correct, misspelled, rule]

const ROWS = [
  ['My brother ___ (love) pasta.', 'love', 'loves', 'loveses', 'ps-s', 'He, she, it: add s.'],
  ['We ___ (eat) rice.', 'eat', 'eat', 'eates', 'ps-plural', 'We, you, they: no s.'],
  ['She ___ (have) coffee.', 'have', 'has', 'haves', 'ps-has', 'Have es irregular: he, she, it → has.'],
  ['My mother ___ (cook) fish.', 'cook', 'cooks', 'cookes', 'ps-s', 'He, she, it: add s.'],
  ['He ___ (watch) TV.', 'watch', 'watches', 'watchs', 'ps-es', 'Termina en -ch, -sh, -s, -x, -o: add es.'],
  ['The baby ___ (drink) milk.', 'drink', 'drinks', 'drinkes', 'ps-s', 'The baby = it: add s.'],
  ['My sister ___ (study) at night.', 'study', 'studies', 'studys', 'ps-ies', 'Consonante + y: cambia la y por ies.'],
  ['They ___ (like) soup.', 'like', 'like', 'likees', 'ps-plural', 'They: no s.'],
  ['She ___ (go) to the market.', 'go', 'goes', 'gos', 'ps-es', 'Termina en -o: add es.'],
  ['He ___ (wash) the dishes.', 'wash', 'washes', 'washs', 'ps-es', 'Termina en -sh: add es.'],
  ['My friends ___ (prefer) tea.', 'prefer', 'prefer', 'preferes', 'ps-plural', 'My friends = they: no s.'],
  ['My aunt ___ (fry) fish.', 'fry', 'fries', 'frys', 'ps-ies', 'Consonante + y: cambia la y por ies.'],
]

function row([enunciado, base, correct, wrong, etiqueta, explicacion], index) {
  return {
    id: `g1-${String(index + 1).padStart(3, '0')}`,
    juego: 'conjugador',
    enunciado,
    opciones: [correct, base === correct ? `${base}s` : base, wrong],
    respuesta: correct,
    etiqueta,
    explicacion,
  }
}

export const CONJUGADOR = ROWS.map(row)

export const CONJUGADOR_ETIQUETAS = {
  'ps-s': 'Present simple: +s',
  'ps-es': 'Present simple: +es',
  'ps-ies': 'Present simple: y → ies',
  'ps-has': 'Present simple: has',
  'ps-plural': 'Present simple: plural sin s',
}
