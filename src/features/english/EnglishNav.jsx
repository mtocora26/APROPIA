import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { APLIKA_GAMES_PATH } from '../aplika/paths.js'
import { coursePath } from '../lessons/paths.js'
import { ENGLISH_COURSE_ID } from './useStudiedEnglish.js'
import './english.css'

const SECTIONS = [
  { to: '/ingles/plan', label: 'Mi plan' },
  { to: coursePath(ENGLISH_COURSE_ID), label: 'Módulos', end: true },
  { to: '/ingles/ruta', label: 'Ruta B1' },
  { to: '/ingles/pronunciacion', label: 'Pronunciación' },
  { to: '/ingles/estudiado', label: 'Lo estudiado' },
  { to: '/practica', label: 'Práctica' },
  { to: '/verbos', label: 'Verbos' },
  { to: '/flashcards', label: 'Flashcards' },
  { to: '/cuestionarios', label: 'Cuestionarios' },
  { to: APLIKA_GAMES_PATH, label: 'Juegos' },
]

/** Sections of the English route: modules, what was studied, practice, verbs and flashcards. */
function EnglishNav() {
  const ref = useRef(null)
  const { pathname } = useLocation()

  // En el celular el menú se desliza: la sección actual queda a la vista, sin mover la página.
  useEffect(() => {
    const nav = ref.current
    const current = nav?.querySelector('.active')
    if (current) nav.scrollLeft = current.offsetLeft - nav.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2
  }, [pathname])

  return (
    <nav ref={ref} className="english-nav" aria-label="Ruta de inglés">
      {SECTIONS.map(({ to, label, end }) => (
        <NavLink key={to} to={to} end={end} className="english-nav__link">
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

export default EnglishNav
