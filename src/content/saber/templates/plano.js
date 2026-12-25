/** Plantillas de plano cartesiano y orientación al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { dot, figure, label, line } from './figures.js'
import { pick, range, shuffled, units } from './helpers.js'

const grid = [...Array.from({ length: 11 }, (_, i) => line(40 + i * 24, 20, 40 + i * 24, 260, '#ddd', 1)), ...Array.from({ length: 11 }, (_, i) => line(40, 20 + i * 24, 280, 20 + i * 24, '#ddd', 1))]
const axes = [line(40, 260, 290, 260), line(40, 260, 40, 12), ...[0, 2, 4, 6, 8, 10].flatMap((v) => [label(40 + v * 24, 277, v), label(26, 265 - v * 24, v)])]
const point = (name, [x, y]) => [dot(40 + x * 24, 260 - y * 24), label(48 + x * 24, 253 - y * 24, name, 'start')]

export const PLANO = [
  {
    id: 'estacion-mas-cerca-caminando',
    competencia: 'Interpretación y representación',
    build(rng) {
      const names = shuffled(rng, ['P', 'Q', 'R', 'S'])
      const home = [range(rng, 3, 4), range(rng, 3, 4)]
      // La primera se camina menos; la segunda está más cerca en línea recta.
      const offsets = shuffled(rng, [[[5, 0], [3, 3]], [[0, 5], [3, 3]]])[0]
      const places = [offsets[0], offsets[1], [4, 4], [6, 2]].map(([dx, dy]) => [home[0] + dx, home[1] + dy])
      const walk = ([x, y]) => Math.abs(x - home[0]) + Math.abs(y - home[1])
      const image = figure('Cuadrícula con una casa y cuatro estaciones', [...grid, ...axes, ...point('Casa', home), ...places.flatMap((p, i) => point(names[i], p))], 290)
      return {
        context: { title: 'Estaciones de bicicleta', body: `En el mapa cada unidad es una cuadra y solo se puede caminar siguiendo las calles de la cuadrícula. La casa está en (${home[0]}; ${home[1]}).`, image, table: { headers: ['Estación', 'x', 'y'], rows: shuffled(rng, places.map((p, i) => [names[i], String(p[0]), String(p[1])])) } },
        prompt: '¿A qué estación se llega caminando menos cuadras?',
        correct: names[0],
        wrong: [
          { text: names[1], error: 'está más cerca en línea recta, pero por las calles se camina más.' },
          { text: names[2], error: 'suma más cuadras entre lo horizontal y lo vertical.' },
          { text: names[3], error: 'suma más cuadras entre lo horizontal y lo vertical.' },
        ],
        steps: places.map((p, i) => `${names[i]}: ${walk(p)} cuadras.`),
      }
    },
  },
  {
    id: 'distancia-en-linea-recta',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const [dx, dy, d] = pick(rng, [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]])
      const scale = range(rng, 2, 9) * 100
      const from = [range(rng, 0, 10 - dx), range(rng, 0, 10 - dy)]
      const to = [from[0] + dx, from[1] + dy]
      const image = figure('Dos puntos en un plano cartesiano', [...grid, ...axes, ...point('A', from), ...point('B', to)], 290)
      return {
        context: { title: 'Cable entre dos antenas', body: `La antena A está en (${from[0]}; ${from[1]}) y la antena B en (${to[0]}; ${to[1]}). Cada unidad del plano equivale a ${scale} metros. El cable va en línea recta.`, image },
        prompt: '¿Cuántos metros de cable se necesitan?',
        correct: units(d * scale),
        wrong: [
          { text: units((dx + dy) * scale), error: 'sumaste lo horizontal y lo vertical: el cable va en diagonal.' },
          { text: units(d), error: 'no convertiste las unidades del plano a metros.' },
          { text: units(Math.max(dx, dy) * scale), error: 'tomaste solo la diferencia más grande.' },
        ],
        steps: [`Diferencias: ${dx} y ${dy}.`, `Distancia: √(${dx}² + ${dy}²) = ${d} unidades = ${units(d * scale)} m.`],
      }
    },
  },
  {
    id: 'rumbo-final',
    competencia: 'Argumentación',
    build(rng) {
      const start = pick(rng, [30, 60, 120, 150, 210, 240])
      const right = pick(rng, [90, 135, 180])
      const left = pick(rng, [30, 45, 60])
      const wrap = (v) => ((v % 360) + 360) % 360
      const end = wrap(start + right - left)
      const others = [wrap(start - right + left), wrap(start + right + left), wrap(end + 180)]
      // Con un giro de 180° dos errores coinciden: se cambia uno por olvidar el segundo giro.
      if (new Set([end, ...others]).size < 4) others[0] = wrap(start + right)
      return {
        context: { title: 'Ruta de un dron', body: 'El rumbo se mide desde el norte en el sentido de las manecillas del reloj: el norte es 0°, el este 90°, el sur 180° y el oeste 270°.' },
        prompt: `Un dron vuela con rumbo ${start}°, gira ${right}° a la derecha y luego ${left}° a la izquierda. ¿Cuál es su rumbo final?`,
        correct: `${end}°`,
        wrong: [
          { text: `${others[0]}°`, error: 'revisa el sentido y que hayas aplicado los dos giros.' },
          { text: `${others[1]}°`, error: 'sumaste los dos giros; el de la izquierda resta.' },
          { text: `${others[2]}°`, error: 'ese es el rumbo opuesto.' },
        ],
        steps: [`Derecha suma: ${start} + ${right} = ${start + right}.`, `Izquierda resta: ${start + right} − ${left} = ${start + right - left}.`, `Rumbo: ${end}°.`],
      }
    },
  },
  {
    id: 'cerca-de-un-lote',
    competencia: 'Interpretación y representación',
    build(rng) {
      const [dx, dy] = [range(rng, 5, 8), range(rng, 3, 4)]
      const [x, y] = [range(rng, 1, 2), range(rng, 1, 5)]
      const scale = range(rng, 5, 12)
      const corners = [[x, y], [x + dx, y], [x, y + dy]]
      const image = figure('Tres esquinas de un lote rectangular en un plano', [...grid, ...axes, ...corners.flatMap((p, i) => point(['A', 'B', 'C'][i], p))], 290)
      const at = ([px, py]) => `(${px}; ${py})`
      return {
        context: { title: 'Cercado de un lote', body: `Un lote rectangular tiene tres de sus esquinas en A ${at(corners[0])}, B ${at(corners[1])} y C ${at(corners[2])}. Cada unidad del plano equivale a ${scale} metros.`, image },
        prompt: '¿Cuántos metros de cerca se necesitan para rodear todo el lote?',
        correct: units(2 * (dx + dy) * scale),
        wrong: [
          { text: units((dx + dy) * scale), error: 'contaste solo dos de los cuatro lados.' },
          { text: units(dx * dy * scale * scale), error: 'calculaste el área.' },
          { text: units(2 * (dx + dy)), error: 'no convertiste las unidades del plano a metros.' },
        ],
        steps: [`Lados: ${dx} y ${dy} unidades, es decir ${dx * scale} m y ${dy * scale} m.`, `Perímetro: 2 × (${dx * scale} + ${dy * scale}) = ${units(2 * (dx + dy) * scale)} m.`],
      }
    },
  },
  {
    id: 'calle-paralela',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const [dx, dy] = pick(rng, [[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]])
      const a = [range(rng, 0, 3), range(rng, 0, 3)]
      const b = [a[0] + dx, a[1] + dy]
      const c = [range(rng, 3, 6), range(rng, 4, 6)]
      const at = ([px, py]) => `(${px}; ${py})`
      const move = (mx, my) => at([c[0] + mx, c[1] + my])
      const image = figure('Una calle que pasa por A y B, y un punto C aparte', [...grid, ...axes, line(40 + a[0] * 24, 260 - a[1] * 24, 40 + b[0] * 24, 260 - b[1] * 24), ...point('A', a), ...point('B', b), ...point('C', c)], 290)
      return {
        context: { title: 'Trazado de una calle', body: `Una calle recta pasa por A ${at(a)} y B ${at(b)}. Se construirá otra calle recta, paralela a ella, que pase por C ${at(c)}.`, image },
        prompt: '¿Por cuál de estos puntos pasará la nueva calle?',
        correct: move(dx, dy),
        wrong: [
          { text: move(dy, dx), error: 'intercambiaste el avance horizontal y el vertical.' },
          { text: move(dx, -dy), error: 'esa recta baja cuando la original sube.' },
          { text: move(dy, -dx), error: 'esa dirección es perpendicular a la calle, no paralela.' },
        ],
        steps: [`De A a B se avanza ${dx} en x y ${dy} en y.`, `La paralela repite ese avance desde C: ${move(dx, dy)}.`],
      }
    },
  },
]
