/** Plantillas de unidades y conversiones al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { decimal, pick, range, units } from './helpers.js'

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
]
