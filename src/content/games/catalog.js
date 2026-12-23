/**
 * Catálogo de juegos de práctica. Es lo único que une el contenido con la pantalla:
 *
 *   - `banco`    preguntas en el formato común (ver core/games/question.js)
 *   - `mecanica` cómo se juega: eleccion | fichas | posicion | unir | mejor | corregir | pares | mixta (cada pregunta con su mecánica según `tipo`)
 *   - `sinRepetir`: una pregunta fallada no vuelve en la sesión
 *   - `resumenAparte`: al terminar no se muestra el resumen en pantalla; se ve en /juegos/historial (ventana aparte)
 *   - `bloque`   bloque de la hoja CEFR / del sílabo al que pertenece (agrupa los juegos)
 *   - `niveles`   true si el banco trae `nivel` 1 y 2: la pantalla deja elegir (1 con más apoyo, 2 con menos)
 *   - `icono`    nombre de un icono Aplika (src/ui/aplika-icons.js) para la galería
 *   - `etiquetas` nombre legible de cada etiqueta, para el resumen
 *
 * Para un juego nuevo con una mecánica que ya existe: un banco en banks/ y una entrada aquí.
 * Para una clase nueva del sílabo: lo mismo, con otro `bloque`; nada de esto depende de la clase.
 */

import { ARMA_EL_CONSEJO, CORRIGE_EL_ERROR, MEJOR_RESPUESTA, MODALS_ETIQUETAS, MODALS_ETIQUETAS_BI, MUSTNT_O_DONT_HAVE_TO, QUE_MODAL_ENCAJA, QUE_PALABRA_ES } from './banks/modals.js'
import { BIG_DECISIONS_ETIQUETAS, BIG_DECISIONS_ETIQUETAS_BI, JOIN_THE_IDEAS, SO_OR_SUCH } from './banks/bigDecisions.js'
import { CUSTOMER_OR_ASSISTANT, REQUESTS_ETIQUETAS, REQUESTS_ETIQUETAS_BI, SAY_IT_POLITELY } from './banks/requestsOffers.js'
import { ASK_ABOUT_PLANS, FUTURE_PLANS_ETIQUETAS, FUTURE_PLANS_ETIQUETAS_BI, GOING_TO_OR_ING } from './banks/futurePlans.js'
import { HELLO_ETIQUETAS, HELLO_ETIQUETAS_BI, MEET_AND_GREET, WHO_WHAT_WHERE } from './banks/hello.js'
import { COMIDA, COMIDA_ETIQUETAS } from './banks/food.js'
import { FRECUENCIA, FREQUENCY_ETIQUETAS } from './banks/frequency.js'
import { CONJUGADOR, CONJUGADOR_ETIQUETAS } from './banks/presentSimple.js'
import { ARMA_FRASE, AUXILIAR, QUESTIONS_NEGATIVES_ETIQUETAS } from './banks/questionsNegatives.js'
import { RESTAURANTE, RESTAURANT_ETIQUETAS } from './banks/restaurant.js'
import { ENVASES, ORDENA_PETICION, PRECIOS, SHOPS_ETIQUETAS, SOME_ANY, TENDERO } from './banks/shops.js'

/** Orden en que se muestran los bloques (sigue el sílabo). */
export const BLOQUES = [
  'Greetings and introductions',
  'Present simple',
  'Questions and negatives',
  'Adverbs of frequency',
  'Things I like · Food and drinks',
  'Speaking',
  'At the shops',
  'Modals, friendship and school',
  'Big decisions',
  'Future plans',
]

const CLASS_GAMES = [
  {
    id: 'conjugador',
    icono: 'woman',
    titulo: 'Conjugador he, she, it',
    entrena: 'La s del present simple y su ortografía',
    bloque: 'Present simple',
    minutos: 5,
    mecanica: 'eleccion',
    banco: CONJUGADOR,
    etiquetas: CONJUGADOR_ETIQUETAS,
    ronda: 6,
    momento: 'Minutos 40-45 · diapositiva 8 Practice 1 (reemplaza la práctica). También sirve de tarea.',
    como: 'Elige la forma correcta del verbo. Los errores vuelven al final de la ronda.',
  },
  {
    id: 'arma-frase',
    icono: 'bubble',
    titulo: 'Arma la frase',
    entrena: 'Orden de preguntas y negativas',
    bloque: 'Questions and negatives',
    minutos: 6,
    mecanica: 'fichas',
    banco: ARMA_FRASE,
    etiquetas: QUESTIONS_NEGATIVES_ETIQUETAS,
    ronda: 4,
    momento: 'Tarea al cerrar la clase (minuto 87). Si vas rápido, minuto 57, antes de «Do, does, don’t o doesn’t».',
    como: 'Ordena las fichas para formar la frase. Cada frase trae una ficha de más que no va.',
  },
  {
    id: 'auxiliar',
    icono: 'qmark',
    titulo: 'Do, does, don’t o doesn’t',
    entrena: 'Elegir el auxiliar correcto',
    bloque: 'Questions and negatives',
    minutos: 4,
    mecanica: 'eleccion',
    banco: AUXILIAR,
    etiquetas: QUESTIONS_NEGATIVES_ETIQUETAS,
    ronda: 8,
    racha: true,
    momento: 'Minutos 57-62 · diapositiva 12 Practice 2, justo después de Questions y Negatives.',
    como: 'Elige el auxiliar que falta. Sin cronómetro: cuenta la racha de aciertos.',
  },
  {
    id: 'frecuencia',
    icono: 'clock',
    titulo: 'Frecuencia en la semana',
    entrena: 'Escala y posición de always a never',
    bloque: 'Adverbs of frequency',
    minutos: 5,
    mecanica: 'posicion',
    banco: FRECUENCIA,
    etiquetas: FREQUENCY_ETIQUETAS,
    ronda: 8,
    modos: [
      { id: 'escala', label: 'Ordena la escala' },
      { id: 'frases', label: 'Pon el adverbio' },
    ],
    momento: 'Minutos 64-68 · al final de la diapositiva 13 Frequency.',
    como: 'Primero ordena los adverbios de 100 % a 0 %. Luego toca el hueco donde va el adverbio (antes del verbo, después de be).',
  },
  {
    id: 'comida',
    icono: 'salad',
    titulo: '¿Qué comida es?',
    entrena: 'Vocabulario de comida con pistas en inglés',
    bloque: 'Things I like · Food and drinks',
    minutos: 5,
    mecanica: 'unir',
    banco: COMIDA,
    etiquetas: COMIDA_ETIQUETAS,
    ronda: 8,
    modos: [
      { id: 'unir', label: 'Une palabra y pista' },
      { id: 'propia', label: 'Pista propia' },
    ],
    momento: 'Modo unir: minutos 23-27 (cierre de Vocabulary). Modo pista propia: minutos 84-87 (cierre de Game).',
    como: 'Lee la pista y elige la comida. En «pista propia» el estudiante escribe su pista y tú adivinas.',
  },
  {
    id: 'restaurante',
    icono: 'waiter',
    titulo: 'Pide tu comida',
    entrena: 'Frases de restaurante con respuesta a elegir',
    bloque: 'Speaking',
    minutos: 6,
    mecanica: 'eleccion',
    banco: RESTAURANTE,
    etiquetas: RESTAURANT_ETIQUETAS,
    ronda: 3,
    ordenado: true,
    momento: 'Minutos 71-75 · inicio de la diapositiva 15 Speaking, para ensayar antes del rol de restaurante.',
    como: 'Tres escenas con un mesero: elige la respuesta natural. Al final repite el diálogo hablando con el tutor.',
  },
]

const SHOPS = { bloque: 'At the shops', etiquetas: SHOPS_ETIQUETAS, niveles: true, minutos: 5 }

const SHOP_GAMES = [
  {
    ...SHOPS,
    id: 'envases',
    icono: 'jar',
    titulo: '¿Qué es? Envases',
    entrena: 'Envases y cantidades: bottle, carton, can, packet, loaf, jar',
    mecanica: 'eleccion',
    banco: ENVASES,
    ronda: 6,
    momento: 'Después de presentar el vocabulario de la tienda, o para repasarlo al inicio.',
    como: 'Nivel 1: mira la imagen y elige el envase. Nivel 2: elige el envase que completa la frase.',
  },
  {
    ...SHOPS,
    id: 'precios',
    icono: 'pound',
    titulo: 'Cuánto cuesta',
    entrena: 'Leer el precio y elegir cómo se dice',
    mecanica: 'eleccion',
    banco: PRECIOS,
    ronda: 8,
    momento: 'Cuando practiques números y precios (pounds y pence).',
    como: 'Lee el precio y elige la forma escrita. Nivel 2 trae precios más largos.',
  },
  {
    ...SHOPS,
    id: 'some-any',
    icono: 'basket',
    titulo: 'Some, any, much o many',
    entrena: 'Completar la frase con la palabra de cantidad',
    mecanica: 'eleccion',
    banco: SOME_ANY,
    ronda: 8,
    racha: true,
    momento: 'Después de explicar contables y no contables.',
    como: 'Nivel 1: some o any. Nivel 2: some, any, much o many.',
  },
  {
    ...SHOPS,
    id: 'ordena-peticion',
    icono: 'pencil',
    titulo: 'Ordena la petición',
    entrena: 'Orden de preguntas y peticiones en la tienda',
    mecanica: 'fichas',
    banco: ORDENA_PETICION,
    ronda: 4,
    momento: 'Para practicar frases completas, o como tarea.',
    como: 'Ordena las fichas para formar la pregunta o la petición. Cada frase trae una ficha de más.',
  },
  {
    ...SHOPS,
    id: 'tendero',
    icono: 'keeper',
    titulo: 'Pide en la tienda',
    entrena: 'Elegir la respuesta del tendero',
    mecanica: 'eleccion',
    banco: TENDERO,
    ronda: 8,
    momento: 'Antes del rol de la tienda, para ensayar las frases.',
    como: 'Lee lo que dice el cliente y elige la respuesta del tendero. Nivel 1 muestra frases de apoyo; nivel 2 no.',
  },
]

// Class with bilingual games (English with its Spanish translation under it): see the class note, "Reglas de los juegos".
const MODALS = { bloque: 'Modals, friendship and school', bilingue: true, etiquetas: MODALS_ETIQUETAS, etiquetasBi: MODALS_ETIQUETAS_BI }

const MODAL_GAMES = [
  {
    ...MODALS,
    id: 'que-palabra-es',
    icono: 'bubble',
    titulo: 'Which word is it?',
    entrena: 'Vocabulario de amistad y colegio',
    minutos: 5,
    mecanica: 'unir',
    banco: QUE_PALABRA_ES,
    ronda: 99,
    terminar: true,
    instruccion: { en: 'Match each word with its meaning.', es: 'Une cada palabra con su significado.' },
    momento: 'Minutos 21-26 · la diapositiva 5 solo avisa; el juego se juega aquí.',
    como: 'Lee la palabra y elige su significado. Después de cada respuesta se muestra una frase de ejemplo.',
  },
  {
    ...MODALS,
    id: 'que-modal-encaja',
    icono: 'qmark',
    titulo: 'Which modal fits?',
    entrena: 'Elegir el modal que encaja en la frase',
    minutos: 5,
    mecanica: 'eleccion',
    banco: QUE_MODAL_ENCAJA,
    ronda: 99,
    terminar: true,
    racha: true,
    instruccion: { en: 'Choose one.', es: 'Elige una.' },
    momento: 'Minutos 40-45 · la diapositiva 11 solo avisa; el juego se juega aquí.',
    como: 'Elige el modal que completa la frase. Una sola respuesta es posible. Termina cuando pulsas «Terminar».',
  },
  {
    ...MODALS,
    id: 'mejor-respuesta',
    icono: 'woman',
    titulo: 'Best answer',
    entrena: 'Elegir la mejor opción según la situación',
    minutos: 5,
    mecanica: 'mejor',
    banco: MEJOR_RESPUESTA,
    ronda: 99,
    terminar: true,
    instruccion: { en: 'Choose the best answer.', es: 'Elige la mejor respuesta.' },
    momento: 'Minutos 61-66 · la diapositiva 16 solo avisa; el juego se juega aquí.',
    como: 'Elige la mejor respuesta. Después se muestra el porqué de cada opción y la estudiante lo explica en voz alta.',
  },
  {
    ...MODALS,
    id: 'mustnt-o-dont-have-to',
    icono: 'clock',
    titulo: 'Mustn’t or don’t have to',
    entrena: 'Prohibición frente a ausencia de obligación',
    minutos: 4,
    mecanica: 'eleccion',
    banco: MUSTNT_O_DONT_HAVE_TO,
    ronda: 99,
    terminar: true,
    racha: true,
    instruccion: { en: 'Choose one.', es: 'Elige una.' },
    momento: 'Minutos 66-70 · la diapositiva 17 solo avisa; el juego se juega aquí.',
    como: 'Elige mustn’t, don’t have to o doesn’t have to.',
  },
  {
    ...MODALS,
    id: 'corrige-el-error',
    icono: 'pencil',
    titulo: 'Fix the mistake',
    entrena: 'Encontrar el error, corregirlo y decir el motivo',
    minutos: 5,
    mecanica: 'corregir',
    banco: CORRIGE_EL_ERROR,
    ronda: 99,
    terminar: true,
    tablero: true,
    momento: 'Minutos 80-85 · la diapositiva 21 solo avisa; el juego se juega aquí.',
    como: 'Toca la palabra que está mal, elige la frase corregida y elige el motivo. Los otros dos botones de cada paso salen de otras frases del banco.',
  },
  {
    ...MODALS,
    id: 'arma-el-consejo',
    icono: 'bubble',
    titulo: 'Build the advice',
    entrena: 'Orden de palabras con modales (plan B)',
    minutos: 5,
    mecanica: 'fichas',
    banco: ARMA_EL_CONSEJO,
    ronda: 4,
    momento: 'Banco extra: no va en la clase.',
    como: 'Ordena las fichas para formar la frase. Cada frase trae una ficha de más que no va.',
  },
]

// Class Yireth y Juana (Big decisions): bilingual, mixed exercise types, shuffled, no repeats, ends with «Terminar».
// The session is saved with the names of who answered; the summary is not shown to the students: it opens apart.
const BIG_DECISIONS = {
  bloque: 'Big decisions',
  bilingue: true,
  mecanica: 'mixta',
  etiquetas: BIG_DECISIONS_ETIQUETAS,
  etiquetasBi: BIG_DECISIONS_ETIQUETAS_BI,
  minutos: 8,
  ronda: 99,
  terminar: true,
  sinRepetir: true,
  resumenAparte: true,
}

const BIG_DECISIONS_GAMES = [
  {
    ...BIG_DECISIONS,
    id: 'join-the-ideas',
    icono: 'bubble',
    titulo: 'Join the ideas',
    entrena: 'Unir ideas con and, because, so y but',
    banco: JOIN_THE_IDEAS,
    momento: 'Minutos 25-33 · la diapositiva «Game 1» solo avisa; el juego se juega aquí.',
    como: 'Elige el conector, corrige la frase, une las ideas o elige la mejor opción. Cada respuesta muestra el porqué. Alterna quién responde y pide el porqué. Termina cuando pulsas «Terminar».',
  },
  {
    ...BIG_DECISIONS,
    id: 'so-or-such',
    icono: 'qmark',
    titulo: 'So or such?',
    entrena: 'So con adjetivo; such a con adjetivo y sustantivo',
    banco: SO_OR_SUCH,
    momento: 'Minutos 58-66 · la diapositiva «Game 2» solo avisa; el juego se juega aquí.',
    como: 'Hay sustantivo: such a. Solo adjetivo: so. Cada respuesta muestra el porqué. Alterna quién responde. Termina cuando pulsas «Terminar».',
  },
]

// Class Bella y Marcela (At the shops + Requests and offers, 09/12/2026): same rules as Big decisions.
// They go in the «At the shops» tab, first and in the order of the note (game 1, game 2).
const REQUESTS = { ...BIG_DECISIONS, bloque: 'At the shops', etiquetas: REQUESTS_ETIQUETAS, etiquetasBi: REQUESTS_ETIQUETAS_BI }

const REQUESTS_GAMES = [
  {
    ...REQUESTS,
    id: 'say-it-politely',
    icono: 'shopper',
    titulo: 'Say it politely',
    entrena: 'Pedir con cortesía, responder ofertas y preguntar precios',
    banco: SAY_IT_POLITELY,
    momento: 'Minutos 28-36 · la diapositiva «game1» solo avisa; el juego se juega aquí.',
    como: 'Ellas dicen la respuesta y tú la marcas. Alterna quién responde (nivel 1 y 2) y pregunta «Why?» antes de leer la traducción. Termina cuando pulsas «Terminar».',
  },
  {
    ...REQUESTS,
    id: 'customer-or-assistant',
    icono: 'keeper',
    titulo: 'Customer or assistant?',
    entrena: 'Quién dice cada frase en la tienda y cómo se responde',
    banco: CUSTOMER_OR_ASSISTANT,
    momento: 'Minutos 58-66 · la diapositiva «game2» solo avisa; el juego se juega aquí.',
    como: 'Ellas dicen la respuesta y tú la marcas. Alterna quién responde y pregunta «Do you agree?». Termina cuando pulsas «Terminar».',
  },
]

// Class Anderlyn y Nikol (Future plans, 09/12/2026 19:30): same rules as Big decisions, in the order of the note.
const FUTURE_PLANS = { ...BIG_DECISIONS, bloque: 'Future plans', etiquetas: FUTURE_PLANS_ETIQUETAS, etiquetasBi: FUTURE_PLANS_ETIQUETAS_BI }

const FUTURE_PLANS_GAMES = [
  {
    ...FUTURE_PLANS,
    id: 'going-to-or-ing',
    icono: 'calendar',
    titulo: 'Going to or -ing?',
    entrena: 'Planes con going to y lo acordado con am / is / are + -ing',
    banco: GOING_TO_OR_ING,
    momento: 'Minutos 29-37 · la diapositiva «game1» solo avisa; el juego se juega aquí.',
    como: 'Ellas dicen la respuesta y tú la marcas. Nivel 1 para Anderlyn y nivel 2 para Nikol (con frase completa); alternen y pregunta «Do you agree?» y «Why?» antes de leer la traducción. Termina cuando pulsas «Terminar».',
  },
  {
    ...FUTURE_PLANS,
    id: 'ask-about-plans',
    icono: 'plane',
    titulo: 'Ask about plans',
    entrena: 'Preguntar por planes: where, when, who, what y on, in, next',
    banco: ASK_ABOUT_PLANS,
    momento: 'Minutos 58-66 · la diapositiva «game2» solo avisa; el juego se juega aquí.',
    como: 'Ellas dicen la respuesta y tú la marcas. Alterna quién responde; con Nikol pide frases completas. Termina cuando pulsas «Terminar».',
  },
]

// Class Marlin Jiménez (Hello, first class, 09/12/2026 21:00): same rules as Big decisions, in the order of the note.
const HELLO = { ...BIG_DECISIONS, bloque: 'Greetings and introductions', etiquetas: HELLO_ETIQUETAS, etiquetasBi: HELLO_ETIQUETAS_BI }

const HELLO_GAMES = [
  {
    ...HELLO,
    id: 'meet-and-greet',
    icono: 'bubble',
    titulo: 'Meet and greet',
    entrena: 'Saludar, presentarse y el verbo to be',
    banco: MEET_AND_GREET,
    momento: 'Minutos 31-39 · la diapositiva «game1» solo avisa; el juego se juega aquí.',
    como: 'Ella dice la respuesta y tú la marcas. Empieza por nivel 1; si responde con frases completas, sube a nivel 2. Pregunta «Why?» y explica en español si hace falta. Termina cuando pulsas «Terminar».',
  },
  {
    ...HELLO,
    id: 'who-what-where',
    icono: 'flag-co',
    titulo: 'Who, what, where?',
    entrena: 'Preguntas personales, países, nacionalidades, números y alfabeto',
    banco: WHO_WHAT_WHERE,
    momento: 'Minutos 63-71 · la diapositiva «game2» solo avisa; el juego se juega aquí.',
    como: 'Ella dice la respuesta y tú la marcas. Empieza con un acierto suyo y ve despacio. Termina cuando pulsas «Terminar».',
  },
]

export const PRACTICE_GAMES = [...HELLO_GAMES, ...CLASS_GAMES, ...REQUESTS_GAMES, ...SHOP_GAMES, ...MODAL_GAMES, ...BIG_DECISIONS_GAMES, ...FUTURE_PLANS_GAMES]

export function practiceGame(id) {
  return PRACTICE_GAMES.find((game) => game.id === id)
}
