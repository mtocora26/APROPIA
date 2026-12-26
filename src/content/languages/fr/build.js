// Arma las actividades de un tema de francés. La explicación va solo en español: es un plan desde cero.

/** En francés los signos dobles llevan un espacio antes; así no quedan solos al comienzo de una línea. */
const typography = (value) => {
  if (typeof value === 'string') return value.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
  if (Array.isArray(value)) return value.map(typography)
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, typography(item)]))
  return value
}

/** `[frase, traducción, respuesta, [distractores], por qué]` */
const questions = (n, rows) => rows.map(([prompt, es, answer, others, why], i) => ({ id: `fr-${n}-q${i + 1}`, prompt, es, answer, options: [answer, ...others], why }))

/** `[ronda, frase, traducción, respuesta, opciones o null, por qué, etiqueta, instrucción o pieza que sobra, cartel]` */
const exercise = (id, mecanica, pregunta) => ([ronda, frase, frase_es, respuesta, opciones, porque, etiqueta, extra, cartel], i) => {
  const ask = mecanica === 'ordena' && opciones ? undefined : extra ?? pregunta
  return {
    id: `${id}-${i + 1}`,
    ronda,
    frase,
    frase_es,
    ...(opciones && { opciones }),
    ...(mecanica === 'ordena' && opciones && extra && { sobra: extra }),
    respuesta,
    porque: { es: porque },
    etiqueta,
    ...(ask && { instruccion: { es: ask } }),
    ...(cartel && { cartel }),
  }
}

/** El Arcade guarda en `texto.en` el texto que se estudia, sea cual sea el idioma. */
const signs = (list) => list.map(({ texto: [fr, es], ...sign }) => ({ ...sign, texto: { en: fr, es } }))

/** `{ title, titulo, mecanica, mision, pregunta?, carteles?, rows }` */
const playActivity = (n, letter, { title, titulo, mecanica, mision, pregunta, carteles, rows }) => {
  const id = `fr-${n}-${letter}`
  return { id: `fr-${n}-juego-${letter}`, kind: 'juego', title, game: { id, idioma: 'fr', titulo, mecanica, mision: { es: mision }, ...(carteles && { carteles: signs(carteles) }), banco: rows.map(exercise(id, mecanica, pregunta)) } }
}

/** Las apps gratis que se usan además de Apropia. Se abren en su página; el avance queda allá. */
const APPS = [
  { name: 'Duolingo', url: 'https://www.duolingo.com/learn' },
  { name: 'Busuu', url: 'https://www.busuu.com/free-french-course' },
  { name: 'TV5MONDE', url: 'https://apprendre.tv5monde.com/' },
]

/** `dictation`: `[frase, traducción]`. `sentences`: `[en español, respuesta, ...otras válidas]`. */
const dictationActivity = (n, rows) => ({ id: `fr-${n}-dictado`, kind: 'escribir', mode: 'dictado', title: 'Dictado', items: rows.map(([text, es], i) => ({ id: `fr-${n}-dictado-${i + 1}`, answers: [text], es })) })

const sentenceActivity = (n, rows) => ({ id: `fr-${n}-frases`, kind: 'escribir', mode: 'frases', title: 'Escríbelo en francés', items: rows.map(([es, ...answers], i) => ({ id: `fr-${n}-frases-${i + 1}`, es, answers })) })

export const textActivity = (n, task) => ({ id: `fr-${n}-texto`, kind: 'escribir', mode: 'texto', title: 'Escribe tu texto', ...task })

export const topicActivities = (n, { card, listen, first, video, dictation, practice, second, sentences, lines, talk, text, elsewhere, mission }) =>
  typography([
    { id: `fr-${n}-ficha`, kind: 'ficha', ask: 'Explica la regla con tus palabras, en español.', ...card },
    /** `[sonido a, sonido b, por qué]` */
    { id: `fr-${n}-oido`, kind: 'oido', title: listen.title, items: listen.pairs.map(([a, b, why], i) => ({ id: `fr-${n}-oido-${i + 1}`, options: [a, b], why })) },
    playActivity(n, 'a', first),
    { id: `fr-${n}-recurso`, kind: 'recurso', ...video },
    dictationActivity(n, dictation),
    { id: `fr-${n}-practica`, kind: 'practica', title: practice.title, items: questions(n, practice.rows) },
    ...(second ? [playActivity(n, 'b', second)] : []),
    sentenceActivity(n, sentences),
    { id: `fr-${n}-hablar`, kind: 'hablar', title: lines.title, lines: lines.rows.map(([text, es, tip]) => ({ text, es, tip })) },
    { id: `fr-${n}-ia`, kind: 'ia', title: talk },
    textActivity(n, text),
    { id: `fr-${n}-externo`, kind: 'externo', title: 'Practica en otra app', intro: elsewhere, links: APPS },
    { id: `fr-${n}-mision`, kind: 'mision', ...mission },
  ])
