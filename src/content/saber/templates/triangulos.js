/** Plantillas de triángulos al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { figure, label, line } from './figures.js'
import { decimal, pick, range, shuffled, units } from './helpers.js'

const money = (v) => `$${units(v)}`

export const TRIANGULOS = [
  {
    id: 'cables-de-un-poste',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const [base, height, diagonal] = pick(rng, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]])
      const cables = range(rng, 3, 4)
      const price = range(rng, 4, 9) * 1000
      const total = cables * (diagonal + 1)
      const image = figure('Poste vertical sostenido por un cable inclinado', [line(80, 30, 80, 180, '#111', 4), line(40, 180, 290, 180), line(80, 30, 250, 180), label(62, 110, `${height} m`), label(165, 198, `${base} m`), label(185, 95, 'cable')], 205)
      return {
        context: { title: 'Instalación de un poste', body: `Un poste vertical se asegura con ${cables} cables iguales. Cada uno va desde la punta, a ${height} m de altura, hasta un anclaje en el piso a ${base} m de la base, y necesita 1 m adicional para los amarres. El metro de cable cuesta ${money(price)}.`, image },
        prompt: '¿Cuánto cuesta el cable?',
        correct: money(total * price),
        wrong: [
          { text: money(cables * diagonal * price), error: 'olvidaste el metro de amarre de cada cable.' },
          { text: money(cables * (base + height + 1) * price), error: 'sumaste los catetos: el cable es la hipotenusa.' },
          { text: money((diagonal + 1) * price), error: 'calculaste un solo cable.' },
        ],
        steps: [`Cada tramo: √(${base}² + ${height}²) = ${diagonal} m, más 1 m.`, `${cables} × ${diagonal + 1} = ${total} m.`, `${total} × ${money(price)} = ${money(total * price)}.`],
      }
    },
  },
  {
    id: 'sombras',
    competencia: 'Interpretación y representación',
    build(rng) {
      const person = pick(rng, [160, 170, 180])
      const shadow = pick(rng, [80, 120, 200, 240])
      const times = range(rng, 6, 15)
      const building = (person * times) / 100
      const long = (shadow * times) / 100
      const image = figure('Una persona y un edificio con sus sombras', [line(20, 180, 300, 180), line(60, 130, 60, 180, '#111', 4), line(60, 130, 100, 180), line(180, 40, 180, 180, '#111', 6), line(180, 40, 292, 180), label(60, 122, 'persona'), label(180, 30, 'edificio')], 200)
      return {
        context: { title: 'Altura de un edificio', body: `A la misma hora, una persona de ${person} cm proyecta una sombra de ${shadow} cm y un edificio proyecta una sombra de ${decimal(long)} m.`, image },
        prompt: '¿Cuál es la altura del edificio?',
        correct: `${decimal(building)} m`,
        wrong: [
          { text: `${decimal((long * shadow) / person)} m`, error: 'invertiste la proporción entre altura y sombra.' },
          { text: `${decimal(long + (person - shadow) / 100)} m`, error: 'sumaste la diferencia: las figuras semejantes guardan proporción, no diferencia.' },
          { text: `${decimal(long)} m`, error: 'esa es la longitud de la sombra.' },
        ],
        steps: [`La sombra del edificio es ${times} veces la de la persona.`, `Su altura también: ${times} × ${person} cm = ${decimal(building)} m.`],
      }
    },
  },
  {
    id: 'que-varillas-sirven',
    competencia: 'Argumentación',
    build(rng) {
      const k = range(rng, 2, 9)
      const valid = [3 + k, 4 + k, 5 + k]
      const flat = [k, k + 3, 2 * k + 3]
      const short = (extra) => [k + extra, k + extra + 1, 2 * (k + extra) + 1 + range(rng, 1, 4)]
      const sets = [valid, flat, short(1), short(3)]
      const names = shuffled(rng, ['Juego 1', 'Juego 2', 'Juego 3', 'Juego 4'])
      return {
        context: { title: 'Armado de un marco triangular', body: 'Se tienen cuatro juegos de tres varillas. Las varillas se unen por sus extremos, sin cortarlas ni doblarlas.', table: { headers: ['Juego', 'Varilla 1 (cm)', 'Varilla 2 (cm)', 'Varilla 3 (cm)'], rows: shuffled(rng, sets.map((s, i) => [names[i], ...shuffled(rng, s).map(String)])) } },
        prompt: '¿Con cuál juego se puede armar un triángulo?',
        correct: names[0],
        wrong: [
          { text: names[1], error: 'las dos cortas suman exactamente la larga: quedan en línea recta.' },
          { text: names[2], error: 'las dos cortas no alcanzan a la más larga.' },
          { text: names[3], error: 'las dos cortas no alcanzan a la más larga.' },
        ],
        steps: sets.map((s, i) => {
          const [a, b, c] = s.slice().sort((x, y) => x - y)
          return `${names[i]}: ${a} + ${b} = ${a + b} ${a + b > c ? '>' : '≤'} ${c}.`
        }),
      }
    },
  },
  {
    id: 'escalera-y-ventana',
    competencia: 'Argumentación',
    build(rng) {
      const [ladder, base, height] = pick(rng, [[5, 3, 4], [10, 6, 8], [13, 5, 12], [15, 9, 12], [17, 8, 15]])
      const window = height + 0.5
      return {
        context: { title: 'Trabajo en una fachada', body: `Una escalera de ${ladder} m se apoya en una pared vertical, con su base en el piso horizontal a ${base} m de la pared. La ventana que se quiere alcanzar está a ${decimal(window)} m de altura.` },
        prompt: `Un operario afirma que la escalera alcanza la ventana, porque ${ladder} m es más que ${decimal(window)} m. La afirmación es`,
        correct: `incorrecta: la escalera llega a ${height} m y le faltan 0,5 m.`,
        wrong: [
          { text: `correcta: la escalera mide ${decimal(ladder - window)} m más que la altura de la ventana.`, error: 'inclinada, la escalera sube menos de lo que mide.' },
          { text: `incorrecta: la escalera llega a ${ladder - base} m y le faltan ${decimal(window - (ladder - base))} m.`, error: 'restaste los lados: en un triángulo rectángulo se restan los cuadrados.' },
          { text: `correcta: la escalera llega a ${ladder + base} m de altura.`, error: 'la altura no puede ser mayor que la escalera.' },
        ],
        steps: [`Altura: √(${ladder}² − ${base}²) = ${height} m.`, `${height} m es menos que ${decimal(window)} m.`],
      }
    },
  },
  {
    id: 'tercer-lado-posible',
    competencia: 'Interpretación y representación',
    build(rng) {
      const a = range(rng, 4, 9)
      const b = a + range(rng, 3, 7)
      const third = range(rng, b - a + 1, a + b - 1)
      return {
        context: { title: 'Huerta triangular', body: `Se quiere cercar una huerta en forma de triángulo. Ya están puestos dos de sus lados, de ${a} m y ${b} m.` },
        prompt: '¿Cuál de estas medidas puede tener el tercer lado?',
        correct: `${third} m`,
        wrong: [
          { text: `${a + b} m`, error: 'con la suma exacta los lados quedan en línea recta.' },
          { text: `${b - a} m`, error: 'con la diferencia exacta tampoco se forma el triángulo.' },
          { text: `${a + b + range(rng, 1, 4)} m`, error: 'los otros dos lados juntos no alcanzan a cerrarlo.' },
        ],
        steps: [`El tercer lado debe ser mayor que ${b} − ${a} = ${b - a} m y menor que ${a} + ${b} = ${a + b} m.`, `${third} m cumple.`],
      }
    },
  },
]
