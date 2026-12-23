import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { APLIKA_ARCADE_PATH, APLIKA_CLASSES_PATH, APLIKA_GAMES_PATH, APLIKA_PATH, APLIKA_STUDENTS_PATH } from '../features/aplika/paths.js'
import { useAuth } from '../features/auth/authContext.js'
import UserMenu from '../features/auth/UserMenu.jsx'
import PlayerBadge from '../features/gamification/PlayerBadge.jsx'
import { NOTES_UPLOAD_PATH } from '../features/routes/paths.js'
import Logo from '../ui/Logo.jsx'

// "Rutas" stays lit inside a course, a lesson or a generated route.
const ROUTES_SECTIONS = ['/inicio', '/curso/', '/ruta/', '/clase/']

// Two sections: Aplika (the tutor's private area) and Plataforma (the global content).
const SECTIONS = [
  {
    id: 'aplika',
    label: 'Aplika',
    to: APLIKA_PATH,
    links: [
      { to: APLIKA_PATH, label: 'Panel', match: (path) => path === APLIKA_PATH },
      { to: APLIKA_CLASSES_PATH, label: 'Clases' },
      { to: APLIKA_GAMES_PATH, label: 'Juegos', match: (path) => path.startsWith(APLIKA_GAMES_PATH) || path.startsWith(APLIKA_ARCADE_PATH) },
      { to: APLIKA_STUDENTS_PATH, label: 'Estudiantes' },
    ],
  },
  {
    id: 'plataforma',
    label: 'Plataforma',
    to: '/inicio',
    links: [
      { to: '/inicio', label: 'Rutas', match: (path) => ROUTES_SECTIONS.some((prefix) => path.startsWith(prefix)) },
      { to: '/saber', label: 'Saber', match: (path) => path.startsWith('/saber') },
      { to: '/flashcards', label: 'Flashcards' },
    ],
  },
]

const activeSection = (path) => (path.startsWith(APLIKA_PATH) ? SECTIONS[0] : SECTIONS[1])

/**
 * App header. Without a session it is only the logo and "Entrar". With one: the two sections, the links of the
 * section you are in, and your account. On lessons and card reviews (`immersive`) it shrinks to the logo so the task
 * has the screen. Under 768px the links fold into a menu. In modo feria (`demo`) there is no navigation at all.
 */
function AppHeader({ stats, immersive, demo = false }) {
  const { pathname } = useLocation()
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const section = activeSection(pathname)

  if (immersive || demo || !user) {
    return (
      <header className="app-header app-header--compact">
        <Link to={demo ? '/feria' : '/'} className="app-brand" aria-label={demo ? 'APROPIA, presentación' : 'APROPIA, inicio'}>
          <Logo />
        </Link>
        {!user && !demo && !immersive && pathname !== '/login' && (
          <Link to="/login" className="app-nav__cta">Entrar</Link>
        )}
      </header>
    )
  }

  return (
    <header className={`app-header${open ? ' app-header--open' : ''}`}>
      <Link to="/" className="app-brand" aria-label="APROPIA, inicio">
        <Logo />
      </Link>

      <button type="button" className="app-header__toggle" aria-expanded={open} aria-controls="app-nav" onClick={() => setOpen((value) => !value)}>
        {open ? 'Cerrar' : 'Menú'}
      </button>

      {/* Any link inside closes the mobile menu. */}
      <div className="app-header__panel" id="app-nav" onClick={(event) => event.target.closest('a') && setOpen(false)}>
        <div className="app-modes" role="group" aria-label="Sección">
          {SECTIONS.map((item) => (
            <Link key={item.id} to={item.to} className="app-modes__item" aria-current={item.id === section.id ? 'true' : undefined}>
              {item.label}
            </Link>
          ))}
        </div>

        <nav aria-label={`Navegación: ${section.label}`} className="app-nav">
          {section.links.map(({ to, label, match }) => {
            const active = match ? match(pathname) : pathname.startsWith(to)
            return (
              <Link key={to} to={to} className={`app-nav__link${active ? ' app-nav__link--active' : ''}`} aria-current={active ? 'page' : undefined}>
                {label}
              </Link>
            )
          })}
        </nav>

        <div className="app-header__tools">
          {section.id === 'plataforma' && (
            <>
              <NavLink to={NOTES_UPLOAD_PATH} className={({ isActive }) => `app-nav__cta${isActive ? ' app-nav__cta--active' : ''}`}>
                Sube tus apuntes
              </NavLink>
              <PlayerBadge stats={stats} />
            </>
          )}
          <UserMenu />
        </div>
      </div>
    </header>
  )
}

export default AppHeader
