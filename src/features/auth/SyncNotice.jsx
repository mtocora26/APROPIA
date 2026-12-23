import { useEffect, useState } from 'react'
import { getSyncStatus, subscribeSyncStatus } from '../../core/storage/databaseSync.js'
import './auth.css'

const MESSAGES = {
  pending: 'Hay cambios que aún no se guardan en la base de datos. Se quedan en este navegador y se reintentan solos.',
  expired: 'Tu sesión terminó. Tus cambios siguen en este navegador: inicia sesión de nuevo para guardarlos.',
  conflict: 'Estos datos se cambiaron en otra pestaña o dispositivo, y se cargó la versión más nueva. Recarga la página. Tu versión quedó guardada en este navegador.',
}

/** Says when the saved data is not reaching the database, instead of failing silently. */
function SyncNotice() {
  const [status, setStatus] = useState(getSyncStatus)
  useEffect(() => subscribeSyncStatus(setStatus), [])

  const message = MESSAGES[status.state]
  if (!message) return null
  return (
    <div className="sync-notice" role="status">
      <span>{message}</span>
      {status.state === 'conflict' && <button type="button" onClick={() => window.location.reload()}>Recargar</button>}
      {status.state === 'expired' && <a href="/login">Iniciar sesión</a>}
    </div>
  )
}

export default SyncNotice
