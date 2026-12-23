/**
 * Formato único de pregunta de los juegos de práctica. Todos los juegos leen esto,
 * así agregar contenido nuevo es agregar objetos a un banco, sin tocar código.
 *
 *   Question {
 *     id:          "g1-001"
 *     juego:       id del juego en el catálogo ("conjugador")
 *     enunciado:   lo que ve el estudiante (con "___" si hay hueco)
 *     opciones:    respuestas posibles / fichas (opcional en "unir")
 *     respuesta:   la correcta
 *     etiqueta:    tema que se mide, agrupa los resultados ("present-simple-s")
 *     explicacion: una línea para mostrar al fallar (opcional)
 *     nivel:       1 o 2 (opcional): 1 = con más apoyo, 2 = con menos
 *     imagen:      nombre de un icono Aplika (src/ui/aplika-icons.js) que se muestra junto al enunciado (opcional)
 *     revela:      icono que aparece al responder, sin dar la respuesta antes (opcional)
 *     apoyo:       frases de ayuda que se muestran bajo el enunciado (opcional)
 *     tambien:     otras etiquetas que esta pregunta también mide (opcional)
 *   }
 */

export const MECANICAS = ['eleccion', 'fichas', 'posicion', 'unir', 'mejor', 'corregir', 'pares', 'mixta']

/**
 * "mixta": a game whose questions each play with their own mechanic, chosen by `tipo` (the note's names).
 * "corregir" here is the note's version: choose the corrected sentence among the options.
 */
export const MECANICA_DE_TIPO = { una: 'eleccion', corregir: 'eleccion', mejor: 'mejor', ordenar: 'fichas', unir: 'pares' }

/** Mechanic that plays `question` in a game with mechanic `mecanica` (the game's own, or by tipo in a "mixta" game). */
export function mechanicOf(mecanica, question) {
  return mecanica === 'mixta' ? MECANICA_DE_TIPO[question?.tipo] : mecanica
}

/** What the student answers in "pares": every pair, in the order of `pares`. */
export function pairsAnswer(pares) {
  return pares.map((pair) => `${pair.izq} → ${pair.der}`).join(' ; ')
}

/** Text in English with its simple Spanish translation, for the bilingual games: `{en, es}`. */
export function isBilingual(value) {
  return typeof value === 'object' && value !== null && typeof value.en === 'string' && value.en.trim() !== '' && typeof value.es === 'string' && value.es.trim() !== ''
}

/** Values of an option in a "mejor" question. */
export const VALORES = ['mejor', 'tambien', 'no']

function fail(question, message) {
  return new TypeError(`Pregunta ${question?.id ?? '?'}: ${message}`)
}

/** Palabras de una frase, separadas por espacios. */
export function words(sentence) {
  return sentence.trim().split(/\s+/).filter(Boolean)
}

/** Todas las frases que salen de poner `adverb` en cada hueco entre palabras. */
export function insertions(sentence, adverb) {
  const list = words(sentence)
  return list.map((_, i) => [...list.slice(0, i + 1), adverb, ...list.slice(i + 1)].join(' '))
}

/** Returns `question` if valid for the mechanic, otherwise throws. */
export function validateQuestion(question, game) {
  if (typeof question !== 'object' || question === null) throw fail(question, 'no es un objeto')
  const mecanica = mechanicOf(game, question)
  for (const key of ['id', 'juego', 'enunciado', 'respuesta', 'etiqueta']) {
    if (typeof question[key] !== 'string' || question[key].trim() === '') throw fail(question, `falta «${key}»`)
  }
  if (question.explicacion !== undefined && typeof question.explicacion !== 'string' && !isBilingual(question.explicacion)) {
    throw fail(question, '«explicacion» debe ser texto o {en, es}')
  }
  if (question.nivel !== undefined && question.nivel !== 1 && question.nivel !== 2) throw fail(question, '«nivel» debe ser 1 o 2')
  for (const key of ['imagen', 'revela']) {
    if (question[key] !== undefined && typeof question[key] !== 'string') throw fail(question, `«${key}» debe ser el nombre de un icono`)
  }
  if (question.apoyo !== undefined && typeof question.apoyo !== 'string') throw fail(question, '«apoyo» debe ser texto')
  if (question.tambien !== undefined && (!Array.isArray(question.tambien) || question.tambien.some((tag) => typeof tag !== 'string'))) {
    throw fail(question, '«tambien» debe ser una lista de etiquetas')
  }
  if (!MECANICAS.includes(mecanica)) throw fail(question, `mecánica desconocida «${mecanica}»`)

  const options = question.opciones
  if (mecanica !== 'corregir' && mecanica !== 'pares' && (mecanica !== 'unir' || options !== undefined)) {
    if (!Array.isArray(options) || options.some((option) => typeof option !== 'string')) {
      throw fail(question, '«opciones» debe ser una lista de textos')
    }
  }

  if (mecanica === 'eleccion' || mecanica === 'mejor') {
    if (options.length < 2) throw fail(question, 'necesita al menos 2 opciones')
    if (new Set(options).size !== options.length) throw fail(question, 'opciones repetidas')
    if (!options.includes(question.respuesta)) throw fail(question, 'la respuesta no está en las opciones')
  }

  if (mecanica === 'mejor') {
    // The detail says, for every option, how good it is and why (in English and Spanish).
    const detail = question.detalle
    if (typeof detail !== 'object' || detail === null) throw fail(question, 'falta «detalle» con el valor y el porqué de cada opción')
    for (const option of options) {
      const item = detail[option]
      if (!item || !VALORES.includes(item.valor)) throw fail(question, `«${option}» necesita un valor: ${VALORES.join(', ')}`)
      if (!isBilingual(item.por_que)) throw fail(question, `«${option}» necesita «por_que» en inglés y español`)
    }
    const best = options.filter((option) => detail[option].valor === 'mejor')
    if (best.length !== 1 || best[0] !== question.respuesta) throw fail(question, 'debe haber una sola opción «mejor» y es la respuesta')
  }

  if (mecanica === 'corregir') {
    for (const key of ['error', 'correccion', 'motivo']) {
      if (typeof question[key] !== 'string' || question[key].trim() === '') throw fail(question, `falta «${key}»`)
    }
    if (question.respuesta !== question.correccion) throw fail(question, 'la respuesta es la corrección')
    const sentence = words(question.enunciado)
    if (!words(question.error).every((word) => sentence.includes(word))) throw fail(question, 'el error no sale de la frase')
  }

  if (mecanica === 'pares') {
    const pairs = question.pares
    if (!Array.isArray(pairs) || pairs.length < 2) throw fail(question, '«pares» necesita al menos 2 pares')
    if (pairs.some((pair) => typeof pair?.izq !== 'string' || typeof pair?.der !== 'string' || !pair.izq.trim() || !pair.der.trim())) throw fail(question, 'cada par necesita «izq» y «der»')
    if (new Set(pairs.map((pair) => pair.izq)).size !== pairs.length || new Set(pairs.map((pair) => pair.der)).size !== pairs.length) throw fail(question, 'pares repetidos')
    if (question.respuesta !== pairsAnswer(pairs)) throw fail(question, 'la respuesta es todos los pares')
  }

  if (mecanica === 'fichas') {
    const pool = [...options]
    for (const word of words(question.respuesta)) {
      const at = pool.indexOf(word)
      if (at === -1) throw fail(question, `la ficha «${word}» no está en las opciones`)
      pool.splice(at, 1)
    }
  }

  if (mecanica === 'posicion') {
    if (options.length !== 1) throw fail(question, 'lleva un solo adverbio en «opciones»')
    if (!insertions(question.enunciado, options[0]).includes(question.respuesta)) {
      throw fail(question, 'la respuesta no sale de poner el adverbio en la frase')
    }
  }

  return question
}

/** Does `chosen` (a string) answer the question? Spaces are ignored at the ends and in between. */
export function isCorrect(question, chosen) {
  return words(String(chosen ?? '')).join(' ') === words(question.respuesta).join(' ')
}

/** Validates a whole bank, also checking ids are unique. */
export function validateBank(bank, mecanica) {
  const ids = new Set()
  for (const question of bank) {
    validateQuestion(question, mecanica)
    if (ids.has(question.id)) throw fail(question, 'id repetido')
    ids.add(question.id)
  }
  return bank
}
