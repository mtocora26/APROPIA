const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * Splits `example` so the forms of `back` can be highlighted: the odd positions are the matches.
 * «Yesterday I went home.» + «went» → ['Yesterday I ', 'went', ' home.']; «went · gone» marks both forms.
 * Without a whole-word match the example comes back whole.
 */
export function highlightParts(example, back) {
  const forms = back.split(/\s*[·/]\s*/).filter(Boolean).map(escapeRegExp)
  if (forms.length === 0) return [example]
  return example.split(new RegExp(`\\b(${forms.join('|')})\\b`, 'gi'))
}

/** True when the text still has a blank («I ___ home»): reading it aloud would say nothing useful. */
export const hasBlank = (text) => text.includes('___')

/** The example as one spoken line: several sentences become consecutive ones. */
export const spokenExample = (example) => example.replace(/\s*\n\s*/g, ' ')
