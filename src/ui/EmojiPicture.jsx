import { useState } from 'react'
import { openMojiName } from '../content/courses/english-tenses/pictureBank.js'
import { emojiParts } from './emoji.js'

/** One emoji drawn with its OpenMoji SVG (CC BY-SA 4.0); falls back to the native emoji if the file is missing. */
function OneEmoji({ emoji, className }) {
  const [failed, setFailed] = useState(false)
  if (failed) return emoji

  return (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}img/openmoji/${openMojiName(emoji)}.svg`}
      alt=""
      onError={() => setFailed(true)}
    />
  )
}

/** One or several emoji ("🕗📞") side by side. Decorative: give the parent its accessible name. */
function EmojiPicture({ emoji, className }) {
  return emojiParts(emoji).map((part, index) => <OneEmoji key={`${index}${part}`} emoji={part} className={className} />)
}

export default EmojiPicture
