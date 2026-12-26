// Arma las actividades de un tema a partir de su contenido. El orden alterna tipos, como pide docs/idiomas/MODULO.md.

/** `[frase, respuesta, [distractores], por qué]` */
const questions = (n, rows) => rows.map(([prompt, answer, others, why], i) => ({ id: `en-${n}-q${i + 1}`, prompt, answer, options: [answer, ...others], why }))

/** `[ronda, frase, traducción, respuesta, [distractores] o null, porqué en, porqué es, etiqueta, [instrucción en, es]]` */
const exercises = (prefix, rows) => rows.map((row, i) => (Array.isArray(row) ? choice(`${prefix}-${i + 1}`, row) : ordering(`${prefix}-${i + 1}`, row)))

/** Fila de «ordena»: las piezas van desordenadas en el juego; `sobra` es la que no va. */
export const piece = (ronda, es, respuesta, piezas, en, porque, etiqueta, sobra) => ({ ronda, es, respuesta, piezas, en, porque, etiqueta, sobra })

/** En «ordena» la frase es la pista en español y las opciones son las piezas. */
const ordering = (id, { ronda, es, respuesta, piezas, en, porque, etiqueta, sobra }) => ({
  id,
  ronda,
  frase: piezas ? 'Build the sentence.' : 'Say it in English.',
  frase_es: es,
  ...(piezas && { opciones: piezas }),
  ...(sobra && { sobra }),
  ...(!piezas && { instruccion: { en: 'Say it in English.', es: 'Dilo en inglés.' } }),
  respuesta,
  porque: { en, es: porque },
  etiqueta,
})

const choice = (id, [ronda, frase, frase_es, respuesta, others, en, es, etiqueta, ask, cartel]) => ({
  id,
  ...(cartel && { cartel }),
  ronda,
  frase,
  frase_es,
  ...(others && { opciones: [respuesta, ...others] }),
  respuesta,
  porque: { en, es },
  etiqueta,
  ...(ask && { instruccion: { en: ask[0], es: ask[1] } }),
})

/**
 * `{ titulo, mecanica, mision: [en, es], rows, pregunta?: [en, es], carteles?: [[id, titulo, texto, traducción]] }`.
 * `pregunta` reemplaza la consigna de la mecánica en los ejercicios con opciones. En «cartel», el último dato de
 * cada fila es el id de su cartel.
 */
const game = (id, { titulo, mecanica, mision: [en, es], rows, pregunta, carteles }) => ({
  id,
  titulo,
  mecanica,
  mision: { en, es },
  banco: exercises(id, rows).map((exercise) => (pregunta && exercise.opciones && !exercise.instruccion ? { ...exercise, instruccion: { en: pregunta[0], es: pregunta[1] } } : exercise)),
  ...(carteles && { carteles: carteles.map(([cartel, title, text, translation]) => ({ id: cartel, titulo: title, texto: { en: text, es: translation } })) }),
})

export function topicActivities(n, { card, listen, first, practice, second, lines, talk, mission }) {
  return [
    { id: `en-${n}-ficha`, kind: 'ficha', title: card.title, blocks: card.blocks, ask: 'Explica la regla con tus palabras, como en una clase.' },
    /** `[frase a, frase b, por qué]` */
    { id: `en-${n}-oido`, kind: 'oido', title: listen.title, items: listen.pairs.map(([a, b, why], i) => ({ id: `en-${n}-oido-${i + 1}`, options: [a, b], why })) },
    { id: `en-${n}-juego-1`, kind: 'juego', title: first.title, game: game(`en-${n}-a`, first) },
    { id: `en-${n}-practica`, kind: 'practica', title: practice.title, items: questions(n, practice.rows) },
    { id: `en-${n}-juego-2`, kind: 'juego', title: second.title, game: game(`en-${n}-b`, second) },
    { id: `en-${n}-hablar`, kind: 'hablar', title: 'Frases para grabarte', lines: lines.map(([text, es, tip]) => ({ text, es, tip })) },
    { id: `en-${n}-ia`, kind: 'ia', title: talk },
    { id: `en-${n}-mision`, kind: 'mision', ...mission },
  ]
}
