import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { signOut } from '../../core/auth/authClient.js'
import { clearSyncedKeys, isDatabaseConnected } from '../../core/storage/databaseSync.js'
import Icon from '../../ui/Icon.jsx'
import { LANDING_PATH } from '../routes/paths.js'
import { useAuth } from './authContext.js'

/** Header menu of the signed-in tutor: who is signed in, what is APROPIA, sign out. */
function UserMenu() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return undefined
    const close = (event) => {
      if (event.type === 'keydown' ? event.key === 'Escape' : !root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  if (!user) return null

  async function handleSignOut() {
    await signOut().catch(() => {})
    // The data lives in the database: do not leave it readable in this browser for the next person.
    if (isDatabaseConnected()) clearSyncedKeys()
    window.location.assign('/login')
  }

  return (
    <div className="profile" ref={root}>
      <button type="button" className="profile__button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((value) => !value)}>
        <span className="profile__avatar" aria-hidden="true">{user.usuario.slice(0, 1).toUpperCase()}</span>
        <span className="profile__name">{user.usuario}</span>
        <span className="visually-hidden">, cuenta</span>
        <Icon name="chevron" size={16} />
      </button>
      {open && (
        <div className="profile__panel" id={panelId} onClick={(event) => event.target.closest('a') && setOpen(false)}>
          <p className="profile__heading">Cuenta</p>
          <Link to={LANDING_PATH} className="profile__link">Qué es APROPIA</Link>
          <button type="button" className="profile__link" onClick={handleSignOut}>Cerrar sesión</button>
        </div>
      )}
    </div>
  )
}

export default UserMenu
