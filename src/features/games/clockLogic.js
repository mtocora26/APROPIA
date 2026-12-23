// Pure helpers for the clock games: how a time is written and said in English.

const HOUR_WORDS = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven']
const MINUTE_WORDS = {
  5: 'oh five', 10: 'ten', 15: 'fifteen', 20: 'twenty', 25: 'twenty-five', 30: 'thirty',
  35: 'thirty-five', 40: 'forty', 45: 'forty-five', 50: 'fifty', 55: 'fifty-five',
}

export const LEVELS = [
  { id: 1, label: 'Fácil', hint: "o'clock y half past", minutes: [0, 30] },
  { id: 2, label: 'Medio', hint: '+ quarter past / to', minutes: [0, 15, 30, 45] },
  { id: 3, label: 'Difícil', hint: 'cualquier hora', minutes: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55] },
]

export function hourWord(hour) {
  return HOUR_WORDS[hour % 12]
}

/** "seven thirty", "six oh five", "three o'clock". */
export function numericPhrase(hour, minute) {
  return minute === 0 ? `${hourWord(hour)} o’clock` : `${hourWord(hour)} ${MINUTE_WORDS[minute]}`
}

/** The natural way: "half past seven", "quarter to eight", otherwise the numeric form. */
export function spokenPhrase(hour, minute) {
  if (minute === 15) return `quarter past ${hourWord(hour)}`
  if (minute === 30) return `half past ${hourWord(hour)}`
  if (minute === 45) return `quarter to ${hourWord(hour + 1)}`
  return numericPhrase(hour, minute)
}

export function digital(hour, minute) {
  return `${hour}:${String(minute).padStart(2, '0')}`
}

/** A random time for the level, never equal to `previous`. `random` is injectable for tests. */
export function randomTime(levelId, previous, random = Math.random) {
  const { minutes } = LEVELS.find((level) => level.id === levelId) ?? LEVELS[1]
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const time = { h: 1 + Math.floor(random() * 12), m: minutes[Math.floor(random() * minutes.length)] }
    if (!previous || time.h !== previous.h || time.m !== previous.m) return time
  }
  return { h: previous?.h === 1 ? 2 : 1, m: minutes[0] }
}

/** Degrees clockwise from 12 for each hand. */
export function handAngles(hour, minute) {
  return { hour: ((hour % 12) + minute / 60) * 30, minute: minute * 6 }
}

/** Minute (multiple of 5) pointed at by an angle in degrees. */
export function minuteFromAngle(degrees) {
  return (Math.round((((degrees % 360) + 360) % 360) / 30) * 5) % 60
}

/** Moving the minute hand past 12 also moves the hour, in either direction. */
export function moveMinute({ h, m }, nextMinute) {
  if (nextMinute === m) return { h, m }
  if (m >= 45 && nextMinute <= 15) return { h: (h % 12) + 1, m: nextMinute }
  if (m <= 15 && nextMinute >= 45) return { h: ((h + 10) % 12) + 1, m: nextMinute }
  return { h, m: nextMinute }
}

/** "What time do you have lunch?" → "I have lunch at twelve thirty." */
export function routineAnswer(verb, hour, minute) {
  return `I ${verb} at ${numericPhrase(hour, minute)}.`
}

export function shuffled(items, random = Math.random) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
