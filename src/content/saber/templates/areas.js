/** Plantillas de áreas al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { circle, figure, label, rect } from './figures.js'
import { decimal, pick, range, units } from './helpers.js'

const money = (v) => `$${units(v)}`

export const AREAS = [
  {
    id: 'pintar-con-ventanas',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const w = range(rng, 6, 12)
      const h = range(rng, 3, 4)
      const windows = range(rng, 2, 3)
      const yieldPerGallon = pick(rng, [8, 10, 12])
      const price = range(rng, 5, 9) * 10000
      const net = w * h - windows * 2 - 2
      const gallons = Math.ceil((2 * net) / yieldPerGallon)
      const image = figure(`Pared de ${w} m por ${h} m con ${windows} ventanas y una puerta`, [
        rect(30, 40, 260, 120), ...Array.from({ length: windows }, (_, i) => rect(55 + i * 55, 70, 34, 30, '#ddd')), rect(235, 90, 34, 70, '#bbb'), label(160, 182, `${w} m`), label(14, 104, `${h} m`),
      ], 195)
      return {
        context: { title: 'Pintura de una fachada', body: `Se van a dar dos manos de pintura a una pared de ${w} m por ${h} m. No se pintan ${windows} ventanas de 2 m² cada una ni una puerta de 2 m². Un galón cubre ${yieldPerGallon} m² por mano, cuesta ${money(price)} y solo se venden galones completos.`, image },
        prompt: '¿Cuánto cuesta la pintura necesaria?',
        correct: money(gallons * price),
        wrong: [
          { text: money(Math.ceil(net / yieldPerGallon) * price), error: 'calculaste una sola mano.' },
          { text: money(Math.ceil((2 * w * h) / yieldPerGallon) * price), error: 'no descontaste las ventanas ni la puerta.' },
          { text: money((gallons - 1) * price), error: 'redondeaste hacia abajo: no alcanza la pintura.' },
        ],
        steps: [`Área a pintar: ${w * h} − ${windows * 2} − 2 = ${net} m².`, `Dos manos: ${2 * net} m², es decir ${gallons} galones completos.`, `${gallons} × ${money(price)} = ${money(gallons * price)}.`],
      }
    },
  },
  {
    id: 'sendero-alrededor',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const a = range(rng, 8, 15)
      const b = range(rng, 4, 7)
      const s = range(rng, 1, 2)
      const price = range(rng, 3, 8) * 10000
      const path = (a + 2 * s) * (b + 2 * s) - a * b
      const image = figure(`Piscina de ${a} por ${b} metros rodeada por un sendero de ${s} metros`, [
        rect(30, 20, 260, 160, '#ddd'), rect(70, 55, 180, 90, '#fff'), label(160, 104, `piscina ${a} m × ${b} m`), label(160, 42, `sendero de ${s} m`),
      ], 200)
      return {
        context: { title: 'Sendero de una piscina', body: `Una piscina rectangular de ${a} m por ${b} m se rodea con un sendero de ${s} m de ancho por todos los lados. Enchapar el sendero cuesta ${money(price)} por metro cuadrado.`, image },
        prompt: '¿Cuánto cuesta enchapar el sendero?',
        correct: money(path * price),
        wrong: [
          { text: money(((a + s) * (b + s) - a * b) * price), error: 'sumaste el ancho del sendero una sola vez a cada medida: va en los dos lados.' },
          { text: money((a + 2 * s) * (b + 2 * s) * price), error: 'enchapaste también la piscina.' },
          { text: money(2 * (a + b) * s * price), error: 'olvidaste las cuatro esquinas.' },
        ],
        steps: [`Área total: ${a + 2 * s} × ${b + 2 * s} = ${(a + 2 * s) * (b + 2 * s)} m².`, `Menos la piscina, ${a * b} m²: ${path} m².`, `${path} × ${money(price)} = ${money(path * price)}.`],
      }
    },
  },
  {
    id: 'plano-a-escala',
    competencia: 'Argumentación',
    build(rng) {
      const scale = pick(rng, [50, 100, 200])
      const a = range(rng, 6, 12)
      const b = range(rng, 3, 5)
      const real = (a * b * scale * scale) / 10000
      const image = figure(`Plano de un salón de ${a} cm por ${b} cm`, [rect(50, 30, 220, 120), label(160, 172, `${a} cm`), label(30, 95, `${b} cm`), label(160, 95, `escala 1 : ${scale}`)], 190)
      return {
        context: { title: 'Plano de un salón', body: `En un plano a escala 1 : ${scale}, un salón rectangular mide ${a} cm por ${b} cm.`, image },
        prompt: '¿Cuál es el área real del salón?',
        correct: `${decimal(real)} m²`,
        wrong: [
          { text: `${decimal((a * b * scale) / 100)} m²`, error: 'aplicaste la escala una sola vez: en un área va dos veces.' },
          { text: `${decimal((a * b) / 1)} m²`, error: 'usaste las medidas del plano como si fueran metros.' },
          { text: `${decimal((2 * (a + b) * scale) / 100)} m²`, error: 'calculaste el perímetro.' },
        ],
        steps: [`Medidas reales: ${decimal((a * scale) / 100)} m y ${decimal((b * scale) / 100)} m.`, `Área: ${decimal(real)} m².`],
      }
    },
  },
  {
    id: 'jardin-con-fuente',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const a = range(rng, 10, 14)
      const b = range(rng, 7, 9)
      const d = range(rng, 2, 4)
      const price = range(rng, 2, 6) * 10000
      const grass = a * b - 3.14 * (d / 2) ** 2
      const image = figure(`Jardín rectangular de ${a} m por ${b} m con una fuente circular en el centro`, [rect(40, 30, 240, 140, '#ddd'), circle(160, 100, 32, '#fff'), label(160, 192, `${a} m`), label(22, 104, `${b} m`), label(160, 104, 'fuente')], 205)
      return {
        context: { title: 'Césped de un jardín', body: `Un jardín rectangular de ${a} m por ${b} m tiene en el centro una fuente circular de ${d} m de diámetro. Se pondrá césped en todo lo demás, a ${money(price)} por metro cuadrado. Usa π = 3,14.`, image },
        prompt: '¿Cuánto cuesta el césped?',
        correct: money(grass * price),
        wrong: [
          { text: money((a * b - 3.14 * d * d) * price), error: 'usaste el diámetro como radio.' },
          { text: money(a * b * price), error: 'no descontaste la fuente.' },
          { text: money((a * b - d * d) * price), error: 'descontaste un cuadrado, no un círculo.' },
        ],
        steps: [`Jardín: ${a * b} m². Fuente: 3,14 × ${decimal(d / 2)}² m².`, `Césped: ${a * b} − 3,14 × ${decimal(d / 2)}², multiplicado por ${money(price)} = ${money(grass * price)}.`],
      }
    },
  },
  {
    id: 'lamina-ampliada',
    competencia: 'Argumentación',
    build(rng) {
      const a = range(rng, 20, 40, 5)
      const b = range(rng, 10, 18)
      const price = range(rng, 3, 9) * 1000
      const k = range(rng, 3, 4)
      return {
        context: { title: 'Avisos de acrílico', body: `Un aviso rectangular de ${a} cm por ${b} cm cuesta ${money(price)}. El precio es proporcional a la cantidad de material. Se pide otro aviso con cada lado ${k} veces más largo.` },
        prompt: `El cliente afirma que pagará ${money(k * price)}, porque las medidas son ${k} veces mayores. La afirmación es`,
        correct: `incorrecta: pagará ${money(k * k * price)}, porque el área se multiplica por ${k * k}.`,
        wrong: [
          { text: `correcta: pagará ${money(k * price)}.`, error: 'crecen los dos lados, así que el material crece mucho más.' },
          { text: `incorrecta: pagará ${money(2 * k * price)}, porque crecen dos lados.`, error: 'los factores de los lados se multiplican, no se suman.' },
          { text: `incorrecta: pagará ${money(k ** 3 * price)}, porque el material se multiplica por ${k ** 3}.`, error: 'el cubo del factor corresponde a volúmenes.' },
        ],
        steps: [`Área nueva: (${k} × ${a}) × (${k} × ${b}) = ${k * k} veces la anterior.`, `Precio: ${k * k} × ${money(price)} = ${money(k * k * price)}.`],
      }
    },
  },
]
