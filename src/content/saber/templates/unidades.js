/** Plantillas de unidades y conversiones al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { decimal, pick, range, shuffled, units } from './helpers.js'

const money = (v) => `$${units(v)}`

export const UNIDADES = [
  {
    id: 'dosis',
    competencia: 'Interpretación y representación',
    build(rng) {
      const weight = range(rng, 12, 30, 2)
      const perKg = pick(rng, [30, 40, 60])
      const doses = pick(rng, [2, 3, 4])
      const strength = pick(rng, [125, 250])
      const ml = (weight * perKg * 5) / doses / strength
      return {
        context: { title: 'Indicación de un jarabe (caso de ejercicio)', body: `Para un paciente de ${weight} kg se indican ${perKg} mg por kilogramo al día, repartidos en ${doses} tomas iguales. El jarabe contiene ${strength} mg en cada 5 mL.` },
        prompt: '¿Cuántos mililitros corresponden a cada toma?',
        correct: `${decimal(ml)} mL`,
        wrong: [
          { text: `${decimal(ml * doses)} mL`, error: 'eso es la cantidad de todo el día.' },
          { text: `${decimal(ml / 5)} mL`, error: 'olvidaste que la concentración es por cada 5 mL.' },
          { text: `${decimal((weight * perKg) / doses)} mL`, error: 'esos son miligramos, no mililitros.' },
        ],
        steps: [`Al día: ${weight} × ${perKg} = ${units(weight * perKg)} mg.`, `Por toma: ${decimal((weight * perKg) / doses)} mg.`, `En jarabe: esa cantidad × 5 ÷ ${strength} = ${decimal(ml)} mL.`],
      }
    },
  },
  {
    id: 'cajas-de-baldosa',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const a = range(rng, 4, 8)
      const b = range(rng, 3, 6)
      const side = pick(rng, [30, 40, 50])
      const perBox = pick(rng, [8, 10, 12])
      const price = range(rng, 4, 9) * 10000
      const tiles = Math.ceil((a * b * 10000 * 110) / (side * side * 100))
      const boxes = Math.ceil(tiles / perBox)
      const bare = Math.ceil(Math.ceil((a * b * 10000) / (side * side)) / perBox)
      return {
        context: { title: 'Cambio de piso', body: `Se va a cubrir un salón de ${a} m por ${b} m con baldosas cuadradas de ${side} cm de lado. Se compra 10 % de baldosas de más por cortes. Cada caja trae ${perBox} baldosas y cuesta ${money(price)}; no se venden cajas incompletas.` },
        prompt: '¿Cuánto cuestan las baldosas?',
        correct: money(boxes * price),
        wrong: [
          { text: money(bare * price), error: 'no compraste el 10 % adicional.' },
          { text: money((boxes - 1) * price), error: 'redondeaste hacia abajo: faltarían baldosas.' },
          { text: money(tiles * price), error: 'cobraste el precio de una caja por cada baldosa.' },
        ],
        steps: [`Baldosas con el 10 % adicional: ${units(tiles)}.`, `Cajas: ${units(tiles)} ÷ ${perBox}, redondeado hacia arriba = ${boxes}.`, `${boxes} × ${money(price)} = ${money(boxes * price)}.`],
      }
    },
  },
  {
    id: 'tiempo-de-descarga',
    competencia: 'Interpretación y representación',
    build(rng) {
      const speed = pick(rng, [20, 40, 50, 80])
      const files = range(rng, 3, 6)
      // Solo tamaños con un decimal exacto que den un número entero de minutos.
      const sizes = Array.from({ length: 90 }, (_, i) => (i + 5) / 10).filter((s) => (Math.round(s * 10) * files * 40) % (3 * speed) === 0)
      const each = pick(rng, sizes)
      const minutes = Math.round((each * 10 * files * 40) / (3 * speed))
      return {
        context: { title: 'Copia de seguridad', body: `Se deben descargar ${files} archivos de ${decimal(each)} GB cada uno con una conexión de ${speed} megabits por segundo (Mbps). Un byte son 8 bits y 1 GB son 1.000 MB.` },
        prompt: '¿Cuántos minutos tarda la descarga completa?',
        correct: decimal(minutes),
        wrong: [
          { text: decimal(minutes / 8), error: 'confundiste megabits con megabytes.' },
          { text: decimal(minutes / files), error: 'calculaste un solo archivo.' },
          { text: decimal(minutes * 60), error: 'ese es el tiempo en segundos.' },
        ],
        steps: [`Tamaño total: ${decimal(each * files)} GB = ${units(each * files * 8000)} megabits.`, `Entre ${speed} Mbps: ${units(minutes * 60)} segundos = ${minutes} minutos.`],
      }
    },
  },
  {
    id: 'consumo-electrico',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const price = range(rng, 6, 9) * 100
      const items = [['Calentador', range(rng, 12, 20) * 100, range(rng, 1, 3)], ['Nevera', range(rng, 2, 4) * 100, range(rng, 8, 12)], ['Televisor', range(rng, 1, 2) * 100, range(rng, 3, 6)]]
      const wh = items.reduce((n, [, watts, hours]) => n + watts * hours, 0)
      const cost = (energy) => (energy * price) / 1000
      return {
        context: { title: 'Recibo de energía', body: `Cada kWh (1.000 Wh) cuesta ${money(price)}. La tabla muestra el uso diario de tres aparatos.`, table: { headers: ['Aparato', 'Potencia (W)', 'Horas al día'], rows: items.map(([n, watts, h]) => [n, units(watts), String(h)]) } },
        prompt: '¿Cuánto cuesta la energía de los tres aparatos en 30 días?',
        correct: money(cost(wh * 30)),
        wrong: [
          { text: money(cost(wh)), error: 'calculaste un solo día.' },
          { text: money(wh * 30 * price), error: 'no convertiste de Wh a kWh.' },
          { text: money(cost(items.reduce((n, i) => n + i[1], 0) * 30)), error: 'no multiplicaste por las horas de uso.' },
        ],
        steps: [`Al día: ${units(wh)} Wh.`, `En 30 días: ${units((wh * 30) / 1000)} kWh.`, `Por ${money(price)}: ${money(cost(wh * 30))}.`],
      }
    },
  },
  {
    id: 'precio-por-litro',
    competencia: 'Argumentación',
    build(rng) {
      const base = range(rng, 40, 50) * 100
      const names = shuffled(rng, ['Envase P', 'Envase Q', 'Envase R', 'Envase S'])
      const list = [[2000, base], [250, base + 2000], [5000, base + 400], [750, base + 800]].map(([ml, perLiter], i) => ({ name: names[i], ml, perLiter, price: (ml * perLiter) / 1000 }))
      const size = (ml) => (ml < 1000 ? `${ml} mL` : `${ml / 1000} L`)
      return {
        context: { title: 'Compra de jabón líquido', body: 'Una tienda vende el mismo jabón en cuatro envases.', table: { headers: ['Envase', 'Contenido', 'Precio'], rows: shuffled(rng, list.map((p) => [p.name, size(p.ml), money(p.price)])) } },
        prompt: '¿En cuál envase sale más barato cada litro de jabón?',
        correct: names[0],
        wrong: [
          { text: names[1], error: 'tiene el menor precio total, pero trae muy poco.' },
          { text: names[2], error: 'es el más grande, pero eso no garantiza el menor precio por litro.' },
          { text: names[3], error: 'su litro sale más caro.' },
        ],
        steps: list.map((p) => `${p.name}: ${money(p.perLiter)} por litro.`),
      }
    },
  },
]
