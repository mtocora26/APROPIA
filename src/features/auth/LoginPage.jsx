import { useState } from 'react'
import { Navigate, useSearchParams } from 'react-router-dom'
import { signIn } from '../../core/auth/authClient.js'
import { TODAY_PATH } from '../../app/navigation.js'
import { useAuth } from './authContext.js'
import './auth.css'

/** Only paths of this app: "//evil.com" or "https://…" must not work as a destination. */
function safeNext(value) {
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') && !value.startsWith('/login') ? value : TODAY_PATH
}

function LoginPage() {
  const { user } = useAuth()
  const [params] = useSearchParams()
  const next = safeNext(params.get('next'))
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to={next} replace />

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await signIn(usuario, password)
      // A full load: the data from the database is pulled before the app draws (see main.jsx).
      window.location.assign(next)
    } catch (failure) {
      setError(failure.message)
      setBusy(false)
    }
  }

  return (
    <section className="login">
      <h1>Iniciar sesión</h1>
      <p className="login__lead">Entra para usar Aplika y guardar tu progreso en tu cuenta.</p>
      <form className="login__form" onSubmit={handleSubmit}>
        <label>
          Usuario
          <input value={usuario} onChange={(event) => setUsuario(event.target.value)} autoComplete="username" autoCapitalize="none" spellCheck="false" required autoFocus />
        </label>
        <label>
          Contraseña
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
        </label>
        {error && <p className="login__error" role="alert">{error}</p>}
        <button type="submit" disabled={busy}>{busy ? 'Entrando…' : 'Entrar'}</button>
      </form>
    </section>
  )
}

export default LoginPage
