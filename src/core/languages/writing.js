// Corrige lo que se escribe. No usa IA: compara con las respuestas válidas del ejercicio.

/** Letras que no suelen estar a la mano en el teclado, por idioma. */
export const ACCENTS = { fr: ['é', 'è', 'ê', 'à', 'â', 'ç', 'ù', 'û', 'î', 'ï', 'ô', 'œ'] }

/** Mayúsculas, signos, espacios, apóstrofo curvo y «œ» no cuentan. */
const plain = (text) =>
  String(text).normalize('NFC').toLowerCase().replace(/œ/g, 'oe').replace(/[’‘`´]/g, "'").replace(/[^\p{L}\p{N}' ]/gu, ' ').replace(/\s+/g, ' ').trim()

const bare = (text) => plain(text).normalize('NFD').replace(/\p{M}/gu, '')

/** 'ok' si coincide con alguna respuesta, 'acentos' si solo fallan las tildes y 'no' en otro caso. */
export function checkWriting(typed, answers) {
  if (answers.some((answer) => plain(answer) === plain(typed))) return 'ok'
  return answers.some((answer) => bare(answer) === bare(typed)) ? 'acentos' : 'no'
}

export const countWords = (text) => String(text).split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length
