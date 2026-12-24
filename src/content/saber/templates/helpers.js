// Utilidades de las plantillas. Todo el azar sale de `rng`, para poder reconstruir la misma pregunta.
const number = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 })

export const units = (v) => number.format(Math.round(v))
export const decimal = (v) => number.format(v)
export const percent = (v) => `${number.format(v)} %`
export const range = (rng, from, to, step = 1) => from + step * Math.floor(rng() * ((to - from) / step + 1))
export const pick = (rng, list) => list[Math.floor(rng() * list.length)]

export function shuffled(rng, list) {
  const out = list.slice()
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

const gcd = (a, b) => (b ? gcd(b, a % b) : a)
export const fraction = (num, den) => `${num / gcd(num, den)}/${den / gcd(num, den)}`
