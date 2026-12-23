import { useEffect, useState } from 'react'

/** El aviso de «instalar» que Chrome en Android ofrece una vez; `install()` lo muestra. `null` si no se puede. */
export function useInstallPrompt() {
  const [event, setEvent] = useState(null)

  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault()
      setEvent(e)
    }
    const onInstalled = () => setEvent(null)
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (!event) return null
  return async () => {
    event.prompt()
    await event.userChoice
    setEvent(null)
  }
}
