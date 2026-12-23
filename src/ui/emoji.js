const segmenter = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null

/** Splits "🕗📞" into ["🕗", "📞"]; a family or flag sequence stays together. */
export function emojiParts(text) {
  const parts = segmenter ? [...segmenter.segment(text)].map((part) => part.segment) : [text]
  return parts.filter((part) => part.trim() !== '')
}

const EMOJI_ONLY = /^(?:\p{Extended_Pictographic}|\p{Emoji_Modifier}|\p{Regional_Indicator}|\uFE0F|\u200D|\u20E3)+$/u

/** True when the whole text is emoji (an option or a pair side drawn as a picture). */
export function isEmojiOnly(text) {
  return typeof text === 'string' && EMOJI_ONLY.test(text.replace(/\s/g, ''))
}
