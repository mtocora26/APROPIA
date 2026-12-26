/** Plantillas de Lectura Crítica: sentido global del texto (elaboración propia, no son del ICFES). */
import { decimal, pick, range, shuffled } from './helpers.js'
import { cuerpo, TEXTOS } from './lcTextos.js'

const GLOBAL = 'Comprende articulación y sentido global'
const context = (t) => ({ title: t.title, body: cuerpo(t) })

export const TESIS = [
  {
    id: 'idea-principal',
    competencia: GLOBAL,
    build(rng) {
      const t = pick(rng, TEXTOS)
      return {
        context: context(t),
        prompt: '¿Cuál es la idea que defiende el autor?',
        correct: t.idea,
        wrong: [
          { text: t.ideaOtros, error: 'esa es la posición que el autor discute, no la suya.' },
          { text: t.concede, error: 'es algo que reconoce de paso; no es lo que defiende.' },
          { text: t.ideaExagerada, error: 'exagera: el autor no llega tan lejos.' },
        ],
        steps: ['Presenta una opinión ajena, le concede algo y después la objeta.', `Su conclusión está al final: «${t.tesis}»`],
      }
    },
  },
  {
    id: 'mejor-titulo',
    competencia: GLOBAL,
    build(rng) {
      const t = pick(rng, TEXTOS)
      return {
        context: { body: cuerpo(t) },
        prompt: '¿Cuál título recoge mejor lo que plantea el texto?',
        correct: t.titulo,
        wrong: [
          { text: t.tituloAmplio, error: 'es demasiado amplio: serviría para cientos de textos.' },
          { text: t.tituloDetalle, error: 'se queda en un detalle y deja por fuera la idea principal.' },
          { text: t.ideaOtros.replace(/\.$/, ''), error: 'anuncia la posición que el autor discute.' },
        ],
        steps: [`La idea principal es: ${t.idea}`, 'Un buen título la recoge completa, sin quedarse en un detalle ni ampliarse a todo el tema.'],
      }
    },
  },
]

const FUNCIONES = {
  otros: 'Presentar la opinión que se va a discutir.',
  concede: 'Reconocer algo válido de la opinión contraria.',
  razon: 'Dar un argumento contra esa opinión.',
  tesis: 'Concluir con la posición del autor.',
}
const FUNCION_ERROR = {
  otros: 'la opinión que se discute está en la primera oración.',
  concede: 'el autor solo cede algo en la segunda oración.',
  razon: 'el argumento del autor está en la tercera oración, donde aparece el contraste.',
  tesis: 'la conclusión del autor es la última oración.',
}

const PARES = [
  { rel: 'contraste', a: 'El puente se inauguró hace un año', b: 'todavía no tiene luz ni barandas' },
  { rel: 'contraste', a: 'La vacuna es gratuita', b: 'en la vereda casi nadie se la ha puesto' },
  { rel: 'contraste', a: 'La crítica elogió la película', b: 'las salas estuvieron vacías' },
  { rel: 'consecuencia', a: 'El río creció tres metros durante la noche', b: 'las clases se suspendieron en la vereda' },
  { rel: 'consecuencia', a: 'El museo perdió la mitad de sus visitantes', b: 'redujo su horario a tres días por semana' },
  { rel: 'consecuencia', a: 'Se dañó la planta de tratamiento', b: 'el agua debe hervirse antes de beberla' },
  { rel: 'ejemplo', a: 'Muchas palabras del español vienen de lenguas indígenas', b: '«tomate» procede del náhuatl' },
  { rel: 'ejemplo', a: 'Algunas aves aprenden a imitar sonidos', b: 'una lora puede repetir el timbre del teléfono' },
  { rel: 'adicion', a: 'La bicicleta no contamina', b: 'cuesta menos que una moto' },
  { rel: 'adicion', a: 'El curso es gratuito', b: 'entrega un certificado al terminar' },
  { rel: 'aclaracion', a: 'El mono es endémico de esa selva', b: 'no vive en ningún otro lugar del mundo' },
  { rel: 'aclaracion', a: 'La obra es anónima', b: 'no se conoce a su autor' },
]
const CONECTORES = {
  contraste: { nombre: 'un contraste', lista: ['Sin embargo', 'No obstante', 'Aun así'] },
  consecuencia: { nombre: 'una consecuencia', lista: ['Por eso', 'Por lo tanto', 'En consecuencia'] },
  ejemplo: { nombre: 'un ejemplo', lista: ['Por ejemplo'] },
  adicion: { nombre: 'una idea que se suma', lista: ['Además', 'Asimismo'] },
  aclaracion: { nombre: 'la misma idea con otras palabras', lista: ['Es decir', 'En otras palabras'] },
}
// Aclarar y sacar una consecuencia a veces se confunden de verdad: no se ofrecen juntas.
const NO_JUNTAS = { aclaracion: 'consecuencia', consecuencia: 'aclaracion' }

export const FUNCION = [
  {
    id: 'funcion-de-la-oracion',
    competencia: GLOBAL,
    build(rng) {
      const t = pick(rng, TEXTOS)
      const parte = pick(rng, Object.keys(FUNCIONES))
      return {
        context: context(t),
        prompt: `¿Qué función cumple en el texto la oración «${t[parte]}»?`,
        correct: FUNCIONES[parte],
        wrong: Object.keys(FUNCIONES).filter((k) => k !== parte).map((k) => ({ text: FUNCIONES[k], error: FUNCION_ERROR[k] })),
        steps: ['El texto sigue este orden: opinión ajena, algo que se le reconoce, objeción y conclusión.', `Esa oración sirve para ${FUNCIONES[parte].charAt(0).toLowerCase()}${FUNCIONES[parte].slice(1)}`],
      }
    },
  },
  {
    id: 'conector-que-falta',
    competencia: GLOBAL,
    build(rng) {
      const par = pick(rng, PARES)
      const ok = pick(rng, CONECTORES[par.rel].lista)
      const otras = shuffled(rng, Object.keys(CONECTORES).filter((r) => r !== par.rel && r !== NO_JUNTAS[par.rel])).slice(0, 3)
      return {
        context: { body: `${par.a}. ____, ${par.b}.` },
        prompt: '¿Qué conector expresa mejor la relación entre las dos ideas?',
        correct: ok,
        wrong: otras.map((r) => ({ text: pick(rng, CONECTORES[r].lista), error: `introduce ${CONECTORES[r].nombre}, y aquí no hay eso.` })),
        steps: [`Pregúntate qué hace la segunda idea con la primera: aquí es ${CONECTORES[par.rel].nombre}.`, `Esa relación la expresa «${ok}».`],
      }
    },
  },
]

const DEBATES = [
  { asunto: 'Nuevo horario en la universidad', hecho: 'La universidad estudia empezar las clases a las 6 de la mañana.', favor: 'así quedarían libres las tardes para trabajar', favorIdea: 'la medida beneficia a quienes trabajan', contra: 'a esa hora no hay buses desde los municipios vecinos', contraIdea: 'la medida perjudica a quienes viven lejos', duda: 'primero habría que preguntarles a los estudiantes', dudaIdea: 'falta consultar antes de decidir' },
  { asunto: 'Calle peatonal', hecho: 'El Concejo discute cerrar la calle principal a los carros.', favor: 'los niños podrían volver a jugar afuera', favorIdea: 'la medida devuelve la calle a las personas', contra: 'los camiones no podrían surtir las tiendas', contraIdea: 'la medida afecta al comercio', duda: 'convendría probar un solo mes antes de decidir', dudaIdea: 'hace falta un ensayo antes de una decisión definitiva' },
  { asunto: 'Celulares en el colegio', hecho: 'El colegio propone guardar los celulares durante la jornada.', favor: 'en los recreos los alumnos volverían a conversar', favorIdea: 'la medida mejora la convivencia', contra: 'algunos alumnos lo usan para avisar que llegaron bien', contraIdea: 'la medida deja sin comunicación a algunas familias', duda: 'nadie ha medido cuánto distraen en realidad', dudaIdea: 'no hay datos suficientes para decidir' },
]
const PERSONAS = ['Marta Rojas', 'Iván Daza', 'Lucía Mejía', 'Óscar Peña', 'Rosa Arias', 'Camilo Vega']
const VERBOS = ['asegura que', 'opina que', 'responde que']

export const VOCES = [
  {
    id: 'quien-lo-sostiene',
    competencia: GLOBAL,
    build(rng) {
      const t = pick(rng, TEXTOS)
      const caso = pick(rng, ['otros', 'autor', 'concede'])
      const frase = { otros: t.ideaOtros, autor: t.idea, concede: t.concede }[caso]
      const opciones = {
        otros: `${t.quien}, a quienes el autor responde.`.replace(/^La Alcaldía, a quienes/, 'La Alcaldía, a la que'),
        autor: 'El autor, como conclusión propia.',
        concede: 'El autor, como algo que le reconoce a la otra posición.',
        experto: 'Un especialista que el autor cita como prueba.',
      }
      const errores = {
        otros: 'esa posición es la que aparece en la primera oración.',
        autor: `la conclusión del autor es otra: ${t.idea.charAt(0).toLowerCase()}${t.idea.slice(1)}`,
        concede: 'lo que el autor reconoce está en la segunda oración.',
        experto: 'en el texto no se cita a ningún especialista.',
      }
      return {
        context: context(t),
        prompt: `Según el texto, ¿quién sostiene esta idea? «${frase}»`,
        correct: opciones[caso],
        wrong: Object.keys(opciones).filter((k) => k !== caso).map((k) => ({ text: opciones[k], error: errores[k] })),
        steps: ['Separa las voces: primero habla otro, luego el autor le reconoce algo y al final concluye.', { otros: `La idea resume la primera oración: «${t.otros}»`, autor: `La idea resume la última oración: «${t.tesis}»`, concede: 'Es la segunda oración: la acepta, pero enseguida la objeta.' }[caso]],
      }
    },
  },
  {
    id: 'voces-en-la-noticia',
    competencia: GLOBAL,
    build(rng) {
      const d = pick(rng, DEBATES)
      const [x, y, z] = shuffled(rng, PERSONAS)
      const voces = [
        { id: 'favor', persona: x },
        { id: 'contra', persona: y },
        { id: 'duda', persona: z },
      ]
      const orden = shuffled(rng, voces)
      const elegida = pick(rng, voces)
      return {
        context: { title: d.asunto, body: `${d.hecho} ${orden.map((v, i) => `${v.persona} ${VERBOS[i]} ${d[v.id]}.`).join(' ')} La decisión se conocerá la próxima semana.` },
        prompt: `¿Quién piensa que ${d[`${elegida.id}Idea`]}?`,
        correct: elegida.persona,
        wrong: [
          ...voces.filter((v) => v !== elegida).map((v) => ({ text: v.persona, error: `dice otra cosa: que ${d[v.id]}.` })),
          { text: 'El periodista que escribe la nota', error: 'el periodista solo informa lo que dicen los demás.' },
        ],
        steps: [`Busca de quién es la frase: «${d[elegida.id]}».`, `La dice ${elegida.persona}, y equivale a pensar que ${d[`${elegida.id}Idea`]}.`],
      }
    },
  },
]

const SITIOS = [
  { title: 'Museo del Río', cierra: 'lunes', abierto: ['martes', 'jueves', 'sábado'] },
  { title: 'Jardín Botánico', cierra: 'martes', abierto: ['miércoles', 'viernes', 'domingo'] },
  { title: 'Piscina municipal', cierra: 'miércoles', abierto: ['lunes', 'jueves', 'sábado'] },
]
const GRUPOS_EDAD = ['12 a 17 años', '18 a 28 años', '29 a 45 años', '46 años o más']
const MEDIOS = ['leen noticias en el teléfono', 'escuchan radio todos los días', 'visitan una biblioteca al mes']

export const DISCONTINUO = [
  {
    id: 'aviso-con-condiciones',
    competencia: GLOBAL,
    build(rng) {
      const s = pick(rng, SITIOS)
      const menor = range(rng, 5, 10)
      const mayor = range(rng, 60, 65)
      const dias = shuffled(rng, s.abierto)
      const personas = {
        gratis: rng() < 0.5 ? `Una niña de ${menor - 2} años, el ${dias[0]}.` : `Un hombre de ${mayor + range(rng, 2, 9)} años, el ${dias[0]}.`,
        mitad: `Una estudiante de 20 años con carné, el ${dias[1]}.`,
        completa: `Un profesor de ${mayor - range(rng, 3, 12)} años, el ${dias[2]}.`,
        cerrado: `Un niño de ${menor - 1} años, el ${s.cierra}.`,
      }
      const error = {
        gratis: 'cumple la condición de edad: entra gratis.',
        mitad: 'tiene carné de estudiante: paga la mitad.',
        completa: 'no cumple ninguna condición: paga la entrada completa.',
        cerrado: `ese día está cerrado, aunque cumpla la edad.`,
      }
      const caso = pick(rng, ['gratis', 'mitad', 'completa'])
      return {
        context: {
          title: s.title,
          body: `Cerrado los ${s.cierra}${s.cierra.endsWith('s') ? '' : 's'}.`,
          table: { headers: ['Quién', 'Entrada'], rows: [[`Menores de ${menor} años`, 'Gratis'], [`Mayores de ${mayor} años`, 'Gratis'], ['Estudiantes con carné', 'Mitad de precio'], ['Demás visitantes', 'Precio completo']] },
        },
        prompt: { gratis: 'Según el aviso, ¿quién puede entrar gratis?', mitad: 'Según el aviso, ¿quién paga la mitad?', completa: 'Según el aviso, ¿quién paga el precio completo?' }[caso],
        correct: personas[caso],
        wrong: Object.keys(personas).filter((k) => k !== caso).map((k) => ({ text: personas[k], error: error[k] })),
        steps: ['Cruza las dos partes del aviso: el día y la condición de cada visitante.', { gratis: 'Solo esa persona cumple la edad y va un día en que está abierto.', mitad: 'La mitad de precio pide carné de estudiante y un día abierto.', completa: 'No es menor ni mayor de las edades del aviso y tampoco tiene carné.' }[caso]],
      }
    },
  },
  {
    id: 'que-muestra-la-tabla',
    competencia: GLOBAL,
    build(rng) {
      const medio = pick(rng, MEDIOS)
      const baja = Math.floor(rng() * GRUPOS_EDAD.length)
      const antes = shuffled(rng, [22, 31, 40, 49]).map((v) => v + range(rng, 0, 4))
      const ahora = antes.map((v, i) => (i === baja ? v - range(rng, 4, 9) : v + range(rng, 3, 7)))
      const top = ahora.indexOf(Math.max(...ahora))
      const falso = pick(rng, ahora.map((_, i) => i).filter((i) => ahora[i] < ahora[top]))
      return {
        context: { title: `Porcentaje de personas que ${medio}`, body: 'Encuesta en una ciudad intermedia.', table: { headers: ['Edad', '2023', '2026'], rows: GRUPOS_EDAD.map((g, i) => [g, `${decimal(antes[i])} %`, `${decimal(ahora[i])} %`]) } },
        prompt: '¿Qué afirmación está respaldada por la tabla?',
        correct: `El único grupo que bajó fue el de ${GRUPOS_EDAD[baja]}.`,
        wrong: [
          { text: 'El porcentaje subió en todos los grupos.', error: `en el de ${GRUPOS_EDAD[baja]} bajó de ${antes[baja]} % a ${ahora[baja]} %.` },
          { text: `En 2026, el porcentaje más alto fue el de ${GRUPOS_EDAD[falso]}.`, error: `el más alto de 2026 fue el de ${GRUPOS_EDAD[top]}, con ${ahora[top]} %.` },
          { text: `El grupo de ${GRUPOS_EDAD[baja]} bajó porque perdió el interés.`, error: 'la tabla muestra que bajó, pero no dice por qué.' },
        ],
        steps: ['Compara las dos columnas, fila por fila.', `Solo baja ${GRUPOS_EDAD[baja]}: de ${antes[baja]} % a ${ahora[baja]} %.`, 'Una tabla de porcentajes muestra qué pasó, no la causa.'],
      }
    },
  },
]
