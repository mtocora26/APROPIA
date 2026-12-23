// Class note JSON → the common question format of the practice games (mechanic "mixta").

import { pairsAnswer } from '../../../core/games/question.js'

const INSTRUCTIONS = {
  una: { en: 'Choose one.', es: 'Elige una.' },
  corregir: { en: 'Fix the sentence. Choose one.', es: 'Corrige la frase. Elige una.' },
  mejor: { en: 'Choose the best answer.', es: 'Elige la mejor respuesta.' },
  unir: { en: 'Match the ideas.', es: 'Une las ideas.' },
  ordenar: { en: 'Put the words in order.', es: 'Ordena las palabras.' },
}

/**
 * One exercise of a class note (shape of the note JSON: tipo una | corregir | mejor | ordenar | unir) → common question.
 * `juego` is the id of the game in the catalog; `pictures` maps the exercise id to [imagen, revela] (drawings of the slides).
 */
export function fromNote(item, juego, pictures = {}) {
  const [imagen, revela] = pictures[item.id] ?? []
  const base = { id: item.id, juego, tipo: item.tipo, nivel: item.nivel, etiqueta: item.etiqueta, instruccion: INSTRUCTIONS[item.tipo], imagen, revela }
  if (item.tipo === 'una' || item.tipo === 'corregir') {
    return { ...base, enunciado: item.enunciado, opciones: item.opciones, respuesta: item.respuesta, explicacion: item.explicacion }
  }
  if (item.tipo === 'mejor') {
    const best = item.opciones.find((option) => option.valor === 'mejor')
    return {
      ...base,
      enunciado: item.enunciado,
      opciones: item.opciones.map((option) => option.t),
      respuesta: best.t,
      detalle: Object.fromEntries(item.opciones.map((option) => [option.t, { valor: option.valor, por_que: option.por_que }])),
    }
  }
  if (item.tipo === 'ordenar') {
    return {
      ...base,
      enunciado: INSTRUCTIONS.ordenar.en,
      enunciado_es: INSTRUCTIONS.ordenar.es,
      opciones: item.palabras.flatMap((chunk) => chunk.split(' ')),
      respuesta: item.respuesta,
      explicacion: item.explicacion,
    }
  }
  // unir: several pairs in one exercise; the answer is every pair right.
  return { ...base, enunciado: INSTRUCTIONS.unir.en, enunciado_es: INSTRUCTIONS.unir.es, pares: item.pares, respuesta: pairsAnswer(item.pares), explicacion: item.explicacion }
}
