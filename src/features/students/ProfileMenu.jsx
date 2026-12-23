import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ADMIN_STUDENT_ID } from '../../core/students/studentModel.js'
import Icon from '../../ui/Icon.jsx'
import { APLIKA_STUDENTS_PATH } from '../aplika/paths.js'
import { useStudents } from './studentContext.js'

const displayName = (student) => (student.id === ADMIN_STUDENT_ID ? 'Tutor' : student.name)

/** Header profile button: shows the active student and opens the list to switch or manage. */
function ProfileMenu() {
  const { students, activeStudent, switchStudent } = useStudents()
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return undefined

    const close = (event) => {
      if (event.type === 'keydown' ? event.key === 'Escape' : !root.current?.contains(event.target)) {
        setOpen(false)
        if (event.type === 'keydown') root.current?.querySelector('button')?.focus()
      }
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  return (
    <div className="profile" ref={root}>
      <button
        type="button"
        className="profile__button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="profile__avatar" aria-hidden="true">{displayName(activeStudent).slice(0, 1)}</span>
        <span className="profile__name">{displayName(activeStudent)}</span>
        <span className="visually-hidden">, perfil activo</span>
        <Icon name="chevron" size={16} />
      </button>

      {open && (
        <div className="profile__panel" id={panelId} onClick={(event) => event.target.closest('a, [data-pick]') && setOpen(false)}>
          <p className="profile__heading">Perfil</p>
          <ul className="profile__list">
            {students.map((student) => {
              const active = student.id === activeStudent.id
              return (
                <li key={student.id}>
                  <button
                    type="button"
                    data-pick
                    className={`profile__option${active ? ' profile__option--active' : ''}`}
                    aria-current={active ? 'true' : undefined}
                    onClick={() => switchStudent(student.id)}
                  >
                    <span className="profile__avatar" aria-hidden="true">{displayName(student).slice(0, 1)}</span>
                    <span className="profile__option-text">
                      <span>{displayName(student)}</span>
                      {student.id === ADMIN_STUDENT_ID && <small>Acceso libre</small>}
                    </span>
                    {active && <Icon name="check" size={18} />}
                  </button>
                </li>
              )
            })}
          </ul>
          <Link to={APLIKA_STUDENTS_PATH} className="profile__link">
            <Icon name="users" size={18} /> Gestionar estudiantes
          </Link>
        </div>
      )}
    </div>
  )
}

export default ProfileMenu
