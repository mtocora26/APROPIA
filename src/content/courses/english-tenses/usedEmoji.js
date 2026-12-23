import { emojiParts } from '../../../ui/emoji.js'
import { ENGLISH_TENSES } from './index.js'
import { BANK_EMOJIS } from './pictureBank.js'

/** Every emoji the English course (and its picture bank) can draw, one by one. */
export function usedEmoji() {
  const found = new Set(BANK_EMOJIS.flatMap(emojiParts))
  const add = (text) => typeof text === 'string' && emojiParts(text).forEach((part) => found.add(part))

  for (const module of ENGLISH_TENSES.modules) {
    const exercises = [
      ...module.lessons.flatMap((lesson) => lesson.exercises),
      ...(module.reviewExercises ?? []),
      ...(module.writingExercises ?? []),
    ]
    exercises.forEach((exercise) => {
      add(exercise.picture)
      exercise.pairs?.flat().forEach(add)
    })
    for (const block of module.lessons.flatMap((lesson) => lesson.theory)) {
      block.items?.forEach((item) => add(item.emoji))
      block.events?.forEach((event) => add(event.emoji))
    }
  }
  return [...found].filter((emoji) => /\p{Extended_Pictographic}/u.test(emoji))
}
