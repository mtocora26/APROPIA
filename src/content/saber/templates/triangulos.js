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
]
