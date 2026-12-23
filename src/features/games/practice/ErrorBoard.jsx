import { useState } from 'react'
import { boardQuestion } from '../../../core/games/review.js'

const EMPTY = { dijo: '', mejor: '', motivo: '', en: '', es: '' }

/** Teacher's quick form during the class: what she said / better / why. Each row becomes a question of the game. */
function ErrorBoard({ labels, rows, onAdd }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const [problem, setProblem] = useState('')

  function set(key) {
    return (event) => setForm((all) => ({ ...all, [key]: event.target.value }))
  }

  function submit(event) {
    event.preventDefault()
    try {
      boardQuestion(form, rows.length)
    } catch (error) {
      setProblem(error.message)
      return
    }
    setProblem('')
    onAdd(form)
    setForm(EMPTY)
  }

  return (
    <section className="error-board" aria-label="Tablero de errores">
      <button type="button" className="btn-secondary" aria-expanded={open} onClick={() => setOpen(!open)}>
        Tablero de errores{rows.length > 0 ? ` · ${rows.length}` : ''}
      </button>
      {open && (
        <form className="error-board__form" onSubmit={submit}>
          <label>Lo que dijo<input className="field" value={form.dijo} onChange={set('dijo')} autoComplete="off" /></label>
          <label>Mejor<input className="field" value={form.mejor} onChange={set('mejor')} autoComplete="off" /></label>
          <label>
            Tipo de error
            <select className="field" value={form.motivo} onChange={set('motivo')}>
              <option value="">Elige uno</option>
              {Object.entries(labels).map(([tag, name]) => <option key={tag} value={tag}>{name.es}</option>)}
            </select>
          </label>
          <label>Por qué (inglés)<input className="field" value={form.en} onChange={set('en')} autoComplete="off" /></label>
          <label>Por qué (español)<input className="field" value={form.es} onChange={set('es')} autoComplete="off" /></label>
          {problem && <p className="games-feedback games-feedback--no" role="alert">{problem}</p>}
          <button type="submit" className="btn-primary">Agregar al juego</button>
          {rows.length > 0 && <p className="error-board__count">Ya en el juego: {rows.map((row) => row.dijo).join(' · ')}</p>}
        </form>
      )}
    </section>
  )
}

export default ErrorBoard
