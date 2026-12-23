/**
 * Arcade games: bank (what is asked) + mechanic (how it is played) + skin (how it looks).
 * New classes bring their own bank with `ronda` (see core/arcade/bank.js) and `estricto: true`.
 * The games below reuse the banks of earlier classes through small adapters, without changing them:
 * those banks have no Spanish translation of the sentence and some only a Spanish why.
 */

import { RAW_JOIN_THE_IDEAS, RAW_SO_OR_SUCH } from '../games/banks/bigDecisions.js'
import { RAW_CUSTOMER_OR_ASSISTANT, RAW_SAY_IT_POLITELY } from '../games/banks/requestsOffers.js'
import { TENDERO } from '../games/banks/shops.js'
import { DOCTORS_OFFICE, WHAT_HURTS } from './banks/atTheDoctor.js'
import { HOW_WAS_YOUR_WEEKEND, PAST_VERBS } from './banks/lastWeekend.js'
import { PARENTS_DAY, WORK_AND_FAMILY } from './banks/marlinJobFamily.js'
import { FAMILY_HISTORY_OFFICE, FAMILY_TREE, THEN_OR_UP_TO_NOW } from './banks/juanaMarcelaFamilyStory.js'
import { MONDAY_AT_THE_OFFICE, PAST_VERB_DOORS } from './banks/juliethWeekend.js'
import { HOLIDAY_TIME, PLAN_OR_FIXED_PLAN } from './banks/juliethHolidays.js'
import { HOLIDAY_SMALL_TALK, LAST_DECEMBER } from './banks/omarAngieMariaCelebrate.js'
import { BAKERY_CHRISTMAS, MY_DECEMBER_PLANS } from './banks/mauricioHolidayPlans.js'
import { BUILD_THEN_AND_NOW, CHAT_YOU_DID_WHAT, QUESTION_WHEEL_START_SOFT } from './banks/lifeBeforeSmartphones.js'
import { READ_THE_SIGN, SIGNS_AROUND_THE_WORLD, SORT_THEN_OR_NOW, TIMELINE_THEN_AND_NOW } from './banks/christmasThenAndNow.js'
import { BUS_STATION, PAST_OR_ROUTINE } from './banks/tatianaGettingAround.js'
import { WEEKENDS_AND_HOLIDAYS, WHEN_DID_IT_HAPPEN } from './banks/weekendsHolidays.js'

const FIX_AND_SAY = { en: 'Fix it and say it.', es: 'Corrígela y dila.' }

/**
 * Class note items in the earlier shape (tipo, nivel) → arcade exercises: "una" level 1 recognizes, level 2 builds,
 * "corregir" is said aloud (producir). "unir", "mejor" and "ordenar" do not fit doors or counter and are left out.
 */
export function fromNoteItems(items) {
  return items.flatMap((item) => {
    if (item.tipo === 'una') {
      return [{ id: item.id, ronda: item.nivel === 1 ? 'reconocer' : 'construir', nivel: item.nivel, frase: item.enunciado, opciones: item.opciones, respuesta: item.respuesta, porque: item.explicacion, etiqueta: item.etiqueta }]
    }
    if (item.tipo === 'corregir') {
      return [{ id: item.id, ronda: 'producir', nivel: item.nivel, frase: item.enunciado, respuesta: item.respuesta, porque: item.explicacion, etiqueta: item.etiqueta, instruccion: FIX_AND_SAY }]
    }
    return []
  })
}

/** "Frases útiles: Here you are · Anything else?" → {en: phrases, es: label}. */
function hintFrom(apoyo) {
  if (!apoyo) return undefined
  const [label, phrases] = apoyo.split(/:\s*/)
  return phrases ? { en: phrases, es: label } : undefined
}

/** Shopkeeper questions (At the shops) → arcade exercises: level 1 recognizes, level 2 builds. */
export function fromShop(questions) {
  return questions.map((question) => ({
    id: question.id,
    ronda: question.nivel === 1 ? 'reconocer' : 'construir',
    nivel: question.nivel,
    frase: question.enunciado,
    opciones: question.opciones,
    respuesta: question.respuesta,
    porque: typeof question.explicacion === 'string' ? { es: question.explicacion } : question.explicacion,
    etiqueta: question.etiqueta,
    pista: hintFrom(question.apoyo),
  }))
}

export const ARCADE_GAMES = [
  {
    id: 'puertas-join-the-ideas',
    titulo: 'Doors: Join the ideas',
    bloque: 'Big decisions',
    mecanica: 'puertas',
    icono: 'roadsign',
    mision: { en: 'Open the right door. Join the two ideas.', es: 'Abre la puerta correcta. Une las dos ideas.' },
    banco: fromNoteItems(RAW_JOIN_THE_IDEAS),
    estricto: false,
  },
  {
    id: 'puertas-so-or-such',
    titulo: 'Doors: So or such?',
    bloque: 'Big decisions',
    mecanica: 'puertas',
    icono: 'suitcase',
    mision: { en: 'Open the right door: so or such?', es: 'Abre la puerta correcta: ¿so o such?' },
    banco: fromNoteItems(RAW_SO_OR_SUCH),
    estricto: false,
  },
  {
    id: 'mostrador-say-it-politely',
    titulo: 'Shop counter: Say it politely',
    bloque: 'At the shops',
    mecanica: 'mostrador',
    icono: 'shopper',
    mision: { en: 'You are in a shop. Answer politely and say it.', es: 'Estás en una tienda. Responde con cortesía y dilo.' },
    banco: fromNoteItems(RAW_SAY_IT_POLITELY),
    estricto: false,
  },
  {
    id: 'puertas-customer-or-assistant',
    titulo: 'Doors: Customer or assistant?',
    bloque: 'At the shops',
    mecanica: 'puertas',
    icono: 'keeper',
    mision: { en: 'Who says it? Open the right door.', es: '¿Quién lo dice? Abre la puerta correcta.' },
    banco: fromNoteItems(RAW_CUSTOMER_OR_ASSISTANT),
    estricto: false,
  },
  {
    id: 'mostrador-tienda',
    titulo: 'Shop counter',
    bloque: 'At the shops',
    mecanica: 'mostrador',
    icono: 'keeper',
    mision: { en: 'A customer is at the shop. Answer and say it.', es: 'Hay un cliente en la tienda. Responde y dilo.' },
    banco: fromShop(TENDERO),
    estricto: false,
  },
  {
    id: 'puertas-past-verbs',
    titulo: 'Doors: Past verbs',
    bloque: 'Last weekend',
    mecanica: 'puertas',
    icono: 'calendar',
    mision: { en: 'Open the right door. Choose the past form.', es: 'Abre la puerta correcta. Elige la forma en pasado.' },
    banco: PAST_VERBS,
    estricto: true,
  },
  {
    id: 'mostrador-how-was-your-weekend',
    titulo: 'Café: How was your weekend?',
    bloque: 'Last weekend',
    mecanica: 'mostrador',
    icono: 'coffee',
    mision: { en: 'A friend talks to you at the café. Choose your answer, then say it.', es: 'Un amigo te habla en el café. Elige tu respuesta y luego dila.' },
    banco: HOW_WAS_YOUR_WEEKEND,
    estricto: true,
  },
  {
    id: 'puertas-what-hurts',
    titulo: 'Doors: What hurts?',
    bloque: 'At the doctor',
    mecanica: 'puertas',
    icono: 'headache',
    mision: { en: 'Open the right door. Find what hurts.', es: 'Abre la puerta correcta. Descubre qué duele.' },
    banco: WHAT_HURTS,
    estricto: true,
  },
  {
    id: 'mostrador-doctors-office',
    titulo: 'Counter: The doctor’s office',
    bloque: 'At the doctor',
    mecanica: 'mostrador',
    icono: 'doctor',
    mision: { en: 'The doctor asks. Choose your answer, then say it.', es: 'El médico pregunta. Elige tu respuesta y luego dila.' },
    banco: DOCTORS_OFFICE,
    estricto: true,
  },
  {
    id: 'puertas-when-did-it-happen',
    titulo: 'Doors: When did it happen?',
    bloque: 'Weekends and holidays',
    mecanica: 'puertas',
    icono: 'calendar',
    mision: { en: 'Open the right door. Say when it happens.', es: 'Abre la puerta correcta. Di cuándo pasa.' },
    banco: WHEN_DID_IT_HAPPEN,
    estricto: true,
  },
  {
    id: 'puertas-weekends-and-holidays',
    titulo: 'Doors: Weekends and holidays',
    bloque: 'Weekends and holidays',
    mecanica: 'puertas',
    icono: 'xmastree',
    mision: { en: 'Open the right door. Talk about weekends and holidays.', es: 'Abre la puerta correcta. Habla de fines de semana y fiestas.' },
    banco: WEEKENDS_AND_HOLIDAYS,
    estricto: true,
  },
  {
    id: 'puertas-past-verb-doors',
    titulo: 'Doors: Past verb doors',
    bloque: 'How was your weekend',
    mecanica: 'puertas',
    icono: 'calendar',
    mision: { en: 'Open the right door. Use the past.', es: 'Abre la puerta correcta. Usa el pasado.' },
    banco: PAST_VERB_DOORS,
    estricto: true,
  },
  {
    id: 'mostrador-monday-at-the-office',
    titulo: 'Office: Monday at the office',
    bloque: 'How was your weekend',
    mecanica: 'mostrador',
    icono: 'coffee',
    mision: { en: 'Your coworker talks about the weekend. Choose the best answer, then say it.', es: 'Tu compañero de trabajo habla del fin de semana. Elige la mejor respuesta y luego dila.' },
    banco: MONDAY_AT_THE_OFFICE,
    estricto: true,
  },
  {
    id: 'puertas-plan-or-fixed-plan',
    titulo: 'Doors: Plan or fixed plan?',
    bloque: 'Holiday plans',
    mecanica: 'puertas',
    icono: 'calendar',
    mision: { en: 'Open the right door. Talk about your plans.', es: 'Abre la puerta correcta. Habla de tus planes.' },
    banco: PLAN_OR_FIXED_PLAN,
    estricto: true,
  },
  {
    id: 'puertas-holiday-time',
    titulo: 'Doors: Holiday time',
    bloque: 'Holiday plans',
    mecanica: 'puertas',
    icono: 'xmastree',
    mision: { en: 'Open the right door. Talk about holidays and dates.', es: 'Abre la puerta correcta. Habla de fiestas y fechas.' },
    banco: HOLIDAY_TIME,
    estricto: true,
  },
  {
    id: 'puertas-last-december',
    titulo: 'Doors: Last December',
    bloque: 'How did you celebrate?',
    mecanica: 'puertas',
    icono: 'xmastree',
    mision: { en: 'Open the right door. Tell us about last December.', es: 'Abre la puerta correcta. Cuéntanos del diciembre pasado.' },
    banco: LAST_DECEMBER,
    estricto: true,
  },
  {
    id: 'mostrador-holiday-small-talk',
    titulo: 'Counter: Holiday small talk',
    bloque: 'How did you celebrate?',
    mecanica: 'mostrador',
    icono: 'star',
    mision: { en: 'A neighbour talks about the holidays. Choose the best answer and say it.', es: 'Un vecino habla de las fiestas. Elige la mejor respuesta y dila.' },
    banco: HOLIDAY_SMALL_TALK,
    estricto: true,
  },
  {
    id: 'puertas-work-and-family',
    titulo: 'Doors: Work and family',
    bloque: 'My job and my family',
    mecanica: 'puertas',
    icono: 'family',
    mision: { en: 'Open the right door. Talk about work and family.', es: 'Abre la puerta correcta. Habla de trabajo y familia.' },
    banco: WORK_AND_FAMILY,
    estricto: true,
  },
  {
    id: 'mostrador-parents-day',
    titulo: 'Counter: Parents’ day at school',
    bloque: 'My job and my family',
    mecanica: 'mostrador',
    icono: 'teacher',
    mision: { en: 'A parent comes to talk to the teacher. Choose the best answer and say it.', es: 'Un papá o una mamá habla con la profesora. Elige la mejor respuesta y dila.' },
    banco: PARENTS_DAY,
    estricto: true,
  },
  {
    id: 'arbol-family-tree',
    titulo: 'Family tree: Who’s who?',
    bloque: 'Our family story',
    mecanica: 'arbol',
    icono: 'family',
    mision: { en: 'Read the clue aloud. Find the right leaf on the family tree.', es: 'Lee la pista en voz alta. Encuentra la hoja correcta del árbol familiar.' },
    banco: FAMILY_TREE,
    estricto: true,
  },
  {
    id: 'linea-then-or-up-to-now',
    titulo: 'Timeline: Then or up to now?',
    bloque: 'Our family story',
    mecanica: 'linea',
    icono: 'calendar',
    mision: { en: 'Walk the timeline. Is it finished, or is it up to now?', es: 'Recorre la línea del tiempo. ¿Ya terminó o llega hasta ahora?' },
    banco: THEN_OR_UP_TO_NOW,
    estricto: true,
  },
  {
    id: 'mostrador-family-history-office',
    titulo: 'Counter: At the family history office',
    bloque: 'Our family story',
    mecanica: 'mostrador',
    icono: 'book',
    mision: { en: 'You are at a family history office. The clerk asks about your family. Choose the best answer and say it.', es: 'Estás en una oficina de historia familiar. El funcionario pregunta por tu familia. Elige la mejor respuesta y dila.' },
    banco: FAMILY_HISTORY_OFFICE,
    estricto: true,
  },
  {
    id: 'puertas-my-december-plans',
    titulo: 'Doors: My December plans',
    bloque: 'Holiday plans (Mauricio)',
    mecanica: 'puertas',
    icono: 'calendar',
    mision: { en: 'Open the right door. Talk about your December plans.', es: 'Abre la puerta correcta. Habla de tus planes de diciembre.' },
    banco: MY_DECEMBER_PLANS,
    estricto: true,
  },
  {
    id: 'mostrador-christmas-at-the-bakery',
    titulo: 'Counter: Christmas at the bakery',
    bloque: 'Holiday plans (Mauricio)',
    mecanica: 'mostrador',
    icono: 'bag',
    mision: { en: 'Don Carlos, the baker, asks about your plans. Choose your answer and say it.', es: 'Don Carlos, el panadero, te pregunta por tus planes. Elige tu respuesta y dila.' },
    banco: BAKERY_CHRISTMAS,
    estricto: true,
  },
  {
    id: 'mostrador-bus-station',
    titulo: 'Counter: Bus station',
    bloque: 'Getting around (Tatiana)',
    mecanica: 'mostrador',
    icono: 'bus',
    mision: { en: 'A traveller is at the bus station. Read the line aloud. Choose the best answer.', es: 'Un viajero está en la terminal. Lee la frase en voz alta. Elige la mejor respuesta.' },
    banco: BUS_STATION,
    estricto: true,
  },
  {
    id: 'linea-past-or-routine',
    titulo: 'Timeline: Past word or routine word?',
    bloque: 'Getting around (Tatiana)',
    mecanica: 'linea',
    icono: 'clock',
    mision: { en: 'Look at the time word. Past word: past verb. Routine word: present verb.', es: 'Mira la palabra de tiempo. Pasado: verbo en pasado. Rutina: verbo en presente.' },
    banco: PAST_OR_ROUTINE,
    estricto: true,
  },
  {
    id: 'linea-then-and-now',
    titulo: 'Timeline: Then and now',
    bloque: 'Christmas then and now',
    mecanica: 'linea',
    icono: 'calendar',
    mision: { en: 'Walk from PAST to NOW. Choose the right form.', es: 'Camina del PASADO al AHORA. Elige la forma correcta.' },
    banco: TIMELINE_THEN_AND_NOW,
    estricto: true,
  },
  {
    id: 'cartel-christmas-around-the-world',
    titulo: 'Read the sign: Christmas around the world',
    bloque: 'Christmas then and now',
    mecanica: 'cartel',
    icono: 'xmastree',
    mision: { en: 'Read each sign out loud. Then answer.', es: 'Lee cada cartel en voz alta. Luego responde.' },
    carteles: SIGNS_AROUND_THE_WORLD,
    banco: READ_THE_SIGN,
    estricto: true,
  },
  {
    id: 'clasifica-then-or-now',
    titulo: 'Sort it: Then or now?',
    bloque: 'Christmas then and now',
    mecanica: 'clasifica',
    icono: 'clock',
    mision: { en: 'Put each card in the right basket: THEN or NOW.', es: 'Pon cada tarjeta en la cesta correcta: ANTES o AHORA.' },
    banco: SORT_THEN_OR_NOW,
    estricto: true,
  },
  {
    id: 'ordena-then-and-now',
    titulo: 'Build it: Then and now',
    bloque: 'Life before smartphones',
    mecanica: 'ordena',
    icono: 'phone',
    mision: { en: 'Put the pieces in order. Then say it.', es: 'Ordena las piezas. Luego dilo.' },
    banco: BUILD_THEN_AND_NOW,
    estricto: true,
  },
  {
    id: 'ruleta-start-soft',
    titulo: 'Question wheel: Start soft',
    bloque: 'Life before smartphones',
    mecanica: 'ruleta',
    icono: 'star',
    mision: { en: 'Spin the wheel. Start soft, then give one reason.', es: 'Gira la ruleta. Empieza suave y da una razón.' },
    banco: QUESTION_WHEEL_START_SOFT,
    estricto: true,
  },
  {
    id: 'chat-you-did-what',
    titulo: 'Chat: You did WHAT?',
    bloque: 'Life before smartphones',
    mecanica: 'chat',
    icono: 'phone',
    mision: { en: 'Read the message out loud. Then echo it.', es: 'Lee el mensaje en voz alta. Luego haz el eco.' },
    banco: CHAT_YOU_DID_WHAT,
    estricto: true,
  },
]

export function arcadeGame(id) {
  return ARCADE_GAMES.find((game) => game.id === id)
}
