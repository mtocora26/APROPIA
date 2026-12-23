/** -ing form of a base verb: make → making, stop → stopping, die → dying, study → studying. */
export function ingOf(base) {
  if (base === 'begin' || base === 'forget') return `${base}${base.at(-1)}ing` // sílaba final tónica: beginning
  if (base.endsWith('ie')) return `${base.slice(0, -2)}ying`
  if (base.endsWith('e') && base !== 'be') return `${base.slice(0, -1)}ing`
  // Una sílaba consonante-vocal-consonante duplica la última (run → running, but not play → playing).
  if (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(base) && base.length <= 4) return `${base}${base.at(-1)}ing`
  return `${base}ing`
}
