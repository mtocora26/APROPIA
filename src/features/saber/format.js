/** 83000 → "1:23". */
export function formatClock(ms) {
  const total = Math.max(0, Math.round(ms / 1000))
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

/** 83000 → "83 s". */
export const formatSeconds = (ms) => (ms == null ? '–' : `${Math.round(ms / 1000)} s`)

export const formatPercent = (ratio) => (ratio == null ? '–' : `${Math.round(ratio * 100)} %`)

export const MODE_LABELS = {
  today: 'Hoy',
  practice: 'Práctica libre',
  simulation: 'Simulacro',
  express: 'Exprés',
  review: 'Repaso',
  training: 'Entrenamiento',
  simulacro2: 'Simulacro 2026-2',
}
