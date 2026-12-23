import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { migrateLegacyStorage } from '../core/storage/legacyKeys.js'
import { fetchSession } from '../core/auth/authClient.js'
import { startDatabaseSync } from '../core/storage/databaseSync.js'
import '@fontsource/chakra-petch/400.css'
import '@fontsource/chakra-petch/600.css'
import '@fontsource/chakra-petch/700.css'
import '@fontsource/barlow/400.css'
import '@fontsource/barlow/500.css'
import '@fontsource/barlow/600.css'
import '../index.css'
import App from './App.jsx'

// The app used to be called Tukola; move its saved data before anything reads it.
try {
  migrateLegacyStorage(globalThis.localStorage)
} catch {
  // Storage unavailable: the app reports it where it reads the data.
}

// Only with a session: pull the saved data from MongoDB before the first render. Offline it is a no-op.
const user = await fetchSession()
if (user) await startDatabaseSync()

// PWA: instalable y con avisos. Solo en producción, para que el desarrollo no sirva páginas guardadas.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}))
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App user={user} />
  </StrictMode>,
)
