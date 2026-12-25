/** Plantillas de tasas y valor unitario al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { decimal, percent, pick, range, units } from './helpers.js'

const money = (v) => `$${units(v)}`

export const TASAS = [
  {
    id: 'cambio-con-comision',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const rate = range(rng, 40, 48) * 100
      const fee = pick(rng, [2, 4, 5])
      const euros = range(rng, 2, 9) * 100
      const pesos = (euros * rate * 100) / (100 - fee)
      const exact = Math.ceil(pesos)
      return {
        context: { title: 'Casa de cambio', body: `Una casa de cambio descuenta primero una comisión del ${fee} % sobre los pesos entregados y cambia el resto a ${money(rate)} por euro. Una persona entrega ${money(exact)}.` },
        prompt: '¿Cuántos euros recibe, aproximadamente?',
        correct: units(euros),
        wrong: [
          { text: units(exact / rate), error: 'no descontaste la comisión.' },
          { text: units((exact * (100 + fee)) / 100 / rate), error: 'sumaste la comisión en vez de restarla.' },
          { text: units(exact / rate - fee), error: 'restaste la comisión como si fueran euros.' },
        ],
        steps: [`Se cambian ${100 - fee} % de ${money(exact)}: ${money((exact * (100 - fee)) / 100)}.`, `Dividido entre ${money(rate)}: ${units(euros)} euros.`],
      }
    },
  },
  {
    id: 'velocidad-ida-y-vuelta',
    competencia: 'Interpretación y representación',
    build(rng) {
      const [go, back] = pick(rng, [[60, 40], [60, 30], [90, 45], [80, 48], [100, 25], [70, 30], [120, 80]])
      const distance = range(rng, 12, 36) * 10
      const mean = (2 * go * back) / (go + back)
      return {
        context: { title: 'Viaje de ida y vuelta', body: `Un bus recorre ${distance} km de ida a ${go} km/h y regresa por la misma ruta a ${back} km/h.` },
        prompt: '¿Cuál fue su velocidad promedio en todo el viaje?',
        correct: `${decimal(mean)} km/h`,
        wrong: [
          { text: `${decimal((go + back) / 2)} km/h`, error: 'promediaste las velocidades, pero va más tiempo a la velocidad menor.' },
          { text: `${decimal(go - back)} km/h`, error: 'restaste las velocidades.' },
          { text: `${decimal(back)} km/h`, error: 'esa es solo la velocidad de regreso.' },
        ],
        steps: [`Tiempo de ida: ${decimal(distance / go)} h. De vuelta: ${decimal(distance / back)} h.`, `Velocidad = ${2 * distance} km ÷ tiempo total = ${decimal(mean)} km/h.`],
      }
    },
  },
  {
    id: 'combustible-de-dos-carros',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const trips = range(rng, 3, 6) * 2
      const distance = range(rng, 3, 6) * 60
      const effA = 40
      const effB = 60
      const priceA = range(rng, 15, 17) * 1000
      const priceB = priceA - range(rng, 5, 7) * 1000
      const cost = (eff, price) => (distance * trips * price) / eff
      const save = Math.abs(cost(effA, priceA) - cost(effB, priceB))
      return {
        context: { title: 'Transporte de una empresa', body: `Un vehículo debe hacer ${trips} recorridos de ${distance} km en el mes. Se comparan dos opciones.`, table: { headers: ['Vehículo', 'Kilómetros por galón', 'Precio del galón'], rows: [['A', String(effA), money(priceA)], ['B', String(effB), money(priceB)]] } },
        prompt: '¿Cuánto se ahorra en combustible en el mes con el vehículo más económico?',
        correct: money(save),
        wrong: [
          { text: money(save / trips), error: 'ese es el ahorro de un solo recorrido.' },
          { text: money((distance * trips * (priceA - priceB)) / effA), error: 'supusiste que ambos rinden igual.' },
          { text: money(cost(effB, priceB)), error: 'ese es el gasto del vehículo más económico, no el ahorro.' },
        ],
        steps: [`Recorrido total: ${units(distance * trips)} km.`, `A: ${money(cost(effA, priceA))}. B: ${money(cost(effB, priceB))}.`, `Ahorro: ${money(save)}.`],
      }
    },
  },
  {
    id: 'bombas-una-empieza',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const [a, b, alone] = pick(rng, [[12, 6, 3], [6, 3, 3], [20, 5, 5], [15, 10, 5], [30, 20, 5], [12, 4, 4]])
      const together = ((1 - alone / a) * a * b) / (a + b)
      const total = alone + together
      return {
        context: { title: 'Llenado de una piscina', body: `Una bomba llena sola la piscina en ${a} horas y otra en ${b} horas. La primera trabaja sola durante ${alone} horas y luego se enciende la segunda.` },
        prompt: '¿Cuántas horas pasan en total hasta que la piscina queda llena?',
        correct: `${decimal(total)} horas`,
        wrong: [
          { text: `${decimal(together)} horas`, error: 'ese es solo el tiempo en que trabajan juntas.' },
          { text: `${decimal(alone + (a * b) / (a + b))} horas`, error: 'olvidaste que la primera ya había llenado una parte.' },
          { text: `${decimal(alone + (a + b) / 2)} horas`, error: 'los tiempos no se promedian: se suman las partes que llena cada una por hora.' },
        ],
        steps: [`En ${alone} h la primera llena ${alone}/${a}.`, `Juntas llenan 1/${a} + 1/${b} por hora; lo que falta toma ${decimal(together)} h.`, `Total: ${decimal(total)} h.`],
      }
    },
  },
  {
    id: 'interes-mensual-o-anual',
    competencia: 'Argumentación',
    build(rng) {
      const monthly = pick(rng, [1, 1.5, 2])
      const yearly = monthly * 12 - range(rng, 2, 6)
      const capital = range(rng, 2, 9) * 1000000
      const a = (capital * monthly * 12) / 100
      const diff = a - (capital * yearly) / 100
      return {
        context: { title: 'Dos inversiones', body: `Una persona invertirá ${money(capital)} durante un año. El banco A paga un interés simple de ${percent(monthly)} cada mes. El banco B paga ${percent(yearly)} una sola vez, al final del año.` },
        prompt: `La persona afirma que le conviene el banco B, porque ${percent(yearly)} es mucho más que ${percent(monthly)}. La afirmación es`,
        correct: `incorrecta: en el año, A paga ${money(diff)} más que B.`,
        wrong: [
          { text: `correcta: ${percent(yearly)} es mayor que ${percent(monthly)}.`, error: 'las dos tasas son de periodos distintos.' },
          { text: `incorrecta: en el año, A paga ${money(a)} más que B.`, error: 'ese es todo el interés de A, no la diferencia.' },
          { text: `correcta: A solo paga ${money((capital * monthly) / 100)} en todo el año.`, error: 'eso es lo que paga A en un solo mes.' },
        ],
        steps: [`A: 12 × ${percent(monthly)} = ${percent(monthly * 12)}, es decir ${money(a)}.`, `B: ${percent(yearly)}, es decir ${money((capital * yearly) / 100)}.`, `Diferencia: ${money(diff)}.`],
      }
    },
  },
]
