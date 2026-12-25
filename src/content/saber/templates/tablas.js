/** Plantillas de lectura de tablas al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { percent, pick, range, shuffled, units } from './helpers.js'

export const TABLAS = [
  {
    id: 'mayor-crecimiento',
    competencia: 'Argumentación',
    build(rng) {
      const names = shuffled(rng, ['Armenia', 'Pasto', 'Neiva', 'Tunja'])
      const make = (before, rate) => ({ before, after: (before * (100 + rate)) / 100 })
      const list = [
        make(range(rng, 2, 4) * 100, range(rng, 30, 40)),
        make(range(rng, 30, 50) * 100, range(rng, 10, 15)),
        make(range(rng, 6, 9) * 100, range(rng, 20, 25)),
        make(range(rng, 10, 20) * 100, range(rng, 5, 9)),
      ]
      const rise = (l) => percent(((l.after - l.before) / l.before) * 100)
      return {
        context: { title: 'Usuarios de bicicleta pública', body: 'La tabla muestra los usuarios registrados en cuatro ciudades.', table: { headers: ['Ciudad', '2024', '2025'], rows: shuffled(rng, list.map((l, i) => [names[i], units(l.before), units(l.after)])) } },
        prompt: '¿En qué ciudad fue mayor el crecimiento porcentual de usuarios?',
        correct: names[0],
        wrong: [
          { text: names[1], error: 'es la que más usuarios sumó, pero sobre una base mucho mayor.' },
          { text: names[2], error: 'creció bastante, pero no es el mayor porcentaje.' },
          { text: names[3], error: 'tuvo el crecimiento porcentual más bajo.' },
        ],
        steps: list.map((l, i) => `${names[i]}: ${units(l.after - l.before)} ÷ ${units(l.before)} = ${rise(l)}.`),
      }
    },
  },
  {
    id: 'sobre-el-promedio',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const names = shuffled(rng, ['Lácteos', 'Aseo', 'Granos', 'Bebidas'])
      const others = Array.from({ length: 3 }, () => range(rng, 30, 40) * 3)
      const mean = others.reduce((a, b) => a + b, 0) / 3
      const diff = range(rng, 35, 60)
      const mine = mean + diff
      const first = Array.from({ length: 4 }, () => range(rng, 40, 80))
      return {
        context: { title: 'Ventas de una tienda (millones de pesos)', body: 'La tabla muestra las ventas por categoría en cada semestre.', table: { headers: ['Categoría', 'Semestre 1', 'Semestre 2'], rows: names.map((n, i) => [n, units(first[i]), units(i ? others[i - 1] : mine)]) } },
        prompt: `En el semestre 2, ¿en cuántos millones superan las ventas de ${names[0]} al promedio de las otras tres categorías?`,
        correct: units(diff),
        wrong: [
          { text: units(mine - (mine + 3 * mean) / 4), error: `incluiste a ${names[0]} en el promedio.` },
          { text: units(mine - Math.max(...others)), error: 'comparaste contra la categoría más alta, no contra el promedio.' },
          { text: units(mine - first[0]), error: 'restaste los dos semestres de la misma categoría.' },
        ],
        steps: [`Promedio de las otras: (${others.join(' + ')}) ÷ 3 = ${units(mean)}.`, `${units(mine)} − ${units(mean)} = ${units(diff)}.`],
      }
    },
  },
  {
    id: 'porcentaje-de-que-total',
    competencia: 'Interpretación y representación',
    build(rng) {
      const bikeNight = range(rng, 2, 4) * 10
      const share = pick(rng, [20, 25, 40])
      const bikeTotal = (bikeNight * 100) / share
      const day = [range(rng, 80, 150), bikeTotal - bikeNight, range(rng, 40, 90)]
      const night = [range(rng, 40, 90), bikeNight, range(rng, 20, 60)]
      const all = [...day, ...night].reduce((a, b) => a + b, 0)
      const nightTotal = night.reduce((a, b) => a + b, 0)
      return {
        context: { title: 'Cómo llegan a la universidad', body: 'Cada estudiante aparece una sola vez.', table: { headers: ['Jornada', 'Bus', 'Bicicleta', 'A pie'], rows: [['Diurna', ...day.map(String)], ['Nocturna', ...night.map(String)]] } },
        prompt: 'Del total de estudiantes que llegan en bicicleta, ¿qué porcentaje es de la jornada nocturna?',
        correct: percent(share),
        wrong: [
          { text: percent((bikeNight / nightTotal) * 100), error: 'calculaste qué parte de la nocturna usa bicicleta.' },
          { text: percent((bikeNight / all) * 100), error: 'dividiste entre todos los estudiantes.' },
          { text: percent(100 - share), error: 'ese es el porcentaje de la jornada diurna.' },
        ],
        steps: [`En bicicleta: ${day[1]} + ${bikeNight} = ${bikeTotal}.`, `${bikeNight} ÷ ${bikeTotal} = ${percent(share)}.`],
      }
    },
  },
  {
    id: 'plan-que-cumple',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const names = shuffled(rng, ['Plan A', 'Plan B', 'Plan C', 'Plan D'])
      const gb = range(rng, 20, 30)
      const min = range(rng, 3, 6) * 100
      const price = range(rng, 40, 50) * 1000
      const plans = [
        [price, gb + range(rng, 0, 8), min + range(rng, 0, 3) * 50],
        [price - range(rng, 8, 12) * 1000, gb + range(rng, 1, 10), min - range(rng, 1, 3) * 50],
        [price - range(rng, 3, 6) * 1000, gb - range(rng, 2, 8), min + range(rng, 1, 4) * 50],
        [price + range(rng, 5, 15) * 1000, gb + range(rng, 10, 20), min + range(rng, 4, 8) * 50],
      ]
      return {
        context: { title: 'Planes de telefonía', body: `Una persona necesita al menos ${gb} GB de datos y ${min} minutos al mes.`, table: { headers: ['Plan', 'Precio mensual', 'GB', 'Minutos'], rows: shuffled(rng, plans.map(([p, g, m], i) => [names[i], `$${units(p)}`, String(g), String(m)])) } },
        prompt: '¿Cuál es el plan más económico que cubre lo que necesita?',
        correct: names[0],
        wrong: [
          { text: names[1], error: 'es más barato, pero no alcanza los minutos.' },
          { text: names[2], error: 'es más barato, pero no alcanza los datos.' },
          { text: names[3], error: 'cumple, pero hay uno más económico que también cumple.' },
        ],
        steps: [`Primero se descartan los que no llegan a ${gb} GB o a ${min} minutos.`, `Entre los que cumplen, el más barato es ${names[0]}: $${units(price)}.`],
      }
    },
  },
  {
    id: 'accidentes-por-vehiculo',
    competencia: 'Argumentación',
    build(rng) {
      const vehicles = range(rng, 10, 30) * 2000
      const then = range(rng, 14, 18)
      const now = then - range(rng, 2, 3)
      const later = (vehicles * 3) / 2
      const [a, b] = [(vehicles / 1000) * then, (later / 1000) * now]
      return {
        context: { title: 'Seguridad vial de un municipio', body: 'La tabla muestra los vehículos registrados y los accidentes de tránsito en dos años.', table: { headers: ['Año', 'Vehículos', 'Accidentes'], rows: [['2024', units(vehicles), units(a)], ['2025', units(later), units(b)]] } },
        prompt: 'Un concejal afirma que en 2025 circular fue más riesgoso para cada vehículo, porque hubo más accidentes. La afirmación es',
        correct: `incorrecta, pues por cada 1.000 vehículos los accidentes pasaron de ${then} a ${now}.`,
        wrong: [
          { text: `correcta, pues en 2025 hubo ${units(b - a)} accidentes más.`, error: 'más accidentes no significa más riesgo: también hay más vehículos.' },
          { text: `correcta, pues los accidentes aumentaron ${percent(((b - a) / a) * 100)}.`, error: 'ese es el aumento de accidentes, sin compararlo con los vehículos.' },
          { text: `incorrecta, pues hubo ${units(later - vehicles)} vehículos nuevos y solo ${units(b - a)} accidentes nuevos.`, error: 'restar cantidades distintas no mide el riesgo de cada vehículo.' },
        ],
        steps: [`2024: ${units(a)} ÷ ${units(vehicles)} × 1.000 = ${then}.`, `2025: ${units(b)} ÷ ${units(later)} × 1.000 = ${now}.`],
      }
    },
  },
]
