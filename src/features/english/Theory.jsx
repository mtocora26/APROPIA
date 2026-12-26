/** Ficha plegable con la explicación. */
function Theory({ title = 'Teoría', blocks, open = false }) {
  return (
    <details className="pron__theory" open={open || undefined}>
      <summary>{title}</summary>
      {blocks.map((block) => (
        <section key={block.title}>
          <h3>{block.title}</h3>
          <p>{block.body}</p>
          {block.examples && <p className="pron__muted" lang="en">{block.examples}</p>}
        </section>
      ))}
    </details>
  )
}

export default Theory
