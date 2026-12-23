import Bi from './Bi.jsx'

/** Why-feedback of the bilingual games: English with its Spanish translation under it, no theory. */
function BilingualFeedback({ question, ok, chosen, labels = {} }) {
  const detail = question.detalle
  const pickedValue = detail?.[chosen]?.valor
  const verdict = ok
    ? { en: 'Correct.', es: 'Correcto.' }
    : pickedValue === 'tambien'
      ? { en: 'Both are correct, but this one fits better here.', es: 'Las dos son correctas, pero esta encaja mejor aquí.' }
      : { en: 'Not quite.', es: 'No exactamente.' }

  return (
    <div className="practice-why" aria-live="polite">
      <p className={`games-feedback games-feedback--${ok ? 'ok' : 'no'}`}><Bi en={verdict.en} es={verdict.es} /></p>
      {detail && (
        <ul className="practice-why__list">
          {question.opciones.map((option) => (
            <li key={option} className="practice-why__item" data-valor={detail[option].valor} data-picked={option === chosen ? '' : undefined}>
              <b>{option}</b>
              {detail[option].valor === 'no' && <Bi en="This one does not fit." es="Esta no encaja." className="practice-why__tag" />}
              <Bi en={detail[option].por_que.en} es={detail[option].por_que.es} />
            </li>
          ))}
        </ul>
      )}
      {question.motivo && (
        <p className="practice-why__fix">
          <b>{question.correccion}</b>
          {labels[question.motivo] && <Bi en={labels[question.motivo].en} es={labels[question.motivo].es} />}
        </p>
      )}
      {!detail && question.respuesta_es && (
        <p className="practice-why__fix">
          <b>{question.enunciado}</b>
          <Bi en={question.respuesta} es={question.respuesta_es} />
        </p>
      )}
      {question.explicacion?.en && <Bi en={question.explicacion.en} es={question.explicacion.es} className="practice-explain" />}
    </div>
  )
}

export default BilingualFeedback
