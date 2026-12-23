/**
 * What each class game practises. The catalog is organized by topic, not by class or by student:
 * one topic per game, in the order of Aplika's study plan.
 *
 *   Topic      { id, en, es, nivel, semana?, hoja? }
 *     semana   week of that level in the study plan (PLAN DE ESTUDIOS)
 *     hoja     block of the CEFR sheet, for topics the plan does not have
 *   GameTopic  { tema, foco }  `foco` is the exact point the game trains, shown as the title of its card
 *
 * A topic may have no games yet, only material (see resources.js).
 * A new game (arcade or practice) needs its entry in GAME_TOPICS; the test asks for it.
 */

export const LEVELS = ['A1', 'A2', 'B1', 'B2']

export const TOPICS = [
  { id: 'greetings', en: 'Greetings and introductions', es: 'Saludos y presentaciones', nivel: 'A1', semana: 1 },
  { id: 'personal-questions', en: 'Personal questions', es: 'Preguntas personales', nivel: 'A1', semana: 2 },
  { id: 'family', en: 'Family, people and possessives', es: 'Familia, personas y posesivos', nivel: 'A1', semana: 3 },
  { id: 'he-she-it', en: 'Present simple: he, she, it', es: 'Presente simple: he, she, it', nivel: 'A1', semana: 4 },
  { id: 'do-does', en: 'Present simple: questions and negatives', es: 'Presente simple: preguntas y negaciones', nivel: 'A1', semana: 4 },
  { id: 'frequency', en: 'Adverbs of frequency', es: 'Adverbios de frecuencia', nivel: 'A1', semana: 4 },
  { id: 'time-routine', en: 'The time and daily routine', es: 'La hora y la rutina diaria', nivel: 'A1', semana: 5 },
  { id: 'time-expressions', en: 'Time expressions and holidays', es: 'Expresiones de tiempo y fiestas', nivel: 'A1', semana: 5 },
  { id: 'places', en: 'Places and directions: there is, there are', es: 'Lugares y direcciones: there is, there are', nivel: 'A1', semana: 6 },
  { id: 'food', en: 'Food and drinks', es: 'Comida y bebidas', nivel: 'A1', semana: 8 },
  { id: 'quantities', en: 'Quantities: some, any, much, many', es: 'Cantidades: some, any, much, many', nivel: 'A1', semana: 8 },
  { id: 'prices', en: 'Prices', es: 'Precios', nivel: 'A1', semana: 9 },
  { id: 'shopping', en: 'Shopping: requests and offers', es: 'Compras: pedir y ofrecer', nivel: 'A2', semana: 2 },
  { id: 'health', en: 'Health and the body', es: 'La salud y el cuerpo', nivel: 'A2', semana: 3 },
  { id: 'modals', en: 'Modals: should, must, have to', es: 'Modales: should, must, have to', nivel: 'A2', semana: 3 },
  { id: 'past-simple', en: 'Past simple', es: 'Pasado simple', nivel: 'A2', semana: 4 },
  { id: 'transport', en: 'Transport', es: 'Transporte', nivel: 'A2', semana: 6 },
  { id: 'past-small-talk', en: 'Past simple: questions and small talk', es: 'Pasado simple: preguntas y conversación', nivel: 'A2', semana: 8 },
  { id: 'future-plans', en: 'Future plans: going to and -ing', es: 'Planes: going to y -ing', nivel: 'A2', semana: 10 },
  { id: 'present-perfect', en: 'Present perfect or past simple', es: 'Presente perfecto o pasado simple', nivel: 'A2', hoja: 'Elementary 2' },
  { id: 'family-history', en: 'Family history', es: 'Historia familiar', nivel: 'A2', hoja: 'Elementary 2' },
  { id: 'joining-words', en: 'Joining words: so, because, but', es: 'Conectores: so, because, but', nivel: 'A2', hoja: 'Elementary 3' },
  { id: 'so-such', en: 'So and such', es: 'So y such', nivel: 'A2', hoja: 'Elementary 3' },
  { id: 'opinions', en: 'Giving soft opinions', es: 'Opinar con suavidad', nivel: 'B1', semana: 10 },
  { id: 'friendship-school', en: 'Friendship and school', es: 'Amistad y colegio', nivel: 'B1', hoja: 'Intermediate 2' },
  { id: 'used-to', en: 'Used to, would, be used to, get used to', es: 'Used to, would, be used to, get used to', nivel: 'B2', hoja: 'Upper Intermediate Higher' },
  { id: 'echo-questions', en: 'Echo questions', es: 'Preguntas eco', nivel: 'B2', hoja: 'Upper Intermediate Higher' },
]

export const GAME_TOPICS = {
  'meet-and-greet': { tema: 'greetings', foco: 'Saludar, presentarse y el verbo to be' },
  'who-what-where': { tema: 'personal-questions', foco: 'Who, what, where, países y nacionalidades' },

  conjugador: { tema: 'he-she-it', foco: 'La -s y su ortografía' },
  'puertas-work-and-family': { tema: 'he-she-it', foco: 'Hablar del trabajo y la familia de otros' },
  'mostrador-parents-day': { tema: 'he-she-it', foco: 'Describir a alguien y responder corto' },
  auxiliar: { tema: 'do-does', foco: 'Elegir do, does, don’t o doesn’t' },
  'arma-frase': { tema: 'do-does', foco: 'Orden de preguntas y negaciones' },
  frecuencia: { tema: 'frequency', foco: 'Dónde va always, often, never' },

  lab: { tema: 'time-routine', foco: 'Leer y decir la hora' },
  challenge: { tema: 'time-routine', foco: 'Decir la hora por equipos' },
  memory: { tema: 'time-routine', foco: 'Unir el reloj con la hora escrita' },
  spinner: { tema: 'time-routine', foco: 'Decir la rutina con su hora' },
  builder: { tema: 'time-routine', foco: 'Ordenar frases de rutina' },
  mime: { tema: 'time-routine', foco: 'Preguntar por la rutina: Do you…?' },
  ask: { tema: 'time-routine', foco: 'Preguntar y responder en parejas' },
  order: { tema: 'time-routine', foco: 'Contar el día de otra persona' },
  'puertas-holiday-time': { tema: 'time-expressions', foco: 'In, on, at con fiestas y fechas' },
  'puertas-when-did-it-happen': { tema: 'time-expressions', foco: 'Ago, last y con qué frecuencia' },
  'puertas-weekends-and-holidays': { tema: 'time-expressions', foco: 'Preguntar por fines de semana y fiestas' },

  comida: { tema: 'food', foco: 'Vocabulario de comida' },
  restaurante: { tema: 'food', foco: 'Pedir en un restaurante' },
  'some-any': { tema: 'quantities', foco: 'Completar con la palabra de cantidad' },
  envases: { tema: 'quantities', foco: 'Bottle, carton, can, packet, loaf, jar' },
  precios: { tema: 'prices', foco: 'Leer y decir precios' },

  'say-it-politely': { tema: 'shopping', foco: 'Pedir con cortesía y responder ofertas' },
  'mostrador-say-it-politely': { tema: 'shopping', foco: 'Pedir con cortesía y decirlo' },
  'customer-or-assistant': { tema: 'shopping', foco: 'Quién lo dice y cómo se responde' },
  'puertas-customer-or-assistant': { tema: 'shopping', foco: '¿Lo dice el cliente o el vendedor?' },
  tendero: { tema: 'shopping', foco: 'Responder como vendedor' },
  'mostrador-tienda': { tema: 'shopping', foco: 'Responder como vendedor y decirlo' },
  'ordena-peticion': { tema: 'shopping', foco: 'Ordenar preguntas y peticiones' },

  'puertas-what-hurts': { tema: 'health', foco: 'Partes del cuerpo, síntomas y hurt' },
  'que-modal-encaja': { tema: 'modals', foco: 'Elegir el modal que encaja' },
  'mejor-respuesta': { tema: 'modals', foco: 'La mejor opción según la situación' },
  'mustnt-o-dont-have-to': { tema: 'modals', foco: 'Mustn’t o don’t have to' },
  'corrige-el-error': { tema: 'modals', foco: 'Corregir errores con modales' },
  'arma-el-consejo': { tema: 'modals', foco: 'Ordenar un consejo' },

  'puertas-past-verbs': { tema: 'past-simple', foco: 'Verbos regulares e irregulares' },
  'puertas-past-verb-doors': { tema: 'past-simple', foco: 'Verbos irregulares y sonido de -ed' },
  'puertas-last-december': { tema: 'past-simple', foco: 'Was / were, preguntas y negaciones' },
  'linea-past-or-routine': { tema: 'past-simple', foco: 'Pasado o presente según la palabra de tiempo' },
  'mostrador-bus-station': { tema: 'transport', foco: 'By bus, on foot, miss, take, it takes' },
  'mostrador-how-was-your-weekend': { tema: 'past-small-talk', foco: 'Preguntar con did y was' },
  'mostrador-monday-at-the-office': { tema: 'past-small-talk', foco: 'Reaccionar a lo que cuentan' },
  'mostrador-holiday-small-talk': { tema: 'past-small-talk', foco: 'Conversar sobre las fiestas' },

  'going-to-or-ing': { tema: 'future-plans', foco: 'Going to o am / is / are + -ing' },
  'puertas-plan-or-fixed-plan': { tema: 'future-plans', foco: '¿Plan o plan ya acordado?' },
  'puertas-my-december-plans': { tema: 'future-plans', foco: 'Afirmar y preguntar con going to' },
  'ask-about-plans': { tema: 'future-plans', foco: 'Preguntar: where, when, who, what' },
  'mostrador-christmas-at-the-bakery': { tema: 'future-plans', foco: 'Contar planes con on, in, at' },

  'linea-then-or-up-to-now': { tema: 'present-perfect', foco: '¿Ya terminó o llega hasta ahora?' },
  'mostrador-doctors-office': { tema: 'present-perfect', foco: 'For, since y síntomas con el médico' },
  'mostrador-family-history-office': { tema: 'present-perfect', foco: 'Ever, was born y preguntas de familia' },
  'arbol-family-tree': { tema: 'family-history', foco: 'Palabras de familia y pistas de lectura' },
  'join-the-ideas': { tema: 'joining-words', foco: 'Unir ideas con and, because, so y but' },
  'puertas-join-the-ideas': { tema: 'joining-words', foco: 'Elegir so, because o but' },
  'so-or-such': { tema: 'so-such', foco: 'So + adjetivo; such a + sustantivo' },
  'puertas-so-or-such': { tema: 'so-such', foco: 'Elegir so o such' },

  'ruleta-start-soft': { tema: 'opinions', foco: 'I’d say…, I tend to think… y una razón' },
  'que-palabra-es': { tema: 'friendship-school', foco: 'Vocabulario de amistad y colegio' },
  'linea-then-and-now': { tema: 'used-to', foco: 'Elegir la forma: antes o ahora' },
  'cartel-christmas-around-the-world': { tema: 'used-to', foco: 'Leer en voz alta y responder' },
  'clasifica-then-or-now': { tema: 'used-to', foco: 'Clasificar: antes o ahora' },
  'ordena-then-and-now': { tema: 'used-to', foco: 'Ordenar la frase y decirla' },
  'chat-you-did-what': { tema: 'echo-questions', foco: 'You did WHAT? Repetir con sorpresa' },
}

/** The topic of a game, or null when the game has no entry yet. */
export function topicOf(gameId) {
  return TOPICS.find((topic) => topic.id === GAME_TOPICS[gameId]?.tema) ?? null
}

/** "A2 · semana 4 del plan" or "A2 · hoja CEFR, Elementary 2". */
export function topicPlace(topic) {
  return topic.semana ? `${topic.nivel} · semana ${topic.semana} del plan` : `${topic.nivel} · hoja CEFR, ${topic.hoja}`
}
