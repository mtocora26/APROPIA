import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../features/auth/authContext.js'
import UserMenu from '../features/auth/UserMenu.jsx'
import PlayerBadge from '../features/gamification/PlayerBadge.jsx'
import Icon from '../ui/Icon.jsx'
import Logo from '../ui/Logo.jsx'
import { SECTIONS, sectionOf, TODAY_PATH } from './navigation.js'

/**
 * Top bar. Without a session it is only the logo and "Entrar". With one: the four sections (below 1024px they move to a
 * bar at the bottom, within reach of the thumb), the streak and the account. On lessons and card reviews (`immersive`)
 * it shrinks to the logo so the task has the screen. In modo feria (`demo`) there is no navigation at all.
 */
function AppHeader({ stats, immersive, demo = false }) {
  const { pathname } = useLocation()
  const { user } = useAuth()
  const current = sectionOf(pathname)

  if (immersive || demo || !user) {
    return (
      <header className="app-header app-header--compact">
        <Link to={demo ? '/feria' : '/'} className="app-brand" aria-label={demo ? 'APROPIA, presentación' : 'APROPIA, inicio'}>
          <Logo />
        </Link>
        {!user && !demo && !immersive && pathname !== '/login' && (
          <Link to="/login" className="app-header__cta">Entrar</Link>
        )}
      </header>
    )
  }

  return (
    <>
      <header className="app-top">
        <Link to={TODAY_PATH} className="app-brand" aria-label="APROPIA, inicio">
          <Logo />
        </Link>
        <nav className="app-sections" aria-label="Secciones">
          {SECTIONS.map((section) => (
            <Link key={section.id} to={section.to} className="app-section" aria-current={section === current ? 'true' : undefined}>
              {section.label}
            </Link>
          ))}
        </nav>
        <PlayerBadge stats={stats} />
        <UserMenu />
      </header>

      <nav className="app-tabbar" aria-label="Secciones">
        {SECTIONS.map((section) => (
          <Link key={section.id} to={section.to} className="app-tab" aria-current={section === current ? 'true' : undefined}>
            <Icon name={section.icon} />
            {section.label}
          </Link>
        ))}
      </nav>
    </>
  )
}

// How the side column was left, on this device.
const SIDE_KEY = 'apropia.__menu'

function readClosed() {
  try {
    return localStorage.getItem(SIDE_KEY) === 'iconos'
  } catch {
    return false
  }
}

/** Wide screens: the places of the current section, beside the page. It folds into a strip of icons. */
export function SideNav() {
  const { pathname } = useLocation()
  const [closed, setClosed] = useState(readClosed)
  const section = sectionOf(pathname)

  if (!section?.items.length) return null

  function toggle() {
    setClosed(!closed)
    try {
      localStorage.setItem(SIDE_KEY, closed ? '' : 'iconos')
    } catch {
      // Without storage it just opens again next time.
    }
  }

  return (
    <aside className={`app-side${closed ? ' app-side--closed' : ''}`}>
      <button type="button" className="app-side__toggle" onClick={toggle} aria-expanded={!closed} title={closed ? 'Mostrar el menú' : undefined}>
        <span aria-hidden="true">{closed ? '»' : '«'}</span>
        <span className={closed ? 'visually-hidden' : undefined}>{closed ? 'Mostrar el menú' : 'Ocultar'}</span>
      </button>
      <nav aria-label={section.label}>
        {section.items.map((item) => {
          const active = item.match(pathname)
          return (
            <Link key={item.to} to={item.to} className="app-link" aria-current={active ? 'page' : undefined} title={closed ? item.label : undefined}>
              <Icon name={item.icon} />
              <span className={closed ? 'visually-hidden' : undefined}>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}

export default AppHeader
