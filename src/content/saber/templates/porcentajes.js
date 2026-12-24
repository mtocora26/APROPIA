/**
 * Plantillas de porcentajes al estilo de Saber Pro (elaboración propia, no son del ICFES): un caso con tabla,
 * datos que sobran y varios pasos. Cada una sortea sus datos, calcula la
 * respuesta y arma las opciones falsas a partir de errores típicos (`error` explica cada uno).
 */
const number = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 })
const units = (v) => number.format(Math.round(v))
const money = (v) => `$${number.format(Math.round(v))}`
const percent = (v) => `${number.format(v)} %`
const range = (rng, from, to, step = 1) => from + step * Math.floor(rng() * ((to - from) / step + 1))
const pick = (rng, list) => list[Math.floor(rng() * list.length)]

function shuffled(rng, list) {
  const out = list.slice()
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

const BRANCHES = ['Norte', 'Sur', 'Centro', 'Occidente']
const LINES = ['Cuadernos', 'Morrales', 'Calculadoras', 'Agendas']
const CITIES = ['Alameda', 'Bellavista', 'Cerros']

export const PORCENTAJES = [
  {
    // Varias sedes y dos condiciones: solo una cumple ambas.
    id: 'bono-dos-condiciones',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const growth = range(rng, 12, 20)
      const limit = range(rng, 6, 9)
      const row = (before, up, back, error) => {
        const after = (before * (100 + up)) / 100
        return { before, after, returned: Math.round((after * back) / 100), staff: range(rng, 6, 24), error }
      }
      const small = () => range(rng, 8, 20) * 100
      const rows = [
        row(small(), growth + range(rng, 2, 6), limit - range(rng, 2, 4)),
        row(small(), growth + range(rng, 8, 15), limit + range(rng, 2, 4), 'creció lo suficiente, pero sus devoluciones pasan el límite.'),
        row(small(), growth - range(rng, 3, 7), limit - range(rng, 3, 5), 'tiene pocas devoluciones, pero no alcanza el crecimiento pedido.'),
        row(range(rng, 60, 90) * 100, growth - range(rng, 3, 6), limit - range(rng, 2, 4), 'sumó muchas unidades, pero en porcentaje no alcanza: la condición es relativa.'),
      ]
      const names = shuffled(rng, BRANCHES)
      const share = (r) => percent((r.returned / r.after) * 100)
      const rise = (r) => percent(((r.after - r.before) / r.before) * 100)
      return {
        context: {
          title: 'Bono por desempeño',
          body: `Una empresa entrega un bono a la sede que cumpla las dos condiciones: (1) que sus ventas hayan crecido al menos ${growth} % frente al semestre anterior y (2) que las unidades devueltas sean menos del ${limit} % de las vendidas en el semestre actual.`,
          table: {
            headers: ['Sede', 'Empleados', 'Vendidas semestre anterior', 'Vendidas semestre actual', 'Devueltas semestre actual'],
            rows: shuffled(rng, rows.map((r, i) => [names[i], String(r.staff), units(r.before), units(r.after), units(r.returned)])),
          },
        },
        prompt: '¿Qué sede debe recibir el bono?',
        correct: names[0],
        wrong: rows.slice(1).map((r, i) => ({ text: names[i + 1], error: r.error })),
        steps: rows.map((r, i) => `${names[i]}: creció ${rise(r)} y devolvieron ${share(r)}.`).concat(`Solo ${names[0]} cumple las dos.`),
      }
    },
  },
  {
    // La línea vende más unidades, pero pesa menos en el total.
    id: 'participacion',
    competencia: 'Argumentación',
    build(rng) {
      const total = pick(rng, [2000, 4000, 6000, 8000])
      const growth = pick(rng, [25, 50])
      const before = pick(rng, [25, 30, 35, 40])
      const after = before - range(rng, 2, 4)
      const newTotal = (total * (100 + growth)) / 100
      const mine = (total * before) / 100
      const mineAfter = (newTotal * after) / 100
      const split = (rest) => {
        const a = Math.round((rest * range(rng, 25, 40)) / 100)
        const b = Math.round((rest * range(rng, 25, 35)) / 100)
        return [a, b, rest - a - b]
      }
      const names = shuffled(rng, LINES)
      const first = [mine, ...split(total - mine)]
      const second = [mineAfter, ...split(newTotal - mineAfter)]
      const rose = ((mineAfter - mine) / mine) * 100
      return {
        context: {
          title: 'Ventas de una papelería',
          body: 'La tabla muestra las unidades vendidas de cada línea de productos en dos años.',
          table: { headers: ['Línea', '2024', '2025'], rows: shuffled(rng, names.map((n, i) => [n, units(first[i]), units(second[i])])) },
        },
        prompt: `El administrador afirma: «Como en 2025 se vendieron más ${names[0].toLowerCase()} que en 2024, esta línea ganó participación en las ventas de la papelería». La afirmación es`,
        correct: `incorrecta, pues su participación pasó de ${before} % a ${after} %: el total creció más que la línea.`,
        wrong: [
          { text: `correcta, pues se vendieron ${units(mineAfter - mine)} unidades más que en 2024.`, error: 'vender más unidades no implica pesar más: depende del total.' },
          { text: `correcta, pues su participación aumentó ${percent(rose)}.`, error: 'ese es el crecimiento de las unidades de la línea, no de su participación.' },
          { text: `incorrecta, pues su participación pasó de ${before} % a ${percent((mineAfter / total) * 100)}.`, error: 'dividiste las ventas de 2025 entre el total de 2024.' },
        ],
        steps: [`Total 2024: ${units(total)}. Participación: ${units(mine)} ÷ ${units(total)} = ${before} %.`, `Total 2025: ${units(newTotal)}. Participación: ${units(mineAfter)} ÷ ${units(newTotal)} = ${after} %.`],
      }
    },
  },
  {
    // Descuento que aplica solo a una categoría y envío según el valor final.
    id: 'compra-condicionada',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const items = [
        { name: 'Resma de papel', type: 'Papelería', price: range(rng, 14, 22) * 1000, qty: range(rng, 3, 8) },
        { name: 'Tóner', type: 'Tecnología', price: range(rng, 80, 140, 5) * 1000, qty: range(rng, 2, 4) },
        { name: 'Memoria USB', type: 'Tecnología', price: range(rng, 25, 45, 5) * 1000, qty: range(rng, 2, 6) },
      ]
      const off = pick(rng, [10, 15, 20])
      const shipping = range(rng, 18, 30, 2) * 1000
      const sum = (list) => list.reduce((n, i) => n + i.price * i.qty, 0)
      const tech = sum(items.filter((i) => i.type === 'Tecnología'))
      const full = sum(items)
      const discounted = full - (tech * off) / 100
      // El mínimo cae entre los dos valores: el envío depende de calcular bien el descuento.
      const freeFrom = Math.ceil((discounted + 1) / 10000) * 10000
      const total = discounted + shipping
      return {
        context: {
          title: 'Compra de una oficina',
          body: `La tienda ofrece ${off} % de descuento solo en los productos de tecnología. El envío cuesta ${money(shipping)}, pero es gratis si el valor de los productos, después del descuento, es de ${money(freeFrom)} o más.`,
          table: { headers: ['Producto', 'Categoría', 'Precio por unidad', 'Cantidad'], rows: items.map((i) => [i.name, i.type, money(i.price), String(i.qty)]) },
        },
        prompt: '¿Cuánto debe pagar en total la oficina?',
        correct: money(total),
        wrong: [
          { text: money(discounted), error: `no cobraste el envío: tras el descuento no se llega a ${money(freeFrom)}.` },
          { text: money((full * (100 - off)) / 100 + shipping), error: 'aplicaste el descuento a toda la compra, no solo a tecnología.' },
          { text: money(full), error: 'usaste el valor sin descuento, tanto para pagar como para decidir el envío.' },
        ],
        steps: [`Sin descuento: ${money(full)}; de eso, tecnología: ${money(tech)}.`, `Descuento: ${money((tech * off) / 100)}. Productos: ${money(discounted)}.`, `No llega a ${money(freeFrom)}, así que se suma el envío: ${money(total)}.`],
      }
    },
  },
  {
    // Porcentaje frente a cantidad, y puntos porcentuales frente a variación.
    id: 'cobertura',
    competencia: 'Interpretación y representación',
    build(rng) {
      const [big, small, other] = shuffled(rng, CITIES)
      const data = {
        [big]: { homes: range(rng, 60, 90) * 1000, then: range(rng, 30, 40, 2), now: range(rng, 46, 54, 2) },
        [small]: { homes: range(rng, 20, 30) * 1000, then: range(rng, 56, 64, 2), now: range(rng, 72, 84, 2) },
        [other]: { homes: range(rng, 35, 50) * 1000, then: range(rng, 40, 50, 2), now: range(rng, 56, 66, 2) },
      }
      const connected = (c) => (data[c].homes * data[c].now) / 100
      const points = data[big].now - data[big].then
      const added = (c) => data[c].homes * (data[c].now - data[c].then)
      const fewest = CITIES.reduce((a, b) => (added(b) < added(a) ? b : a))
      return {
        context: {
          title: 'Hogares con internet',
          body: 'La tabla muestra el total de hogares de tres ciudades y el porcentaje de ellos con internet en dos años. El número de hogares no cambió.',
          table: {
            headers: ['Ciudad', 'Total de hogares', 'Con internet en 2022', 'Con internet en 2025'],
            rows: CITIES.map((c) => [c, units(data[c].homes), percent(data[c].then), percent(data[c].now)]),
          },
        },
        prompt: '¿Cuál de las siguientes afirmaciones es correcta?',
        correct: `En 2025, ${big} tiene menor porcentaje que ${small}, pero más hogares con internet.`,
        wrong: [
          { text: `En 2025, ${small} tiene más hogares con internet que ${big}, pues su porcentaje es mayor.`, error: 'los porcentajes son de totales distintos; hay que calcular la cantidad.' },
          { text: `En ${big}, los hogares con internet aumentaron ${points} % entre 2022 y 2025.`, error: `son ${points} puntos porcentuales; el aumento relativo es mucho mayor.` },
          { text: `Entre 2022 y 2025, ${fewest} fue la ciudad que más hogares con internet sumó.`, error: 'compara cantidades: una ciudad con más hogares suma más aunque suba parecido en puntos.' },
        ],
        steps: [`${big}: ${data[big].now} % de ${units(data[big].homes)} = ${units(connected(big))} hogares.`, `${small}: ${data[small].now} % de ${units(data[small].homes)} = ${units(connected(small))} hogares.`, `En ${big} el aumento relativo es ${percent((points / data[big].then) * 100)}, no ${points} %.`],
      }
    },
  },
  {
    // Comisión por tramos, al revés: del pago a las ventas.
    id: 'comision-tramos',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const base = range(rng, 9, 14) * 100000
      const cap = range(rng, 10, 20, 2) * 1000000
      const low = pick(rng, [2, 3, 4])
      const high = low + pick(rng, [2, 3, 4])
      const extra = range(rng, 4, 12) * 1000000
      const sales = cap + extra
      const pay = base + (cap * low) / 100 + (extra * high) / 100
      return {
        context: {
          title: 'Pago de un vendedor',
          body: 'Cada mes, un vendedor recibe un sueldo fijo más una comisión por tramos sobre lo que vende. El porcentaje mayor se aplica solo a la parte de las ventas que pasa del primer tramo.',
          table: {
            headers: ['Concepto', 'Valor'],
            rows: [['Sueldo fijo', money(base)], [`Comisión sobre las ventas hasta ${money(cap)}`, `${low} %`], [`Comisión sobre lo que pase de ${money(cap)}`, `${high} %`]],
          },
        },
        prompt: `En marzo el vendedor recibió ${money(pay)}. ¿Cuánto vendió ese mes?`,
        correct: money(sales),
        wrong: [
          { text: money(((pay - base) * 100) / high), error: 'aplicaste la comisión mayor a todas las ventas.' },
          { text: money(((pay - base) * 100) / low), error: 'aplicaste la comisión menor a todas las ventas.' },
          { text: money(cap + ((pay - (cap * low) / 100) * 100) / high), error: 'olvidaste restar el sueldo fijo.' },
        ],
        steps: [`Comisión total: ${money(pay)} − ${money(base)} = ${money(pay - base)}.`, `Primer tramo: ${low} % de ${money(cap)} = ${money((cap * low) / 100)}.`, `El resto, ${money((extra * high) / 100)}, es el ${high} % del excedente: ${money(extra)}.`, `Ventas: ${money(cap)} + ${money(extra)} = ${money(sales)}.`],
      }
    },
  },
]
