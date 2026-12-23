import EmojiPicture from './EmojiPicture.jsx'
import { isEmojiOnly } from './emoji.js'

/** What a tile shows: the text, or the picture when the option is only emoji (still named for screen readers). */
function OptionContent({ value }) {
  if (!isEmojiOnly(value)) return value

  return (
    <span role="img" aria-label={value} className="tile__pictures">
      <EmojiPicture emoji={value} className="tile__img" />
    </span>
  )
}

export default OptionContent
