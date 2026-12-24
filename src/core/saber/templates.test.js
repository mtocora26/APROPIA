// Cada plantilla nueva: se recalcula la respuesta solo con lo que se ve en pantalla.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { SABER } from '../../content/saber/index.js'
import { TEMPLATES } from '../../content/saber/templates/index.js'

/** Números en formato colombiano, en el orden en que aparecen. */
const numbers = (text) => (String(text).match(/\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g) ?? []).map((n) => Number(n.replaceAll('.', '').replace(',', '.')))
const first = (text) => numbers(text)[0]
const best = (rows, score) => rows.slice().sort((a, b) => score(b) - score(a))[0][0]
const close = (a, b, tolerance = 0.051) => Math.abs(a - b) <= tolerance

/** `id → (datos visibles) → respuesta esperada`: un número, o el texto de la opción. */
const CHECKS = {
  'mayor-crecimiento': ({ rows }) => best(rows, ([, a, b]) => (first(b) - first(a)) / first(a)),
  'sobre-el-promedio': ({ rows }) => {
    const [mine, ...others] = rows.map((r) => first(r[2]))
    return mine - others.reduce((a, b) => a + b, 0) / 3
  },
  'porcentaje-de-que-total': ({ rows }) => (100 * first(rows[1][2])) / (first(rows[0][2]) + first(rows[1][2])),
  'plan-que-cumple': ({ body, rows }) => {
    const [gb, minutes] = numbers(body)
    return best(rows.filter((r) => first(r[2]) >= gb && first(r[3]) >= minutes), (r) => -first(r[1]))
  },
  'promedio-de-grupos': ({ rows }) => rows.reduce((n, r) => n + first(r[1]) * first(r[2]), 0) / rows.reduce((n, r) => n + first(r[1]), 0),
  'nota-que-falta': ({ body, rows }) => first(body) * 4 - rows.reduce((n, r) => n + first(r[1]), 0),
  'medida-representativa': ({ rows, answer }) => (first(answer.slice(answer.indexOf('$'))) === rows.map((r) => first(r[1])).sort((a, b) => a - b)[2] && answer.startsWith('La mediana') ? answer : 'otra'),
  'sale-un-dato': ({ body }) => {
    const [n, mean, out] = numbers(body)
    return (mean * n - out) / (n - 1)
  },
  'menu-con-restriccion': ({ rows }) => {
    const [e, p, b] = rows.map((r) => first(r[1]))
    return e * p * b - e
  },
  'codigo-sin-repetir': ({ body }) => first(body) * 10 * 9,
  'cargos-o-pareja': ({ body }) => {
    const n = first(body)
    return body.includes('presidente') ? n * (n - 1) : (n * (n - 1)) / 2
  },
  'al-menos-uno-repetido': ({ body }) => {
    const k = numbers(body)[1]
    return k ** 3 - k * (k - 1) * (k - 2)
  },
  'dos-tipos-de-boleta': ({ body, rows }) => {
    const [total, revenue] = numbers(body)
    const [adult, child] = rows.map((r) => first(r[1]))
    return (adult * total - revenue) / (adult - child)
  },
  'ganancia-minima': ({ rows, prompt }) => {
    const [fixed, cost, price] = rows.map((r) => first(r[1]))
    return (fixed + first(prompt.slice(prompt.indexOf('$')))) / (price - cost)
  },
  'dos-planes': ({ rows }) => (first(rows[1][1]) - first(rows[0][1])) / (first(rows[0][2]) - first(rows[1][2])),
  'tabla-de-cobro': ({ rows, prompt }) => {
    const rate = (first(rows[1][1]) - first(rows[0][1])) / 2
    return first(rows[0][1]) + rate * (first(prompt) - 2)
  },
  'reparto-por-aporte': ({ body, rows }) => (first(body) * first(rows[1][1])) / rows.reduce((n, r) => n + first(r[1]), 0),
  'fraccion-de-lo-que-queda': ({ body }) => {
    const [budget, , p, , q] = numbers(body)
    return budget * (1 - 1 / p) * (1 - 1 / q)
  },
  'cambio-con-comision': ({ body }) => {
    const [fee, rate, pesos] = numbers(body)
    return Math.round((pesos * (100 - fee)) / 100 / rate)
  },
  'velocidad-ida-y-vuelta': ({ body }) => {
    const [d, go, back] = numbers(body)
    return (2 * d) / (d / go + d / back)
  },
  dosis: ({ body }) => {
    const [weight, perKg, doses, strength] = numbers(body)
    return (weight * perKg * 5) / doses / strength
  },
  'dos-compras': ({ rows }) => {
    const [[a1, b1, c1], [a2, b2, c2]] = rows.map((r) => r.slice(1).map(first))
    const det = a1 * b2 - a2 * b1
    return 4 * ((c1 * b2 - c2 * b1) / det) + 6 * ((a1 * c2 - a2 * c1) / det)
  },
  'se-suman-personas': ({ body }) => {
    const [rent, k, less] = numbers(body)
    return Array.from({ length: 200 }, (_, i) => i + 1).find((n) => Math.abs(rent / n - rent / (n + k) - less) < 1e-6)
  },
  'el-mas-barato': ({ body, rows, answer }) => {
    const hours = first(body)
    const costs = rows.map(([name, fixed, free, rate]) => [name, first(fixed) + Math.max(0, hours - first(free)) * first(rate)]).sort((a, b) => a[1] - b[1])
    return answer.startsWith(`${costs[0][0]},`) && first(answer.slice(answer.indexOf('$'))) === costs[1][1] - costs[0][1] ? answer : 'otra'
  },
  'ahorro-con-incluidos': ({ body, rows }) => {
    const [gb, lines] = numbers(body)
    const [a, b] = rows.map(([, fixed, free, rate]) => first(fixed) + (gb - first(free)) * first(rate))
    return lines * Math.abs(a - b)
  },
  'aporte-por-tiempo': ({ body, rows }) => {
    const parts = rows.map((r) => first(r[1]) * first(r[2]))
    return (first(body.slice(body.indexOf('$'))) * parts[1]) / parts.reduce((a, b) => a + b, 0)
  },
  'dos-jugos': ({ rows }) => rows.reduce((n, r) => n + first(r[1]) * first(r[2]), 0) / rows.reduce((n, r) => n + first(r[1]), 0),
  'combustible-de-dos-carros': ({ body, rows }) => {
    const [trips, distance] = numbers(body)
    const [a, b] = rows.map((r) => (trips * distance * first(r[2])) / first(r[1]))
    return Math.abs(a - b)
  },
  'bombas-una-empieza': ({ body }) => {
    const [a, b, alone] = numbers(body)
    return alone + (1 - alone / a) / (1 / a + 1 / b)
  },
  'cajas-de-baldosa': ({ body }) => {
    const [a, b, side, , perBox, price] = numbers(body)
    return Math.ceil(Math.ceil((a * b * 1.1) / (side / 100) ** 2 - 1e-9) / perBox) * price
  },
  'tiempo-de-descarga': ({ body }) => {
    const [files, each, speed] = numbers(body)
    return (files * each * 1000 * 8) / speed / 60
  },
  'pintar-con-ventanas': ({ body }) => {
    const [w, h, windows, each, door, yieldPerGallon, price] = numbers(body)
    return Math.ceil((2 * (w * h - windows * each - door)) / yieldPerGallon) * price
  },
  'sendero-alrededor': ({ body }) => {
    const [a, b, s, price] = numbers(body)
    return ((a + 2 * s) * (b + 2 * s) - a * b) * price
  },
  'plano-a-escala': ({ body }) => {
    const [, scale, a, b] = numbers(body)
    return ((a * scale) / 100) * ((b * scale) / 100)
  },
  'cajas-en-bodega': ({ body }) => {
    const [l, w, h, bl, bw, bh] = numbers(body)
    const along = (space, box) => Math.floor((space * 100) / box + 1e-9)
    return along(l, bl) * along(w, bw) * along(h, bh)
  },
  'radio-contra-altura': ({ body, answer }) => {
    const [r1, h1, r2, h2] = numbers(body)
    const bigger = body.match(/El envase (\w+) tiene radio/g)[1].split(' ')[2]
    return (r2 * r2 * h2) / (r1 * r1 * h1) === 2 && answer.startsWith(`incorrecta: en ${bigger} cabe el doble`) ? answer : 'otra'
  },
  'completar-el-tanque': ({ body }) => {
    const [a, b, h, filled, flow] = numbers(body)
    return (a * b * h * 1000 * (100 - filled)) / 100 / flow
  },
  'estacion-mas-cerca-caminando': ({ body, rows }) => {
    const [x, y] = numbers(body.slice(body.indexOf('(')).replace(',', ' '))
    return best(rows, (r) => -Math.abs(Number(r[1]) - x) - Math.abs(Number(r[2]) - y))
  },
  'distancia-en-linea-recta': ({ body }) => {
    const [x1, y1, x2, y2, scale] = numbers(body)
    return Math.hypot(x2 - x1, y2 - y1) * scale
  },
  'rumbo-final': ({ prompt }) => {
    const [start, right, left] = numbers(prompt)
    return (((start + right - left) % 360) + 360) % 360
  },
  'cables-de-un-poste': ({ body }) => {
    const [cables, height, base, extra, price] = numbers(body)
    return cables * (Math.hypot(height, base) + extra) * price
  },
  sombras: ({ body }) => {
    const [person, shadow, long] = numbers(body)
    return (long * person) / shadow
  },
  'que-varillas-sirven': ({ rows }) => {
    const valid = rows.filter((r) => {
      const [a, b, c] = r.slice(1).map(Number).sort((x, y) => x - y)
      return a + b > c
    })
    return valid.length === 1 ? valid[0][0] : 'varios'
  },
  'accidentes-por-vehiculo': ({ rows, answer }) => {
    const [[v1, a1], [v2, a2]] = rows.map((r) => r.slice(1).map(first))
    const [, then, now] = numbers(answer)
    return a2 > a1 && then === (a1 / v1) * 1000 && now === (a2 / v2) * 1000 && now < then && answer.startsWith('incorrecta') ? answer : 'otra'
  },
  'mediana-con-frecuencias': ({ rows }) => {
    const data = rows.flatMap(([value, n]) => Array(Number(n)).fill(Number(value)))
    return (data[Math.floor((data.length - 1) / 2)] + data[Math.floor(data.length / 2)]) / 2
  },
  'ninguno-desde-solo': ({ body, rows }) => {
    const [a, b, onlyA] = rows.map((r) => first(r[1]))
    return first(body) - (a + b - (a - onlyA))
  },
  'ida-y-regreso': ({ rows }) => {
    const [ab, bc, direct] = rows.map((r) => Number(r[1]))
    const ways = ab * bc + direct
    return ways * (ways - 1)
  },
  'al-menos-una-alarma': ({ body }) => {
    const [p, q] = numbers(body)
    return 100 * (1 - (1 - p / 100) * (1 - q / 100))
  },
  'muestra-proporcional': ({ body, rows }) => (first(body) * first(rows[1][1])) / rows.reduce((n, r) => n + first(r[1]), 0),
  'llegan-mas-obreros': ({ body }) => {
    const [workers, days, done, extra] = numbers(body)
    return (workers * days - workers * done) / (workers + extra)
  },
  'plantear-la-ecuacion': ({ body, answer }) => {
    const [total, extra] = numbers(body)
    const [a, two, b] = numbers(answer)
    return answer.startsWith('x + (x + ') && answer.includes(') + 2x =') && a === extra && two === 2 && b === total ? answer : 'otra'
  },
  'vaciado-de-un-tanque': ({ rows }) => {
    const [[m1, l1], [m2, l2]] = rows.map((r) => r.map(first))
    return m1 + l1 / ((l1 - l2) / (m2 - m1))
  },
  'interes-mensual-o-anual': ({ body, answer }) => {
    const [capital, monthly, yearly] = numbers(body)
    return answer.startsWith('incorrecta') && first(answer.slice(answer.indexOf('$'))) === (capital * (12 * monthly - yearly)) / 100 ? answer : 'otra'
  },
  'consumo-electrico': ({ body, rows }) => (rows.reduce((n, r) => n + first(r[1]) * first(r[2]), 0) * 30 * first(body.slice(body.indexOf('$')))) / 1000,
  'precio-por-litro': ({ rows }) => best(rows, ([, content, price]) => -first(price) / (first(content) * (content.endsWith(' L') ? 1000 : 1))),
  'jardin-con-fuente': ({ body }) => {
    const [a, b, d, price] = numbers(body)
    return Math.round((a * b - 3.14 * (d / 2) ** 2) * price)
  },
  'lamina-ampliada': ({ body, answer }) => {
    const [, , price, k] = numbers(body)
    return answer.startsWith('incorrecta') && first(answer.slice(answer.indexOf('$'))) === price * k * k ? answer : 'otra'
  },
  'vasos-de-un-dispensador': ({ body }) => {
    const [a, b, h, filled, glass] = numbers(body)
    return Math.floor((a * b * h * filled) / 100 / glass)
  },
  'piedras-en-un-acuario': ({ body }) => {
    const [a, b, before, n, after] = numbers(body)
    return (a * b * (after - before)) / n
  },
  'cerca-de-un-lote': ({ body }) => {
    const [ax, ay, bx, , , cy, scale] = numbers(body)
    return 2 * (bx - ax + cy - ay) * scale
  },
  'calle-paralela': ({ body, answer }) => {
    const [ax, ay, bx, by, cx, cy] = numbers(body)
    const [x, y] = numbers(answer)
    return (x - cx) * (by - ay) === (y - cy) * (bx - ax) ? answer : 'otra'
  },
  'escalera-y-ventana': ({ body, answer }) => {
    const [ladder, base, height] = numbers(body)
    const reach = Math.sqrt(ladder ** 2 - base ** 2)
    const [shown, missing] = numbers(answer)
    return reach < height && shown === reach && close(missing, height - reach) && answer.startsWith('incorrecta') ? answer : 'otra'
  },
  'tercer-lado-posible': ({ body, answer }) => {
    const [a, b] = numbers(body)
    const x = first(answer)
    return x > Math.abs(b - a) && x < a + b ? answer : 'otra'
  },
}

// Estas se comprueban en route.test.js.
const CHECKED_IN_ROUTE = [
  'bono-dos-condiciones', 'participacion', 'compra-condicionada', 'cobertura', 'comision-tramos',
  'ambos-con-ninguno', 'exactamente-uno', 'suman-mas-de-cien', 'tres-cursos',
  'dado-el-grupo', 'linea-con-mas-riesgo', 'dos-sin-devolver', 'ruleta-sin-memoria',
  'estimacion-por-zonas', 'muestra-representativa', 'margen-de-error', 'conclusion-valida',
]

test('las plantillas dan la respuesta que se calcula desde el caso', () => {
  for (const [topic, templates] of Object.entries(TEMPLATES.RC)) {
    for (const template of templates.filter((t) => !CHECKED_IN_ROUTE.includes(t.id))) {
      assert.ok(CHECKS[template.id], `falta la comprobación de ${template.id}`)
      for (let seed = 0; seed < 300; seed += 1) {
        const q = SABER.getQuestion(`VAR:RC:${topic}:${template.id}:${seed.toString(36)}`)
        const where = `${q.id} ${q.prompt}`
        const texts = q.options.map((o) => o.text)
        assert.equal(new Set(texts).size, 4, where)
        for (const cell of q.context.table?.rows.flat() ?? []) assert.doesNotMatch(cell, /^\d+\.\d{1,2}$/, where)
        assert.doesNotMatch([q.prompt, q.explanation, ...texts].join(), /NaN|undefined|Infinity|-\d|−\$/, where)
        const answer = q.options.find((o) => o.key === q.correctOption).text
        const expected = CHECKS[template.id]({ body: q.context.body, rows: q.context.table?.rows, prompt: q.prompt, answer })
        if (typeof expected === 'string') assert.equal(answer, expected, where)
        else assert.ok(close(first(answer), expected), `${where} → ${answer} ≠ ${expected}`)
      }
    }
  }
})

test('cada tema de RC tiene al menos cinco casos distintos', () => {
  for (const [topic, templates] of Object.entries(TEMPLATES.RC)) {
    assert.ok(templates.length >= 5, topic)
    assert.equal(new Set(templates.map((t) => t.id)).size, templates.length, topic)
  }
})
