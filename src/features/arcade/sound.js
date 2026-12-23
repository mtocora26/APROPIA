/**
 * Chiptune effects with WebAudio: square and triangle waves, no files.
 * The mute switch is a setting of this device (not of a student), kept outside the synced `apropia.*` keys.
 */

const MUTE_KEY = 'arcade.silencio'
let context = null

export function isMuted() {
  try {
    return localStorage.getItem(MUTE_KEY) === '1'
  } catch {
    return false
  }
}

export function setMuted(muted) {
  try {
    localStorage.setItem(MUTE_KEY, muted ? '1' : '0')
  } catch {
    // The switch still works for this visit.
  }
}

function audio() {
  if (typeof window === 'undefined' || !(window.AudioContext || window.webkitAudioContext)) return null
  context ??= new (window.AudioContext || window.webkitAudioContext)()
  if (context.state === 'suspended') context.resume().catch(() => {})
  return context
}

/** Plays notes [frequency Hz, duration s] one after the other. */
function tune(notes, { type = 'square', volume = 0.08 } = {}) {
  if (isMuted()) return
  const ctx = audio()
  if (!ctx) return
  let at = ctx.currentTime
  for (const [frequency, duration] of notes) {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(frequency, at)
    gain.gain.setValueAtTime(volume, at)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + duration)
    osc.connect(gain).connect(ctx.destination)
    osc.start(at)
    osc.stop(at + duration)
    at += duration * 0.9
  }
}

export const sfx = {
  blip: () => tune([[660, 0.06]]),
  back: () => tune([[440, 0.06], [330, 0.08]]),
  correct: () => tune([[523, 0.08], [659, 0.08], [784, 0.08], [1047, 0.16]]),
  wrong: () => tune([[220, 0.12], [185, 0.12], [147, 0.22]], { type: 'triangle', volume: 0.12 }),
  door: () => tune([[196, 0.05], [262, 0.05], [330, 0.05], [392, 0.08]], { type: 'triangle', volume: 0.1 }),
  hint: () => tune([[880, 0.05], [988, 0.08]]),
  fanfare: () => tune([[523, 0.1], [523, 0.1], [523, 0.1], [698, 0.3], [880, 0.1], [784, 0.1], [1047, 0.4]]),
}
