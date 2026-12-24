/** Plantillas de relaciones lineales al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { decimal, range, shuffled, units } from './helpers.js'

const money = (v) => `$${units(v)}`

export const LINEALES = [
  {
    id: 'dos-planes',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const rateB = range(rng, 2, 4) * 100
      const rateA = rateB + range(rng, 2, 5) * 50
      const x = range(rng, 60, 200, 10)
      const fixedA = range(rng, 10, 25) * 1000
      const fixedB = fixedA + (rateA - rateB) * x
      return {
        context: { title: 'Planes de parqueadero', body: 'Cada plan cobra un cargo fijo mensual más un valor por hora de uso.', table: { headers: ['Plan', 'Cargo fijo', 'Valor por hora'], rows: [['A', money(fixedA), money(rateA)], ['B', money(fixedB), money(rateB)]] } },
        prompt: '¿Con cuántas horas al mes cuestan lo mismo los dos planes?',
        correct: units(x),
        wrong: [
          { text: decimal((fixedB - fixedA) / rateA), error: 'no restaste los valores por hora.' },
          { text: decimal((fixedB - fixedA) / (rateA + rateB)), error: 'sumaste los valores por hora en vez de restarlos.' },
          { text: decimal(fixedB / rateA), error: 'olvidaste el cargo fijo del plan A.' },
        ],
        steps: [`${units(fixedA)} + ${rateA}h = ${units(fixedB)} + ${rateB}h.`, `${rateA - rateB}h = ${units(fixedB - fixedA)}, así que h = ${x}.`],
      }
    },
  },
  {
    id: 'tabla-de-cobro',
    competencia: 'Interpretación y representación',
    build(rng) {
      const fixed = range(rng, 4, 9) * 1000
      const rate = range(rng, 9, 18) * 100
      const km = range(rng, 9, 20)
      const cost = (k) => fixed + rate * k
      return {
        context: { title: 'Tarifa de domicilios', body: 'El cobro tiene un valor fijo y un valor igual por cada kilómetro. La tabla muestra tres envíos.', table: { headers: ['Kilómetros', 'Cobro'], rows: [2, 4, 6].map((k) => [String(k), money(cost(k))]) } },
        prompt: `¿Cuánto costará un envío de ${km} kilómetros?`,
        correct: money(cost(km)),
        wrong: [
          { text: money((cost(2) / 2) * km), error: 'aplicaste proporción directa: hay un valor fijo que no crece.' },
          { text: money(rate * km), error: 'olvidaste el valor fijo.' },
          { text: money((cost(6) / 6) * km), error: 'calculaste un valor por kilómetro que incluye parte del fijo.' },
        ],
        steps: [`Cada 2 km el cobro sube ${money(2 * rate)}: ${money(rate)} por km.`, `Fijo: ${money(cost(2))} − 2 × ${money(rate)} = ${money(fixed)}.`, `${money(fixed)} + ${km} × ${money(rate)} = ${money(cost(km))}.`],
      }
    },
  },
  {
    id: 'el-mas-barato',
    competencia: 'Argumentación',
    build(rng) {
      const names = shuffled(rng, ['Básico', 'Plus', 'Total'])
      const hours = range(rng, 30, 50, 5)
      const plans = [[range(rng, 30, 34) * 1000, 20, 500], [range(rng, 12, 16) * 1000, 0, 1500], [range(rng, 66, 72) * 1000, 60, 1000]]
      const cost = ([fixed, free, rate]) => fixed + Math.max(0, hours - free) * rate
      const sorted = plans.map((p, i) => ({ name: names[i], cost: cost(p) })).sort((a, b) => a.cost - b.cost)
      const answer = `${sorted[0].name}, y ahorra ${money(sorted[1].cost - sorted[0].cost)} frente al siguiente más barato.`
      return {
        context: { title: 'Planes de un coworking', body: `Cada plan tiene un cargo mensual que incluye algunas horas; las horas adicionales se cobran aparte. Una persona usará ${hours} horas este mes.`, table: { headers: ['Plan', 'Cargo mensual', 'Horas incluidas', 'Hora adicional'], rows: plans.map(([f, free, r], i) => [names[i], money(f), String(free), money(r)]) } },
        prompt: '¿Qué plan le conviene?',
        correct: answer,
        wrong: [
          { text: `${sorted[1].name}, y ahorra ${money(sorted[2].cost - sorted[1].cost)} frente al siguiente más barato.`, error: 'no es el de menor costo total.' },
          { text: `${sorted[2].name}, y ahorra ${money(sorted[2].cost - sorted[0].cost)} frente al siguiente más barato.`, error: 'ese es el más caro para estas horas.' },
          { text: `${sorted[0].name}, y ahorra ${money(sorted[2].cost - sorted[0].cost)} frente al siguiente más barato.`, error: 'ese ahorro es frente al más caro, no frente al segundo.' },
        ],
        steps: sorted.map((p) => `${p.name}: ${money(p.cost)}.`),
      }
    },
  },
  {
    id: 'ahorro-con-incluidos',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const gb = range(rng, 18, 30)
      const fixedA = range(rng, 20, 28) * 1000
      const rateA = range(rng, 30, 40) * 100
      const fixedB = range(rng, 55, 65) * 1000
      const rateB = range(rng, 10, 15) * 100
      const [freeA, freeB] = [5, 15]
      const a = fixedA + (gb - freeA) * rateA
      const b = fixedB + (gb - freeB) * rateB
      const diff = Math.abs(a - b)
      return {
        context: { title: 'Planes de datos', body: `Una empresa consume ${gb} GB al mes por línea y tiene 4 líneas, todas en el mismo plan. Cada GB por encima de los incluidos se cobra aparte.`, table: { headers: ['Plan', 'Cargo por línea', 'GB incluidos', 'GB adicional'], rows: [['A', money(fixedA), String(freeA), money(rateA)], ['B', money(fixedB), String(freeB), money(rateB)]] } },
        prompt: '¿Cuánto ahorra al mes la empresa si elige el plan más barato?',
        correct: money(4 * diff),
        wrong: [
          { text: money(diff), error: 'ese es el ahorro de una sola línea.' },
          { text: money(4 * Math.abs(fixedA + gb * rateA - fixedB - gb * rateB)), error: 'cobraste todos los GB, incluidos los que ya trae el plan.' },
          { text: money(4 * Math.abs(fixedB - fixedA)), error: 'comparaste solo los cargos fijos.' },
        ],
        steps: [`A: ${money(a)} por línea. B: ${money(b)} por línea.`, `Diferencia ${money(diff)} × 4 = ${money(4 * diff)}.`],
      }
    },
  },
  {
    id: 'vaciado-de-un-tanque',
    competencia: 'Interpretación y representación',
    build(rng) {
      const rate = range(rng, 8, 20)
      const end = range(rng, 30, 60)
      const left = (m) => rate * (end - m)
      return {
        context: { title: 'Vaciado de un tanque', body: 'Un tanque se desocupa a ritmo constante. La tabla muestra el agua que queda en tres momentos, contados desde que se abrió la llave.', table: { headers: ['Minuto', 'Litros que quedan'], rows: [5, 10, 15].map((m) => [String(m), units(left(m))]) } },
        prompt: '¿En qué minuto quedará vacío el tanque?',
        correct: `En el minuto ${end}.`,
        wrong: [
          { text: `En el minuto ${end - 5}.`, error: 'contaste desde la primera lectura y olvidaste los 5 minutos anteriores.' },
          { text: `En el minuto ${end - 15}.`, error: 'eso es lo que falta después de la última lectura.' },
          { text: `En el minuto ${end + 5}.`, error: 'sumaste un intervalo de más.' },
        ],
        steps: [`Cada 5 minutos salen ${units(5 * rate)} L: ${rate} L por minuto.`, `Desde el minuto 5: ${units(left(5))} ÷ ${rate} = ${end - 5} minutos más.`, `Queda vacío en el minuto ${end}.`],
      }
    },
  },
]
