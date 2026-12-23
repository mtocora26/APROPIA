/** A short English phrase with its simple Spanish translation underneath (bilingual games). */
function Bi({ en, es, className = '' }) {
  return (
    <span className={`bi ${className}`.trim()}>
      <span className="bi__en">{en}</span>
      <span className="bi__es" lang="es">{es}</span>
    </span>
  )
}

export default Bi
