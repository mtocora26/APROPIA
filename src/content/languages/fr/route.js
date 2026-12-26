// Mi plan de francés, de cero a A2 (docs/mi-frances/PLAN.md). Aquí está el temario; las actividades van en un archivo por tema.
// La charla se describe en español porque el plan empieza de cero. Un tema sin actividades propias ofrece la charla y una redacción.
import { COUNTRY_AND_JOB } from './paisProfesion.js'
import { textActivity } from './build.js'
import { INTRODUCTIONS } from './presentarse.js'
import { SOUNDS } from './sonidos.js'

const READY = { 0: SOUNDS, 1: INTRODUCTIONS, 2: COUNTRY_AND_JOB }

/** Mientras un tema no está escrito: charlar con la IA y redactar sobre sus mismos puntos. */
const draft = (n, scene, focus, points) => [
  { id: `fr-${n}-ia`, kind: 'ia', title: 'Habla de este tema' },
  textActivity(n, { intro: `Escribe un texto corto en francés sobre esto: ${scene}`, points, checks: [`Usé ${focus}`, 'Puse los acentos', 'Releí el texto en voz alta'], min: 25 }),
]

/** `[título, sonido, situación, qué usar, [3 puntos], papel de la IA si no es una conversación]` */
const rows = {
  A1: [
    ['Sonidos y alfabeto', 'u y ou, las vocales por la nariz y los finales mudos', 'Es mi primera clase y quiero oír y repetir los sonidos.', 'los sonidos del francés y el nombre de las letras', ['Repetir estas palabras, una por una: tu, tout, vu, vous, vent, vin, bon, bain', 'Deletrear mi nombre', 'Deletrear un correo inventado, con arobase y point'], 'Eres mi profesor de francés y yo empiezo de cero. Háblame en español y usa el francés solo para los ejemplos. Vamos a hablar por voz.'],
    ['Saludar y presentarse', 'la voz sube al preguntar', 'Nos acabamos de conocer. Trátame primero de vous y, después de seis turnos, repitamos todo con tu.', 'être, s’appeler, tu y vous', ['Saludar y decir mi nombre', 'Decir si estudio o trabajo', 'Devolver la pregunta']],
    ['País, idiomas y profesión', 'français y française', 'Llenamos juntos el formulario de un curso.', 'verbos en -er, masculino y femenino, y ne… pas', ['De dónde soy', 'Qué idiomas hablo y cuáles no', 'A qué me dedico']],
    ['La familia', 'el enlace de les amis', 'Te muestro una foto de mi familia.', 'avoir y los posesivos mon, ma, mes', ['Quiénes son', 'Cuántos años tienen', 'Cómo son']],
    ['Números, hora y rutina', 'los números al unirse con otra palabra', 'Me preguntas cómo es un día normal para mí.', 'verbos reflexivos y à con la hora', ['A qué hora me levanto', 'Qué hago por la mañana', 'Qué hago por la noche']],
    ['Comida y café', 'un y une', 'Trabajas en un café y yo quiero pedir algo.', 'du, de la, des, pas de y je voudrais', ['Pedir algo de comer', 'Pedir algo de tomar', 'Preguntar el precio y pagar']],
    ['Ciudad y transporte', 'u y ou', 'Estoy en la calle y te pregunto cómo llegar.', 'aller, au, à la y el imperativo', ['Preguntar dónde queda un lugar', 'Entender las indicaciones', 'Decir cómo voy: en metro, en bus o a pie']],
    ['Compras y ropa', 'la e muda', 'Trabajas en una tienda de ropa y yo quiero comprar algo.', 'ce, cette, ces, combien y los colores', ['Qué busco', 'Talla y color', 'Preguntar el precio y pagar']],
    ['Tiempo libre y planes', 'las vocales por la nariz', 'Somos amigos y hacemos planes para el sábado.', 'faire, aimer con infinitivo y aller con infinitivo', ['Qué me gusta hacer', 'Invitarte a algo', 'Ponernos de acuerdo en el lugar y la hora']],
  ],
  A2: [
    ['El fin de semana pasado', 'je y j’ai', 'Es lunes y me preguntas por mi fin de semana.', 'el passé composé con avoir', ['Qué hice el sábado', 'Qué comí o vi', 'Qué no hice']],
    ['Viajes', 'el enlace de est y sont', 'Te cuento un viaje que hice.', 'el passé composé con être y el pronombre y', ['A dónde fui y con quién', 'Cómo llegué', 'Qué pasó allá']],
    ['La infancia', 'la diferencia entre -é y -ais', 'Hablamos de nuestra infancia.', 'el imparfait', ['Dónde vivía', 'A qué jugaba', 'Cómo era mi colegio']],
    ['Salud', 'eu y œu', 'Eres médico y yo voy a tu consulta.', 'avoir mal à, devoir, pouvoir e il faut', ['Qué me duele', 'Desde cuándo', 'Qué debo hacer']],
    ['Casa y barrio', 'plus, con s y sin s', 'Busco apartamento y tú me muestras dos.', 'los comparativos y qui, que, où', ['Cómo es mi casa', 'Qué hay en mi barrio', 'Cuál de los dos prefiero y por qué']],
    ['Estudio y trabajo', 'el ritmo de la frase', 'Me haces una entrevista de trabajo sencilla.', 'depuis, venir de, parce que y donc', ['Qué estudio y desde cuándo', 'Qué acabo de hacer en mi trabajo', 'Por qué me interesa el puesto']],
    ['Planes, clima y ambiente', '-rai y -rons', 'Hablamos de nuestros planes para el próximo año.', 'el futuro simple y si con presente', ['Qué haré', 'Qué pasará si hace mal tiempo', 'Qué haremos para cuidar el ambiente']],
    ['Tecnología, cultura y opinión', 'la entonación al opinar', 'Conversamos sobre una película o una aplicación.', 'le, la, lui, leur, en y el condicional', ['De qué trata', 'Qué opino', 'Qué recomendaría y a quién']],
  ],
}

const build = (level, [title, sound, scene, focus, points, role], n) => {
  const base = { id: `fr-${n}`, n, language: 'fr', level, title, source: `Tema ${n} de tu plan de francés`, sound: { es: sound }, talk: { scene, focus, points, ...(role && { role }) } }
  return { ...base, activities: READY[n] ?? draft(n, scene, focus, points) }
}

/** Empieza en el tema 0, como en el plan. */
export const FRENCH_ROUTE = Object.entries(rows)
  .flatMap(([level, list]) => list.map((row) => [level, row]))
  .map(([level, row], index) => build(level, row, index))
