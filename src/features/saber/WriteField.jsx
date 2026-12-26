import DictationButton from '../../ui/DictationButton.jsx'

/** Campo para escribir, con su ayuda, un comienzo opcional y dictado donde el navegador lo permite. */
function WriteField({ id, label, help, value, onChange, rows = 3, starter, children }) {
  return (
    <div className="saber-write">
      <label htmlFor={id}>{label}</label>
      {help && <p id={`${id}-help`} className="saber-route__source">{help}</p>}
      <textarea id={id} className="field" rows={rows} value={value} aria-describedby={help ? `${id}-help` : undefined} onChange={(e) => onChange(e.target.value)} />
      <div className="saber-write__tools">
        {starter && !value.trim() && <button type="button" className="saber-link" onClick={() => onChange(starter)}>Usar un comienzo</button>}
        <DictationButton value={value} onChange={onChange} />
        {children}
      </div>
    </div>
  )
}

export default WriteField
