import { useCallback, useEffect, useRef, useState } from 'react'
import { APP_EVENTS } from '../../core/events/eventBus.js'
import { appEvents } from '../../app/appEvents.js'

const SAVE_DELAY_MS = 600

/**
 * Estado que se guarda solo mientras escribes: espera una pausa para no sincronizar cada tecla, y guarda de una vez
 * al salir de la pantalla o al ocultar la app.
 * @returns {[value, update: (next) => void, error: string]}
 */
export function useSaved(load, save) {
  const [initial] = useState(() => {
    try {
      return { value: load(), error: '' }
    } catch (error) {
      return { value: null, error: error.message }
    }
  })
  const [value, setValue] = useState(initial.value)
  const [error, setError] = useState(initial.error)
  const latest = useRef(initial.value)
  const pending = useRef(null)
  const saver = useRef(save)

  const flush = useCallback(() => {
    if (pending.current === null) return
    clearTimeout(pending.current)
    pending.current = null
    try {
      saver.current(latest.current)
      setError('')
      appEvents.emit(APP_EVENTS.PROGRESS_SAVED)
    } catch (failure) {
      setError(`${failure.message}. Copia tu texto antes de salir.`)
    }
  }, [])

  const update = useCallback(
    (change) => {
      latest.current = change(latest.current)
      setValue(latest.current)
      clearTimeout(pending.current)
      pending.current = setTimeout(flush, SAVE_DELAY_MS)
    },
    [flush],
  )

  useEffect(() => {
    const onHide = () => document.visibilityState === 'hidden' && flush()
    document.addEventListener('visibilitychange', onHide)
    window.addEventListener('pagehide', flush)
    return () => {
      document.removeEventListener('visibilitychange', onHide)
      window.removeEventListener('pagehide', flush)
      flush()
    }
  }, [flush])

  return [value, update, error]
}
