/** Plantillas de ecuaciones al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { decimal, pick, range, units } from './helpers.js'

const money = (v) => `$${units(v)}`

export const ECUACIONES = [
  {
    id: 'dos-tipos-de-boleta',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const adult = range(rng, 12, 18) * 1000
      const child = range(rng, 5, 8) * 1000
      const adults = range(rng, 40, 90)
      const kids = adults + range(rng, 10, 40)
      const total = adults + kids
      const revenue = adults * adult + kids * child
      return {
        context: { title: 'Función de teatro', body: `A una función asistieron ${total} personas y se recaudaron ${money(revenue)}.`, table: { headers: ['Boleta', 'Precio'], rows: [['Adulto', money(adult)], ['Niño', money(child)]] } },
        prompt: '¿Cuántos niños asistieron?',
        correct: units(kids),
        wrong: [
          { text: units(adults), error: 'ese es el número de adultos.' },
          { text: units(revenue / (adult + child)), error: 'supusiste que entraron tantos niños como adultos.' },
          { text: units(revenue / child - total), error: 'dividiste el recaudo entre un solo precio.' },
        ],
        steps: [`Si n son los niños: ${units(adult)}(${total} − n) + ${units(child)}n = ${units(revenue)}.`, `${units(adult - child)}n = ${units(adult * total - revenue)}, así que n = ${kids}.`],
      }
    },
  },
  {
    id: 'ganancia-minima',
    competencia: 'Interpretación y representación',
    build(rng) {
      const cost = range(rng, 4, 9) * 1000
      const margin = range(rng, 3, 8) * 1000
      const price = cost + margin
      const sold = range(rng, 200, 400, 10)
      const fixed = range(rng, 4, 9) * 100 * (margin / 10)
      const goal = margin * sold - fixed
      return {
        context: { title: 'Emprendimiento de camisetas', body: 'Se muestran los costos y el precio de venta.', table: { headers: ['Concepto', 'Valor'], rows: [['Costo fijo mensual', money(fixed)], ['Costo por camiseta', money(cost)], ['Precio de venta por camiseta', money(price)]] } },
        prompt: `¿Cuántas camisetas deben venderse en un mes para ganar ${money(goal)}?`,
        correct: units(sold),
        wrong: [
          { text: decimal(goal / margin), error: 'olvidaste cubrir primero el costo fijo.' },
          { text: decimal((fixed + goal) / price), error: 'no descontaste el costo de cada camiseta.' },
          { text: decimal((goal - fixed) / margin), error: 'restaste el costo fijo en vez de sumarlo.' },
        ],
        steps: [`Cada camiseta deja ${money(price)} − ${money(cost)} = ${money(margin)}.`, `Hay que cubrir ${money(fixed)} + ${money(goal)} = ${money(fixed + goal)}.`, `${units(fixed + goal)} ÷ ${units(margin)} = ${sold}.`],
      }
    },
  },
  {
    id: 'dos-compras',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const book = range(rng, 40, 80, 5) * 100
      const pen = range(rng, 12, 30) * 100
      const first = 3 * book + 2 * pen
      const second = 5 * book + 4 * pen
      return {
        context: { title: 'Papelería', body: 'La tabla muestra lo que pagaron dos clientes. Los precios por unidad no cambiaron entre una compra y otra.', table: { headers: ['Cliente', 'Cuadernos', 'Lapiceros', 'Pagó'], rows: [['Primero', '3', '2', money(first)], ['Segundo', '5', '4', money(second)]] } },
        prompt: '¿Cuánto pagará un cliente que lleve 4 cuadernos y 6 lapiceros?',
        correct: money(4 * book + 6 * pen),
        wrong: [
          { text: money(6 * book + 4 * pen), error: 'intercambiaste el precio del cuaderno y el del lapicero.' },
          { text: money(second + pen), error: 'partiste de la segunda compra sin quitar el cuaderno que sobra.' },
          { text: money(first + second), error: 'sumaste las dos compras, que son 8 cuadernos y 6 lapiceros.' },
        ],
        steps: ['Dos veces la primera compra menos la segunda deja 1 cuaderno.', `Cuaderno: ${money(book)}. Lapicero: ${money(pen)}.`, `4 × ${units(book)} + 6 × ${units(pen)} = ${money(4 * book + 6 * pen)}.`],
      }
    },
  },
  {
    id: 'se-suman-personas',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const [n, k, unit] = pick(rng, [[12, 3, 60], [15, 5, 60], [20, 4, 30], [24, 6, 120], [18, 2, 180], [30, 10, 120], [16, 4, 80]])
      const rent = unit * range(rng, 2, 6) * 1000 * 2
      const less = rent / n - rent / (n + k)
      return {
        context: { title: 'Salida de campo', body: `Alquilar un bus cuesta ${money(rent)} y se divide en partes iguales. Si se suman ${k} personas al grupo inicial, cada una paga ${money(less)} menos.` },
        prompt: '¿Cuántas personas había en el grupo inicial?',
        correct: units(n),
        wrong: [
          { text: units(n + k), error: 'ese es el grupo después de que llegan las nuevas.' },
          { text: units(n - k), error: 'restaste las nuevas personas en vez de plantear la diferencia de pagos.' },
          { text: units(n + 2 * k), error: 'sumaste dos veces las nuevas personas.' },
        ],
        steps: [`Antes cada una pagaba ${money(rent)} ÷ n; después, ${money(rent)} ÷ (n + ${k}).`, `La diferencia es ${money(less)}: con n = ${n} queda ${money(rent / n)} − ${money(rent / (n + k))}.`],
      }
    },
  },
  {
    id: 'plantear-la-ecuacion',
    competencia: 'Argumentación',
    build(rng) {
      const extra = range(rng, 4, 12) * 1000
      const x = range(rng, 10, 25) * 1000
      const total = 4 * x + extra
      return {
        context: { title: 'Cuenta compartida', body: `Ana, Bruno y Carla pagan juntos una cuenta de ${money(total)}. Ana paga ${money(extra)} más que Bruno y Carla paga el doble que Bruno.` },
        prompt: 'Si x es lo que paga Bruno, ¿cuál ecuación permite hallar ese valor?',
        correct: `x + (x + ${units(extra)}) + 2x = ${units(total)}`,
        wrong: [
          { text: `x + (x − ${units(extra)}) + 2x = ${units(total)}`, error: 'Ana paga más que Bruno: se suma, no se resta.' },
          { text: `x + (x + ${units(extra)}) + (x + 2) = ${units(total)}`, error: 'el doble es 2x, no x + 2.' },
          { text: `(x + ${units(extra)}) + 2x = ${units(total)}`, error: 'falta lo que paga Bruno.' },
        ],
        steps: ['Bruno: x.', `Ana: x + ${units(extra)}. Carla: 2x.`, `La suma de los tres es ${units(total)}.`],
      }
    },
  },
]
