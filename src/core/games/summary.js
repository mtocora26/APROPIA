/**
 * Resumen de una sesión por etiqueta, para llenar la hoja CEFR:
 * 80 % o más → Dominio; menos → Reforzar, con el error que más se repitió.
 */

export const DOMINIO_FROM = 80
export const ESTADOS = { dominio: 'Dominio', refuerzo: 'Reforzar' }

export function estadoFor(percent) {
  return percent >= DOMINIO_FROM ? 'dominio' : 'refuerzo'
}

/** The wrong answer chosen most often, with how many times; null if there was none. */
function repeatedError(misses) {
  const counts = new Map()
  for (const miss of misses) {
    const key = `${miss.elegida}\u0000${miss.correcta}`
    counts.set(key, { miss, times: (counts.get(key)?.times ?? 0) + 1 })
  }
  const top = [...counts.values()].sort((a, b) => b.times - a.times)[0]
  return top ? { elegida: top.miss.elegida, correcta: top.miss.correcta, times: top.times } : null
}

/**
 * @param {object[]} results Result[] (see session.js); repeats are left out of the percentage
 * @returns {{etiqueta: string, total: number, aciertos: number, porcentaje: number,
 *            estado: 'dominio'|'refuerzo', error: object|null}[]} weakest first
 */
export function summarize(results) {
  const groups = new Map()
  for (const result of results) {
    if (result.repeticion) continue
    for (const etiqueta of result.etiquetas ?? [result.etiqueta]) {
      if (!groups.has(etiqueta)) groups.set(etiqueta, [])
      groups.get(etiqueta).push(result)
    }
  }
  return [...groups.entries()]
    .map(([etiqueta, items]) => {
      const aciertos = items.filter((item) => item.ok).length
      const porcentaje = Math.round((aciertos / items.length) * 100)
      const estado = estadoFor(porcentaje)
      return {
        etiqueta,
        total: items.length,
        aciertos,
        porcentaje,
        estado,
        error: estado === 'refuerzo' ? repeatedError(items.filter((item) => !item.ok)) : null,
      }
    })
    .sort((a, b) => a.porcentaje - b.porcentaje || a.etiqueta.localeCompare(b.etiqueta))
}

/** Names of those who answered, in order of first answer. */
export function playersIn(results) {
  return [...new Set(results.map((result) => result.quien).filter(Boolean))]
}

/** Results of one student, or all of them when `quien` is empty. */
export function byPlayer(results, quien) {
  return quien ? results.filter((result) => result.quien === quien) : results
}

/** Plain text to paste in the CEFR sheet. `labels` maps etiqueta → readable name. */
export function sheetText(summary, { titulo = '', labels = {} } = {}) {
  const lines = summary.map((row) => {
    const name = labels[row.etiqueta] ?? row.etiqueta
    const base = `${name}: ${row.aciertos}/${row.total} (${row.porcentaje} %) · ${ESTADOS[row.estado]}`
    return row.error ? `${base}. Eligió «${row.error.elegida}» en vez de «${row.error.correcta}» (${row.error.times} ${row.error.times === 1 ? 'vez' : 'veces'}).` : base
  })
  return [titulo, ...lines].filter(Boolean).join('\n')
}
