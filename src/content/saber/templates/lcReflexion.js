/** Plantillas de Lectura Crítica: reflexión y evaluación (elaboración propia, no son del ICFES). */
import { pick, shuffled } from './helpers.js'

const REFLEXION = 'Reflexiona y evalúa el contenido'

const AFIRMACIONES = [
  { dice: 'Desde que la biblioteca abre los domingos, en el municipio se lee más.', apoya: 'Los préstamos aumentaron, sobre todo entre personas que solo pueden ir los domingos.', debilita: 'Los préstamos empezaron a aumentar seis meses antes de abrir los domingos.', nada: ['La biblioteca tiene más de veinte mil libros.', 'El domingo es el día preferido para descansar.'] },
  { dice: 'El nuevo semáforo redujo los accidentes del cruce.', apoya: 'En cruces parecidos que siguen sin semáforo, los accidentes no bajaron.', debilita: 'El mismo mes cerraron la vía y casi no pasan carros por el cruce.', nada: ['El semáforo costó menos de lo previsto.', 'El cruce queda cerca de un colegio.'] },
  { dice: 'Escuchar música ayuda a los estudiantes a resolver ejercicios.', apoya: 'El mismo grupo, con ejercicios parecidos, acertó más con música que en silencio.', debilita: 'El grupo que escuchó música tuvo el doble de tiempo que el otro.', nada: ['La mayoría de los estudiantes prefiere el vallenato.', 'Los audífonos son cada vez más baratos.'] },
  { dice: 'El café de la región es hoy mejor que el de hace diez años.', apoya: 'Catadores que no sabían qué probaban le dieron mejor puntaje al café actual.', debilita: 'Quienes lo calificaron como mejor son los mismos que lo venden.', nada: ['La región exporta café a doce países.', 'El café llegó a la región hace dos siglos.'] },
  { dice: 'La aplicación enseña inglés mejor que un curso presencial.', apoya: 'Entre personas del mismo nivel, repartidas al azar, aprendieron más las que usaron la aplicación.', debilita: 'Quienes usaron la aplicación ya habían vivido en un país de habla inglesa.', nada: ['La aplicación tiene millones de descargas.', 'El curso se dicta por las noches.'] },
  { dice: 'Los árboles que se plantaron bajaron la temperatura del barrio.', apoya: 'En los barrios vecinos, donde no se plantó nada, la temperatura no cambió.', debilita: 'La temperatura bajó lo mismo en toda la ciudad, también donde no se plantó nada.', nada: ['Los árboles son de una especie nativa.', 'Los vecinos participaron en la siembra.'] },
  { dice: 'El desayuno gratuito redujo las ausencias en la escuela.', apoya: 'Las ausencias volvieron a subir las semanas en que no hubo desayuno.', debilita: 'El mismo mes empezó a funcionar el bus que recoge a los alumnos.', nada: ['El desayuno incluye fruta y leche.', 'La escuela fue fundada hace cuarenta años.'] },
]

const SUPUESTOS = [
  { arg: (n) => `${n} estudió en el exterior; por lo tanto, será la mejor persona para dirigir el colegio.`, ok: 'Estudiar en el exterior prepara para dirigir un colegio.', dicho: (n) => `${n} estudió en el exterior.`, exagera: 'Nadie que haya estudiado en el país puede dirigir un colegio.', fuera: (n) => `${n} quiere cambiar de trabajo.` },
  { arg: (n) => `${n} no habló en toda la reunión; por lo tanto, está de acuerdo con la propuesta.`, ok: 'Quien no habla está de acuerdo.', dicho: (n) => `${n} no habló en la reunión.`, exagera: 'Las personas nunca dicen lo que piensan.', fuera: (n) => `${n} llegó tarde a la reunión.` },
  { arg: (n) => `El libro de ${n} es el más vendido del año; por lo tanto, es el mejor escrito.`, ok: 'Lo que más se vende es lo de mejor calidad.', dicho: (n) => `El libro de ${n} es el más vendido.`, exagera: 'Ningún libro que venda poco merece leerse.', fuera: (n) => `${n} piensa escribir otro libro.` },
  { arg: (n) => `${n} tiene ochenta años; por lo tanto, no va a poder usar la aplicación del banco.`, ok: 'Las personas mayores no pueden aprender a usar tecnología.', dicho: (n) => `${n} tiene ochenta años.`, exagera: 'Los bancos solo atienden a personas jóvenes.', fuera: (n) => `${n} prefiere pagar en efectivo.` },
  { arg: (n) => `En el pueblo de ${n} siempre se ha sembrado así; por lo tanto, esa es la forma correcta de sembrar.`, ok: 'Lo que se ha hecho por costumbre es lo correcto.', dicho: () => 'En ese pueblo siempre se ha sembrado igual.', exagera: 'Toda técnica nueva fracasa.', fuera: (n) => `${n} tiene una finca en ese pueblo.` },
  { arg: (n) => `${n} es famosa y recomienda esta crema; por lo tanto, la crema funciona.`, ok: 'Lo que recomienda una persona famosa es efectivo.', dicho: (n) => `${n} recomienda la crema.`, exagera: 'Las personas famosas nunca se equivocan en nada.', fuera: (n) => `${n} usa varias cremas a la vez.` },
]
const NOMBRES = ['Elena', 'Patricia', 'Marina', 'Sonia', 'Beatriz', 'Adriana']

export const VALIDEZ = [
  {
    id: 'que-la-apoya-o-la-debilita',
    competencia: REFLEXION,
    build(rng) {
      const a = pick(rng, AFIRMACIONES)
      const caso = pick(rng, ['apoya', 'debilita'])
      const otro = caso === 'apoya' ? 'debilita' : 'apoya'
      return {
        context: { body: `Una persona afirma: «${a.dice}»` },
        prompt: caso === 'apoya' ? '¿Qué información APOYA mejor esa afirmación?' : '¿Qué información DEBILITA esa afirmación?',
        correct: a[caso],
        wrong: [
          { text: a[otro], error: caso === 'apoya' ? 'hace lo contrario: ofrece otra explicación del resultado.' : 'hace lo contrario: la refuerza, porque descarta otras explicaciones.' },
          ...a.nada.map((text) => ({ text, error: 'puede ser cierto, pero no cambia nada sobre la afirmación.' })),
        ],
        steps: ['Pregúntate: si este dato es cierto, ¿la afirmación queda más firme, más dudosa o igual?', caso === 'apoya' ? 'Queda más firme cuando el dato descarta otra explicación posible.' : 'Queda dudosa cuando aparece otra explicación o la comparación no es justa.'],
      }
    },
  },
  {
    id: 'lo-que-se-da-por-hecho',
    competencia: REFLEXION,
    build(rng) {
      const s = pick(rng, SUPUESTOS)
      const n = pick(rng, NOMBRES)
      return {
        context: { body: s.arg(n) },
        prompt: '¿Qué da por hecho este argumento, sin decirlo?',
        correct: s.ok,
        wrong: [
          { text: s.dicho(n), error: 'eso sí lo dice el argumento: no es un supuesto.' },
          { text: s.exagera, error: 'va más lejos de lo que el argumento necesita.' },
          { text: s.fuera(n), error: 'no se menciona ni hace falta para llegar a la conclusión.' },
        ],
        steps: ['El supuesto es el puente que falta entre el dato y la conclusión («por lo tanto»).', `Sin aceptar que «${s.ok.replace(/\.$/, '').replace(/^./, (l) => l.toLowerCase())}», la conclusión no se sostiene.`],
      }
    },
  },
]

const RECURSOS = {
  ironia: { nombre: 'Ironía', def: 'dice lo contrario de lo que piensa para criticar' },
  metafora: { nombre: 'Metáfora', def: 'llama a una cosa con el nombre de otra a la que se parece' },
  comparacion: { nombre: 'Comparación', def: 'une dos cosas con «como» o «parece»' },
  hiperbole: { nombre: 'Exageración', def: 'aumenta la realidad más allá de lo posible' },
  retorica: { nombre: 'Pregunta retórica', def: 'pregunta sin esperar respuesta, para hacer pensar' },
  personificacion: { nombre: 'Personificación', def: 'atribuye acciones o sentimientos humanos a algo que no es humano' },
}
const FRASES = [
  { r: 'ironia', texto: 'Tres horas de fila para entregar un papel: qué maravilla de servicio, dan ganas de volver mañana.' },
  { r: 'ironia', texto: 'El concejal faltó a todas las sesiones. Sin duda, un ejemplo de compromiso con su pueblo.' },
  { r: 'ironia', texto: 'La obra debía durar tres meses y lleva seis años. Felicitaciones al contratista por su puntualidad.' },
  { r: 'metafora', texto: 'La biblioteca era un faro en aquel barrio sin luz.' },
  { r: 'metafora', texto: 'Sus palabras fueron el candado que cerró la discusión.' },
  { r: 'comparacion', texto: 'La noticia cayó en el pueblo como una piedra en un pozo.' },
  { r: 'comparacion', texto: 'Aquel discurso, largo y seco, parecía un camino sin árboles.' },
  { r: 'hiperbole', texto: 'Te he explicado esta fórmula un millón de veces.' },
  { r: 'hiperbole', texto: 'La fila del banco daba tres vueltas a la Tierra.' },
  { r: 'retorica', texto: 'Se talaron mil árboles para construir un parqueadero. ¿De verdad alguien cree que eso es progreso?' },
  { r: 'retorica', texto: 'Si el agua no llega a la escuela, ¿de qué sirve estrenar un estadio?' },
  { r: 'personificacion', texto: 'El río, cansado de tanta basura, decidió devolverla a las calles.' },
  { r: 'personificacion', texto: 'La vieja casa suspiraba cada vez que alguien abría la puerta.' },
]
// Se parecen de verdad: no se ofrecen juntas.
const PARECIDOS = { metafora: ['personificacion', 'comparacion'], personificacion: ['metafora', 'hiperbole'], comparacion: ['metafora', 'hiperbole'], hiperbole: ['metafora', 'personificacion'], ironia: ['hiperbole'], retorica: ['ironia'] }

const EFECTOS = [
  { texto: 'La sequía dejó sin agua a 40 veredas. Doña Carmen, de 71 años, camina dos horas con un balde para poder cocinar.', recurso: 'el caso de doña Carmen', ok: 'hacer visible en una persona lo que significa la cifra.', mal: ['demostrar que todas las veredas tienen el mismo problema.', 'criticar a doña Carmen por caminar tanto.', 'explicar las causas de la sequía.'], por: ['un solo caso no demuestra lo que pasa en todas.', 'el texto no la critica.', 'el texto no habla de las causas.'] },
  { texto: '«El puente es seguro», dijo el alcalde mientras lo cruzaba en helicóptero.', recurso: 'el dato del helicóptero', ok: 'poner en duda lo que afirma el alcalde.', mal: ['informar cómo viajan los alcaldes.', 'respaldar la seguridad del puente.', 'mostrar que el puente es muy largo.'], por: ['ese no es el tema: importa el contraste con lo que dice.', 'produce el efecto contrario.', 'el texto no habla del tamaño.'] },
  { texto: 'Primero cerraron la panadería. Después, la droguería. Luego, la escuela. Hoy en la calle solo queda un perro.', recurso: 'la enumeración de cierres', ok: 'transmitir cómo se fue quedando solo el pueblo.', mal: ['recomendar dónde abrir un negocio.', 'explicar por qué quebró cada local.', 'demostrar que la escuela fue la primera en cerrar.'], por: ['el texto no aconseja nada.', 'no se dan razones de los cierres.', 'la escuela fue la tercera.'] },
  { texto: 'Según el Instituto de Aguas, el río perdió la mitad de su caudal en veinte años. No es una impresión de los pescadores.', recurso: 'la mención del Instituto de Aguas', ok: 'respaldar la afirmación con una fuente reconocida.', mal: ['burlarse de los pescadores.', 'cambiar de tema.', 'mostrar que el autor trabaja en el Instituto.'], por: ['al contrario: confirma lo que ellos percibían.', 'el dato es sobre el mismo río.', 'el texto no dice quién es el autor.'] },
  { texto: 'Usted, que hoy botó media bolsa de pan, ayudó a llenar el basurero que tanto le molesta.', recurso: 'dirigirse al lector como «usted»', ok: 'hacer que el lector se sienta responsable del problema.', mal: ['agradecerle al lector su ayuda.', 'contar una anécdota del autor.', 'dar instrucciones para reciclar.'], por: ['«ayudó» no es aquí un elogio, sino un reproche.', 'habla del lector, no de sí mismo.', 'no explica cómo hacerlo.'] },
]

export const ESTRATEGIAS = [
  {
    id: 'que-recurso-usa',
    competencia: REFLEXION,
    build(rng) {
      const f = pick(rng, FRASES)
      const otros = shuffled(rng, Object.keys(RECURSOS).filter((r) => r !== f.r && !PARECIDOS[f.r].includes(r))).slice(0, 3)
      return {
        context: { body: f.texto },
        prompt: '¿Qué recurso usa el autor?',
        correct: RECURSOS[f.r].nombre,
        wrong: otros.map((r) => ({ text: RECURSOS[r].nombre, error: `con ese recurso el autor ${RECURSOS[r].def}, y aquí no ocurre.` })),
        steps: [`${RECURSOS[f.r].nombre}: el autor ${RECURSOS[f.r].def}.`, 'Antes de poner el nombre, pregúntate qué está haciendo el autor con el lenguaje.'],
      }
    },
  },
  {
    id: 'para-que-lo-usa',
    competencia: REFLEXION,
    build(rng) {
      const e = pick(rng, EFECTOS)
      return {
        context: { body: e.texto },
        prompt: `En el texto, ${e.recurso} sirve para`,
        correct: e.ok,
        wrong: e.mal.map((text, i) => ({ text, error: e.por[i] })),
        steps: [`Prueba a quitar ${e.recurso}: ¿qué pierde el texto?`, `Pierde justo eso: ${e.ok}`],
      }
    },
  },
]

const RELACIONES = {
  contradice: 'Lo contradice.',
  ejemplo: 'Lo respalda con un caso concreto.',
  matiza: 'Lo acepta, pero con una condición.',
  causa: 'Explica por qué ocurre lo que dice.',
}
const RELACION_ERROR = {
  contradice: 'el texto 2 no niega lo que dice el texto 1.',
  ejemplo: 'no presenta un caso concreto que confirme el texto 1.',
  matiza: 'no pone ninguna condición.',
  causa: 'no explica las causas.',
}
const PAREJAS = [
  { uno: 'Los jóvenes leen hoy más que sus abuelos.', contradice: 'Las encuestas muestran que cada generación lee menos que la anterior.', ejemplo: 'Valentina, de 17 años, lee en su teléfono dos novelas al mes; su abuela leyó dos en toda la vida.', matiza: 'Es cierto que leen más, siempre que contemos como lectura los mensajes y las redes.', causa: 'Cuando los abuelos eran jóvenes, los libros eran caros y las escuelas, escasas; hoy un texto cabe en el bolsillo.' },
  { uno: 'La bicicleta es la mejor forma de moverse en la ciudad.', contradice: 'Moverse en bicicleta es la peor opción: es lento, peligroso y agotador.', ejemplo: 'Andrés tardaba una hora en bus hasta su trabajo; en bicicleta tarda veinticinco minutos.', matiza: 'La bicicleta es la mejor opción si la ciudad tiene ciclorrutas seguras.', causa: 'La bicicleta no espera semáforos en una fila de carros ni necesita buscar parqueadero: por eso gana en los trayectos cortos.' },
  { uno: 'En los pueblos la gente vive más tranquila que en las grandes ciudades.', contradice: 'La tranquilidad de los pueblos es un mito: allí hay más preocupaciones que en la ciudad.', ejemplo: 'Desde que Julia se mudó a Manaure duerme ocho horas y ya no toma pastillas para los nervios.', matiza: 'En los pueblos se vive más tranquilo, a condición de tener un trabajo cerca.', causa: 'En un pueblo las distancias son cortas y los vecinos se conocen: eso reduce las prisas y la desconfianza.' },
  { uno: 'Aprender música mejora la disciplina de los niños.', contradice: 'Estudiar un instrumento no cambia en nada la disciplina de un niño.', ejemplo: 'Tomás, que no terminaba una tarea, ensaya acordeón una hora diaria y ahora también cumple en el colegio.', matiza: 'La música mejora la disciplina solo cuando es el niño quien la elige.', causa: 'Un instrumento obliga a repetir, a esperar y a corregir el error: de ahí nace la disciplina.' },
  { uno: 'Los mercados campesinos benefician a la ciudad.', contradice: 'Los mercados campesinos solo le traen problemas a la ciudad.', ejemplo: 'En el barrio Sicarare, el mercado del sábado vende la yuca a la mitad del precio de las tiendas.', matiza: 'Los mercados campesinos benefician a la ciudad, siempre que se controle la higiene.', causa: 'Al no haber intermediarios, el campesino gana más y el comprador paga menos.' },
]

export const RELACION = [
  {
    id: 'como-se-relacionan',
    competencia: REFLEXION,
    build(rng) {
      const p = pick(rng, PAREJAS)
      const rel = pick(rng, Object.keys(RELACIONES))
      return {
        context: { body: `TEXTO 1\n${p.uno}\n\nTEXTO 2\n${p[rel]}` },
        prompt: '¿Qué hace el texto 2 con lo que afirma el texto 1?',
        correct: RELACIONES[rel],
        wrong: Object.keys(RELACIONES).filter((k) => k !== rel).map((k) => ({ text: RELACIONES[k], error: RELACION_ERROR[k] })),
        steps: ['Resume cada texto en una frase y compáralas.', { contradice: 'El texto 2 sostiene lo contrario.', ejemplo: 'El texto 2 cuenta el caso de una persona o un lugar que lo confirma.', matiza: 'Fíjate en «si», «siempre que», «solo cuando» o «a condición de»: acepta la idea y le pone un límite.', causa: 'El texto 2 no repite la idea: dice de dónde viene.' }[rel]],
      }
    },
  },
]

const INTENCIONES = {
  informar: 'Informar sobre un hecho.',
  convencer: 'Convencer al lector de hacer algo.',
  explicar: 'Explicar cómo se hace algo.',
  criticar: 'Criticar una situación.',
}
const INTENCION_ERROR = {
  informar: 'no se limita a contar un hecho.',
  convencer: 'no le pide al lector que haga nada.',
  explicar: 'no da pasos para hacer algo.',
  criticar: 'no señala nada como malo o injusto.',
}
const TEMAS = [
  { informar: 'El sábado se plantaron 300 árboles en la ribera del río Guatapurí. Participaron 120 voluntarios de seis colegios.', convencer: 'Un árbol tarda diez años en dar sombra. Venga el sábado a la ribera y plante hoy el que refrescará a sus nietos.', explicar: 'Abra un hueco del doble del tamaño de la raíz, ponga el árbol recto, cubra con tierra y riegue sin encharcar.', criticar: 'Cada año se anuncian miles de árboles y cada año se secan por falta de riego. Se plantan fotos, no bosques.' },
  { informar: 'La biblioteca municipal abrirá los domingos desde marzo. El horario será de 9 a. m. a 1 p. m.', convencer: 'El domingo ya tiene dónde llevar a sus hijos sin gastar un peso. Acérquese a la biblioteca y saque su carné.', explicar: 'Para sacar el carné, llene el formulario, preséntelo con su documento y espere a que activen su cuenta.', criticar: 'La biblioteca abre cuando la gente trabaja y cierra cuando la gente descansa. Así, sus libros son solo un adorno.' },
  { informar: 'El consumo de agua de la ciudad bajó 12 % en un año, según la empresa de acueducto.', convencer: 'Cierre la llave mientras se cepilla. Son doce litros cada vez: hágalo hoy y enséñeselo a su familia.', explicar: 'Para detectar una fuga, cierre todas las llaves, anote el número del medidor y mírelo de nuevo una hora después.', criticar: 'Nos piden bañarnos en tres minutos mientras un tubo roto lleva dos meses inundando la avenida.' },
  { informar: 'El festival de cometas reunió ayer a 2.000 personas en el parque. Ganó la categoría infantil una niña de nueve años.', convencer: 'Deje el teléfono en la casa este domingo. Haga una cometa con su hijo y vengan al parque: el viento es gratis.', explicar: 'Cruce dos varillas, átelas en el centro, pegue el papel por los bordes y ponga una cola de tela para darle equilibrio.', criticar: 'El festival fue de cometas, pero los cables sin recoger convirtieron el parque en una trampa. Nadie pensó en los niños.' },
]

export const INTENCION = [
  {
    id: 'que-busca-el-texto',
    competencia: REFLEXION,
    build(rng) {
      const tema = pick(rng, TEMAS)
      const i = pick(rng, Object.keys(INTENCIONES))
      return {
        context: { body: tema[i] },
        prompt: '¿Cuál es la intención principal del texto?',
        correct: INTENCIONES[i],
        wrong: Object.keys(INTENCIONES).filter((k) => k !== i).map((k) => ({ text: INTENCIONES[k], error: INTENCION_ERROR[k] })),
        steps: ['No mires el tema, sino los verbos y el tono.', { informar: 'Da datos (qué, cuándo, cuántos) sin opinar ni pedir nada.', convencer: 'Le habla al lector y le pide que haga algo.', explicar: 'Ordena los pasos para lograr un resultado.', criticar: 'Muestra un contraste para señalar que algo está mal.' }[i]],
      }
    },
  },
]
