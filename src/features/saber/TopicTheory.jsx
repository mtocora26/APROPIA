/** Las partes de la ficha de un tema, para leerlas en la ruta o en mitad de la práctica. */
export function Example({ example }) {
  return (
    <>
      <p>{example.enunciado}</p>
      <ol>{example.solucion.map((paso) => <li key={paso}>{paso}</li>)}</ol>
    </>
  )
}

function TopicTheory({ topic }) {
  return (
    <>
      <p>{topic.idea}</p>
      <h4>Cómo se hace</h4>
      <ol>{topic.pasos.map((paso) => <li key={paso}>{paso}</li>)}</ol>
      {[topic.ejemplo, ...(topic.masEjemplos ?? [])].map((example) => (
        <div key={example.enunciado}>
          <h4>Ejemplo resuelto</h4>
          <Example example={example} />
        </div>
      ))}
      <h4>Trampa típica</h4>
      <p>{topic.trampa}</p>
    </>
  )
}

export default TopicTheory
