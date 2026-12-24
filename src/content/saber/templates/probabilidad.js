/** Plantillas de probabilidad al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { decimal, fraction, percent, pick, range, shuffled, units } from './helpers.js'

export const PROBABILIDAD = [
  {
    // Tabla de doble entrada: el total correcto es el del grupo que ya se conoce.
    id: 'dado-el-grupo',
    competencia: 'Interpretación y representación',
    build(rng) {
      const [dayPass, dayFail, nightPass, nightFail] = [range(rng, 50, 90), range(rng, 10, 30), range(rng, 25, 60), range(rng, 8, 35)]
      const night = nightPass + nightFail
      const all = dayPass + dayFail + night
      return {
        context: {
          title: 'Resultados de un examen',
          body: 'La tabla muestra cuántos estudiantes aprobaron y reprobaron en cada jornada.',
          table: { headers: ['Jornada', 'Aprobaron', 'Reprobaron'], rows: [['Diurna', String(dayPass), String(dayFail)], ['Nocturna', String(nightPass), String(nightFail)]] },
        },
        prompt: 'Se elige al azar un estudiante de la jornada nocturna. ¿Cuál es la probabilidad de que haya reprobado?',
        correct: fraction(nightFail, night),
        wrong: [
          { text: fraction(nightFail, all), error: 'dividiste entre todos; ya se sabe que es de la nocturna.' },
          { text: fraction(nightFail, nightFail + dayFail), error: 'esa es la probabilidad de ser nocturno sabiendo que reprobó.' },
          { text: fraction(nightPass, night), error: 'esa es la probabilidad de que haya aprobado.' },
        ],
        steps: [`Casos posibles: los ${night} de la nocturna.`, `Favorables: los ${nightFail} que reprobaron. Probabilidad: ${fraction(nightFail, night)}.`],
      }
    },
  },
  {
    // Comparar proporciones, no cantidades.
    id: 'linea-con-mas-riesgo',
    competencia: 'Argumentación',
    build(rng) {
      const names = shuffled(rng, ['Línea 1', 'Línea 2', 'Línea 3', 'Línea 4'])
      const make = (made, rate) => ({ made, bad: (made * rate) / 100, rate })
      const lines = [
        make(range(rng, 4, 8) * 100, range(rng, 9, 12)),
        make(range(rng, 30, 40) * 100, range(rng, 4, 6)),
        make(range(rng, 60, 80) * 100, range(rng, 1, 2)),
        make(range(rng, 12, 20) * 100, range(rng, 2, 3)),
      ]
      return {
        context: {
          title: 'Control de calidad',
          body: 'La tabla muestra la producción de un día y las piezas defectuosas de cuatro líneas.',
          table: {
            headers: ['Línea', 'Piezas producidas', 'Piezas defectuosas'],
            rows: shuffled(rng, lines.map((l, i) => [names[i], units(l.made), units(l.bad)])),
          },
        },
        prompt: 'Si se toma al azar una pieza de la producción de una sola línea, ¿en cuál es más probable que salga defectuosa?',
        correct: names[0],
        wrong: [
          { text: names[1], error: 'tiene más defectuosas en cantidad, pero sobre una producción mucho mayor.' },
          { text: names[2], error: 'es la que más produce; eso no la hace más riesgosa.' },
          { text: names[3], error: 'su proporción de defectuosas es baja.' },
        ],
        steps: lines.map((l, i) => `${names[i]}: ${units(l.bad)} ÷ ${units(l.made)} = ${percent(l.rate)}.`),
      }
    },
  },
  {
    id: 'dos-sin-devolver',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const win = range(rng, 4, 9)
      const lose = range(rng, 6, 15)
      const n = win + lose
      return {
        context: {
          title: 'Rifa de una feria',
          body: `En una bolsa hay ${n} boletas iguales al tacto: ${win} tienen premio y ${lose} no. Una persona saca dos, una después de la otra, sin devolver la primera.`,
        },
        prompt: '¿Cuál es la probabilidad de que las dos boletas tengan premio?',
        correct: fraction(win * (win - 1), n * (n - 1)),
        wrong: [
          { text: fraction(win * win, n * n), error: 'calculaste como si devolvieras la primera boleta.' },
          { text: fraction(win, n), error: 'esa es la probabilidad de una sola boleta.' },
          { text: fraction(win * (win - 1), n * n), error: 'en la segunda extracción quedan una boleta menos en total.' },
        ],
        steps: [`Primera con premio: ${win}/${n}.`, `Segunda, quedando ${win - 1} premios en ${n - 1} boletas: ${win - 1}/${n - 1}.`, `Se multiplican: ${fraction(win * (win - 1), n * (n - 1))}.`],
      }
    },
  },
  {
    id: 'ruleta-sin-memoria',
    competencia: 'Argumentación',
    build(rng) {
      const red = range(rng, 4, 8)
      const black = range(rng, 3, 9)
      const green = pick(rng, [1, 2])
      const n = red + black + green
      const streak = range(rng, 4, 7)
      const share = percent((black / n) * 100)
      return {
        context: {
          title: 'Ruleta',
          body: 'Una ruleta está dividida en sectores del mismo tamaño.',
          table: { headers: ['Color', 'Sectores'], rows: [['Rojo', String(red)], ['Negro', String(black)], ['Verde', String(green)]] },
        },
        prompt: `Ha salido rojo ${streak} veces seguidas. Un jugador afirma que ahora es más probable que antes que salga negro. La afirmación es`,
        correct: `incorrecta, pues cada giro es independiente: negro sigue en ${share}.`,
        wrong: [
          { text: 'correcta, pues después de una racha de rojos el negro debe compensar.', error: 'la ruleta no recuerda los giros anteriores.' },
          { text: `incorrecta, pues negro y rojo tienen siempre ${decimal(50)} % cada uno.`, error: 'depende de los sectores de cada color, y hay verdes.' },
          { text: `correcta, pues negro pasa a tener ${black} de ${n - 1} posibilidades.`, error: 'ningún sector se elimina entre un giro y otro.' },
        ],
        steps: [`Sectores: ${n}. Negros: ${black}.`, `Probabilidad de negro en cualquier giro: ${black} ÷ ${n} = ${share}.`],
      }
    },
  },
  {
    id: 'al-menos-una-alarma',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const p = range(rng, 60, 90, 10)
      const q = range(rng, 50, 90, 10)
      const none = ((100 - p) * (100 - q)) / 100
      return {
        context: { title: 'Alarmas de una bodega', body: `Una bodega tiene dos alarmas que funcionan de forma independiente. Ante un incendio, la primera se activa con probabilidad de ${percent(p)} y la segunda, de ${percent(q)}.` },
        prompt: 'Si hay un incendio, ¿cuál es la probabilidad de que se active al menos una de las dos?',
        correct: percent(100 - none),
        wrong: [
          { text: percent((p * q) / 100), error: 'esa es la probabilidad de que se activen las dos.' },
          { text: percent((p + q) / 2), error: 'promediaste las dos probabilidades.' },
          { text: percent(p + q), error: 'sumaste: así cuentas dos veces cuando se activan ambas y pasas de 100 %.' },
        ],
        steps: [`Que ninguna se active: ${percent(100 - p)} de ${percent(100 - q)} = ${percent(none)}.`, `Al menos una: 100 % − ${percent(none)} = ${percent(100 - none)}.`],
      }
    },
  },
]
