/** Plantillas de razones y proporciones al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { decimal, pick, range, units } from './helpers.js'

const money = (v) => `$${units(v)}`

export const FRACCIONES = [
  {
    id: 'reparto-por-aporte',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const unit = range(rng, 2, 6)
      const [a, b, c] = [range(rng, 2, 4), range(rng, 5, 7), range(rng, 8, 11)]
      const profit = (a + b + c) * unit * 100000
      return {
        context: { title: 'Negocio entre tres socios', body: `La ganancia de ${money(profit)} se reparte en proporción a lo que aportó cada socio.`, table: { headers: ['Socio', 'Aporte (millones)'], rows: [['Ana', String(a)], ['Bruno', String(b)], ['Carla', String(c)]] } },
        prompt: '¿Cuánto le corresponde a Bruno?',
        correct: money(b * unit * 100000),
        wrong: [
          { text: money(profit / 3), error: 'repartiste en partes iguales.' },
          { text: money((profit * b) / (a + c)), error: 'dividiste entre lo que aportaron los otros, no entre el total.' },
          { text: money(c * unit * 100000), error: 'esa es la parte de Carla.' },
        ],
        steps: [`Partes: ${a} + ${b} + ${c} = ${a + b + c}.`, `Cada parte: ${money(unit * 100000)}. Bruno: ${b} partes.`],
      }
    },
  },
  {
    id: 'fraccion-de-lo-que-queda',
    competencia: 'Argumentación',
    build(rng) {
      const p = pick(rng, [3, 4, 5])
      const q = pick(rng, [2, 3, 4])
      const budget = range(rng, 2, 8) * p * q * 100000
      const rest = budget - budget / p
      const left = rest - rest / q
      return {
        context: { title: 'Presupuesto de un evento', body: `De un presupuesto de ${money(budget)} se gastó 1/${p} en el salón. Después se gastó 1/${q} de lo que quedaba en comida.` },
        prompt: '¿Cuánto dinero queda?',
        correct: money(left),
        wrong: [
          { text: money(budget - budget / p - budget / q), error: `calculaste el 1/${q} sobre el presupuesto inicial, no sobre lo que quedaba.` },
          { text: money(rest), error: 'solo descontaste el salón.' },
          { text: money(budget - left), error: 'eso es lo gastado.' },
        ],
        steps: [`Tras el salón: ${money(rest)}.`, `Comida: 1/${q} de eso = ${money(rest / q)}.`, `Queda ${money(left)}.`],
      }
    },
  },
  {
    id: 'aporte-por-tiempo',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const rows = [['Ana', range(rng, 6, 9), range(rng, 3, 5)], ['Bruno', range(rng, 3, 5), 12], ['Carla', range(rng, 10, 12), range(rng, 6, 8)]]
      const parts = rows.map(([, money_, months]) => money_ * months)
      const total = parts.reduce((a, b) => a + b, 0)
      const unit = range(rng, 2, 6) * 10000
      const profit = total * unit
      const money_ = rows.map((r) => r[1])
      const months = rows.map((r) => r[2])
      const sum = (list) => list.reduce((a, b) => a + b, 0)
      return {
        context: { title: 'Sociedad temporal', body: `La ganancia del año, ${money(profit)}, se reparte en proporción al dinero aportado y al tiempo que cada aporte estuvo en el negocio.`, table: { headers: ['Socio', 'Aporte (millones)', 'Meses'], rows: rows.map((r) => r.map(String)) } },
        prompt: '¿Cuánto le corresponde a Bruno?',
        correct: money(parts[1] * unit),
        wrong: [
          { text: money((profit * money_[1]) / sum(money_)), error: 'repartiste solo según el dinero, sin el tiempo.' },
          { text: money((profit * months[1]) / sum(months)), error: 'repartiste solo según los meses.' },
          { text: money(profit / 3), error: 'repartiste en partes iguales.' },
        ],
        steps: [`Dinero × meses: ${parts.join(', ')}. Total: ${total}.`, `Bruno: ${parts[1]} de ${total} partes = ${money(parts[1] * unit)}.`],
      }
    },
  },
  {
    id: 'dos-jugos',
    competencia: 'Interpretación y representación',
    build(rng) {
      const big = range(rng, 3, 4) * 10
      const small = 10
      const low = range(rng, 10, 25, 5)
      const high = low + range(rng, 4, 8) * 5
      const mix = (big * low + small * high) / (big + small)
      return {
        context: { title: 'Mezcla de bebidas', body: 'Se mezclan por completo dos preparaciones.', table: { headers: ['Preparación', 'Litros', 'Contenido de fruta'], rows: [['A', String(big), `${low} %`], ['B', String(small), `${high} %`]] } },
        prompt: '¿Qué porcentaje de fruta tiene la mezcla?',
        correct: `${decimal(mix)} %`,
        wrong: [
          { text: `${decimal((low + high) / 2)} %`, error: 'promediaste los porcentajes sin tener en cuenta los litros.' },
          { text: `${decimal((small * low + big * high) / (big + small))} %`, error: 'cruzaste los litros de cada preparación.' },
          { text: `${decimal(low + high)} %`, error: 'los porcentajes de una mezcla no se suman.' },
        ],
        steps: [`Fruta: ${big} × ${low} % + ${small} × ${high} % = ${decimal((big * low + small * high) / 100)} L.`, `Entre ${big + small} L: ${decimal(mix)} %.`],
      }
    },
  },
  {
    // Proporción inversa: el trabajo que falta se reparte entre más personas.
    id: 'llegan-mas-obreros',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const [workers, days, done, extra] = pick(rng, [[12, 20, 5, 3], [10, 18, 6, 5], [8, 15, 3, 4], [15, 24, 8, 5], [6, 20, 5, 3], [20, 30, 12, 4]])
      const left = (workers * (days - done)) / (workers + extra)
      return {
        context: { title: 'Obra en un colegio', body: `Una cuadrilla de ${workers} obreros puede hacer una obra en ${days} días. Trabajan ${done} días y entonces llegan ${extra} obreros más. Todos rinden igual.` },
        prompt: '¿Cuántos días más se necesitan para terminar la obra?',
        correct: `${units(left)} días`,
        wrong: [
          { text: `${units(days - done)} días`, error: 'no tuviste en cuenta a los obreros que llegan.' },
          { text: `${decimal((workers * days) / (workers + extra))} días`, error: 'repartiste toda la obra: una parte ya estaba hecha.' },
          { text: `${decimal(((days - done) * (workers + extra)) / workers)} días`, error: 'usaste proporción directa: con más obreros se tarda menos, no más.' },
        ],
        steps: [`Falta: ${workers} × ${days - done} = ${workers * (days - done)} días de trabajo de un obrero.`, `Entre ${workers + extra} obreros: ${units(left)} días.`],
      }
    },
  },
]
