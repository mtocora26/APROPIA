/** Plantillas de Lectura Crítica: palabras en contexto y datos del texto (elaboración propia, no son del ICFES). */
import { pick, range } from './helpers.js'

const LOCALES = 'Identifica contenidos locales'

/** `literal`: otro sentido real de la palabra; `contra`: lo contrario; `otra`: cabe en la oración, pero el texto no lo dice. */
const PALABRAS = [
  { palabra: 'sorteó', texto: 'La alcaldesa sorteó las preguntas sobre el presupuesto y pasó a hablar de otro tema.', ok: 'evitó', literal: 'rifó', contra: 'respondió', otra: 'olvidó', pista: 'pasó a hablar de otro tema' },
  { palabra: 'naufragó', texto: 'El proyecto de ley naufragó en el último debate: ningún partido quiso votarlo.', ok: 'fracasó', literal: 'se hundió en el mar', contra: 'triunfó', otra: 'se aplazó', pista: 'ningún partido quiso votarlo' },
  { palabra: 'descansa', texto: 'Su argumento descansa en una encuesta hecha a veinte personas, y por eso convence a pocos.', ok: 'se apoya', literal: 'duerme', contra: 'prescinde', otra: 'se equivoca', pista: 'la encuesta es lo que sostiene el argumento' },
  { palabra: 'arroja', texto: 'El informe arroja dudas sobre la calidad del agua: tres de las cinco muestras salieron contaminadas.', ok: 'genera', literal: 'lanza con la mano', contra: 'despeja', otra: 'oculta', pista: 'tres de las cinco muestras salieron contaminadas' },
  { palabra: 'pasajero', texto: 'Después de la sequía, la lluvia fue un alivio pasajero: en una semana el río volvió a bajar.', ok: 'breve', literal: 'viajero', contra: 'duradero', otra: 'inesperado', pista: 'en una semana el río volvió a bajar' },
  { palabra: 'tajante', texto: 'El director fue tajante: quien falte al ensayo no se presenta, sin excepciones.', ok: 'terminante', literal: 'afilado', contra: 'flexible', otra: 'injusto', pista: 'sin excepciones' },
  { palabra: 'corrió', texto: 'La noticia corrió por el barrio antes de que el periódico la publicara.', ok: 'se difundió', literal: 'trotó', contra: 'se ocultó', otra: 'se corrigió', pista: 'el barrio la conocía antes del periódico' },
  { palabra: 'despacha', texto: 'El autor despacha en dos líneas un problema que merecía un capítulo.', ok: 'resuelve de prisa', literal: 'envía por correo', contra: 'desarrolla a fondo', otra: 'inventa', pista: 'dos líneas frente a un capítulo' },
  { palabra: 'maquilló', texto: 'La empresa maquilló las cifras para que la pérdida pareciera menor.', ok: 'disimuló', literal: 'pintó con cosméticos', contra: 'mostró tal como eran', otra: 'perdió', pista: 'para que la pérdida pareciera menor' },
  { palabra: 'frío', texto: 'El público fue frío con la obra: tres personas aplaudieron y las demás salieron en silencio.', ok: 'indiferente', literal: 'helado', contra: 'entusiasta', otra: 'numeroso', pista: 'las demás salieron en silencio' },
  { palabra: 'tibia', texto: 'La respuesta del ministro fue tibia: ni aceptó la crítica ni la rechazó.', ok: 'poco decidida', literal: 'templada al tacto', contra: 'firme', otra: 'extensa', pista: 'ni aceptó la crítica ni la rechazó' },
  { palabra: 'alimentó', texto: 'El silencio de la rectora alimentó los rumores: al final del día había cinco versiones distintas.', ok: 'aumentó', literal: 'dio de comer', contra: 'apagó', otra: 'copió', pista: 'al final del día había cinco versiones' },
]

const wrongWord = (p, kinds) => kinds.map((k) => ({
  text: p[k],
  error: {
    literal: `es otro significado de «${p.palabra}», pero no el de esta oración.`,
    contra: 'dice lo contrario de lo que expresa el texto.',
    otra: 'podría caber en la oración, pero el texto no lo dice.',
    ok: `significa lo mismo que «${p.palabra}», y te piden lo contrario.`,
  }[k],
}))

export const CONTEXTO = [
  {
    id: 'palabra-en-su-oracion',
    competencia: LOCALES,
    build(rng) {
      const p = pick(rng, PALABRAS)
      return {
        context: { body: p.texto },
        prompt: `En el texto, «${p.palabra}» se puede reemplazar, sin cambiar el sentido, por`,
        correct: p.ok,
        wrong: wrongWord(p, ['literal', 'contra', 'otra']),
        steps: [`La clave está en la misma oración: ${p.pista}.`, `Por eso «${p.palabra}» equivale aquí a «${p.ok}».`],
      }
    },
  },
  {
    id: 'lo-contrario-en-contexto',
    competencia: LOCALES,
    build(rng) {
      const p = pick(rng, PALABRAS)
      return {
        context: { body: p.texto },
        prompt: `¿Cuál opción expresa lo CONTRARIO de «${p.palabra}» en este texto?`,
        correct: p.contra,
        wrong: wrongWord(p, ['ok', 'literal', 'otra']),
        steps: [`Primero el sentido en la oración: «${p.palabra}» equivale a «${p.ok}» (${p.pista}).`, `Lo contrario de «${p.ok}» es «${p.contra}».`],
      }
    },
  },
]

const LUGARES = [
  { el: 'La biblioteca', pide: 'los lectores' },
  { el: 'La casa de la cultura', pide: 'los asistentes' },
  { el: 'La escuela de música', pide: 'los alumnos' },
  { el: 'La plaza de mercado', pide: 'los compradores' },
]
const PUEBLOS = ['Manaure', 'Mompox', 'Barichara', 'La Paz', 'Salento', 'Jericó']
const CAUSAS = [
  { texto: 'una creciente del río dañó el edificio', ok: 'El edificio quedó dañado por una inundación.' },
  { texto: 'un incendio consumió el techo', ok: 'El fuego destruyó una parte del edificio.' },
  { texto: 'un temblor agrietó las paredes', ok: 'El edificio quedó en mal estado por un sismo.' },
]
const GRUPOS = [
  { texto: 'un grupo de maestros jubilados', ok: 'A unos profesores retirados.' },
  { texto: 'una asociación de madres del barrio', ok: 'A mujeres organizadas de la comunidad.' },
  { texto: 'los estudiantes del colegio vecino', ok: 'A los alumnos de un colegio cercano.' },
]

const COMPARACIONES = [
  { sujeto: 'llueve', mas: (a, b) => `En ${a} llueve más que en ${b}`, siempre: (a) => `En ${a} llueve todos los días.` },
  { sujeto: 'hay bibliotecas', mas: (a, b) => `En ${a} hay más bibliotecas que en ${b}`, siempre: (a) => `En ${a} hay una biblioteca en cada barrio.` },
  { sujeto: 'llegan turistas', mas: (a, b) => `A ${a} llegan más turistas que a ${b}`, siempre: (a) => `A ${a} llegan más turistas que a cualquier otro municipio del país.` },
]

function tres(rng, list) {
  const rest = list.slice()
  return [0, 1, 2].map(() => rest.splice(Math.floor(rng() * rest.length), 1)[0])
}

export const EXPLICITO = [
  {
    id: 'historia-con-fechas',
    competencia: LOCALES,
    build(rng) {
      const lugar = pick(rng, LUGARES)
      const causa = pick(rng, CAUSAS)
      const grupo = pick(rng, GRUPOS)
      const abrio = range(rng, 1955, 1985)
      const activa = range(rng, 12, 24)
      const cerrada = range(rng, 3, 9)
      const cerro = abrio + activa
      const reabrio = cerro + cerrada
      const body = `${lugar.el} de ${pick(rng, PUEBLOS)} abrió en ${abrio}. Funcionó durante ${activa} años, hasta que ${causa.texto}. Permaneció cerrada otros ${cerrada} años. La reabrió ${grupo.texto}; la Alcaldía solo prestó unas sillas.`.replace('La reabrió los', 'La reabrieron los')
      const pregunta = pick(rng, ['cierre', 'reapertura', 'causa', 'quien'])
      const años = [
        { text: String(abrio), error: 'ese es el año en que abrió por primera vez.' },
        { text: String(abrio + cerrada), error: `sumaste al año de apertura los ${cerrada} años que estuvo cerrada.` },
      ]
      if (pregunta === 'cierre') {
        return { context: { body }, prompt: '¿En qué año cerró?', correct: String(cerro), wrong: [...años, { text: String(reabrio), error: 'ese es el año en que volvió a abrir.' }], steps: [`Abrió en ${abrio} y funcionó ${activa} años.`, `${abrio} + ${activa} = ${cerro}. El año no está escrito: se deduce de dos datos del texto.`] }
      }
      if (pregunta === 'reapertura') {
        return { context: { body }, prompt: '¿En qué año volvió a abrir?', correct: String(reabrio), wrong: [...años, { text: String(cerro), error: 'ese es el año en que cerró.' }], steps: [`Cerró en ${abrio} + ${activa} = ${cerro}.`, `Estuvo cerrada ${cerrada} años: ${cerro} + ${cerrada} = ${reabrio}.`] }
      }
      if (pregunta === 'causa') {
        return {
          context: { body },
          prompt: '¿Por qué dejó de funcionar?',
          correct: causa.ok,
          wrong: [
            { text: `Faltaban ${lugar.pide}.`, error: 'suena posible, pero el texto no lo dice.' },
            { text: 'La Alcaldía le retiró las sillas.', error: 'mezcla datos: la Alcaldía prestó sillas, y fue en la reapertura.' },
            { text: `Había cumplido los ${cerrada} años previstos.`, error: `${cerrada} son los años que estuvo cerrada, no la causa del cierre.` },
          ],
          steps: [`El texto dice que funcionó «hasta que ${causa.texto}».`, 'La opción correcta dice lo mismo con otras palabras.'],
        }
      }
      return {
        context: { body },
        prompt: '¿A quién se debe la reapertura?',
        correct: grupo.ok,
        wrong: [
          { text: 'A la Alcaldía.', error: 'el texto aclara que «solo prestó unas sillas».' },
          { text: 'Al Gobierno nacional.', error: 'el texto no lo menciona.' },
          { text: 'A quienes la fundaron.', error: `el texto no dice quién la fundó en ${abrio}.` },
        ],
        steps: [`El texto lo dice: la reapertura fue obra de ${grupo.texto}.`, 'La opción correcta usa otras palabras para el mismo grupo.'],
      }
    },
  },
  {
    id: 'que-se-deduce',
    competencia: LOCALES,
    build(rng) {
      const c = pick(rng, COMPARACIONES)
      const [a, b, z] = tres(rng, PUEBLOS)
      // Las dos comparaciones se dan en cualquier orden: el primero que se nombra no siempre es el mayor.
      const datos = rng() < 0.5 ? [c.mas(a, b), c.mas(b, z)] : [c.mas(b, z), c.mas(a, b)]
      return {
        context: { body: `Un informe comparó tres municipios. ${datos[0]}. ${datos[1]}.` },
        prompt: 'De la información anterior se puede deducir que',
        correct: `${c.mas(a, z)}.`,
        wrong: [
          { text: `${c.mas(z, a)}.`, error: 'invierte la relación: contradice el informe.' },
          { text: `${c.mas(z, b)}.`, error: 'dice lo contrario de una de las comparaciones.' },
          { text: c.siempre(a), error: 'exagera: el informe solo compara estos tres municipios.' },
        ],
        steps: [`Orden de mayor a menor: ${a}, ${b}, ${z}.`, `Si ${a} supera a ${b}, y ${b} supera a ${z}, entonces ${a} supera a ${z}.`],
      }
    },
  },
]
