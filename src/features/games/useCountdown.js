import { useCallback, useEffect, useState } from 'react'

/** Counts down `seconds`. `left` is a 0..1 fraction so a bar can use it directly. */
export function useCountdown(seconds) {
  const [endsAt, setEndsAt] = useState(null)
  const [left, setLeft] = useState(1)

  useEffect(() => {
    if (endsAt === null) return undefined
    const timer = setInterval(() => {
      const remaining = (endsAt - Date.now()) / (seconds * 1000)
      if (remaining <= 0) {
        setLeft(0)
        setEndsAt(null)
      } else {
        setLeft(remaining)
      }
    }, 100)
    return () => clearInterval(timer)
  }, [endsAt, seconds])

  const start = useCallback(() => {
    setLeft(1)
    setEndsAt(Date.now() + seconds * 1000)
  }, [seconds])
  const reset = useCallback(() => {
    setEndsAt(null)
    setLeft(1)
  }, [])

  return { left, running: endsAt !== null, finished: left === 0, start, reset }
}
