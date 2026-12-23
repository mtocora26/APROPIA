import { useState } from 'react'
import { missedQuestions } from '../../../core/games/review.js'
import Bi from './Bi.jsx'
import ReviewMistakes from './ReviewMistakes.jsx'
import { byPlayer, ESTADOS, playersIn, sheetText, summarize } from '../../../core/games/summary.js'

/** Per etiqueta: % of hits, Dominio / Reforzar and the repeated mistake. Whole class or one student. */
function RoundSummary({ game, bank, results, onAgain, hasMore }) {
  const [reviewing, setReviewing] = useState(false)
  const [quien, setQuien] = useState('')
  const [copied, setCopied] = useState(false)
  const names = playersIn(results)
  const summary = summarize(byPlayer(results, quien))

  async function copy() {
    try {
      await navigator.clipboard.writeText(sheetText(summary, { titulo: [game.titulo, quien].filter(Boolean).join(' · '), labels: game.etiquetas }))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const missed = missedQuestions(results, bank)
  const log = results.filter((result) => !result.ok)

  if (reviewing) return <ReviewMistakes game={game} questions={missed} onBack={() => setReviewing(false)} />

  return (
    <div className="games-stage games-stage--col practice-summary">
      <h2>{game.bilingue ? <Bi en="Round summary" es="Resumen de la ronda" /> : 'Resumen de la ronda'}</h2>
      {names.length > 0 && (
        <div className="practice-modes" role="group" aria-label="Ver resumen de">
          {['', ...names].map((name) => (
            <button key={name || 'clase'} type="button" className="practice-chip" aria-pressed={name === quien} onClick={() => { setQuien(name); setCopied(false) }}>
              {name || (names.length === 1 ? names[0] : 'Toda la clase')}
            </button>
          ))}
        </div>
      )}
      <ul className="practice-rows">
        {summary.map((row, index) => (
          <li key={`${quien}-${row.etiqueta}`} className="practice-row" data-estado={row.estado} style={{ '--i': index }}>
            <div className="practice-row__head">
              {game.bilingue && game.etiquetasBi?.[row.etiqueta]
                ? <Bi en={game.etiquetasBi[row.etiqueta].en} es={game.etiquetasBi[row.etiqueta].es} />
                : <span>{game.etiquetas[row.etiqueta] ?? row.etiqueta}</span>}
              <span className="practice-row__pct">{row.aciertos}/{row.total} · {row.porcentaje} %</span>
              <span className="practice-row__estado">
                {game.bilingue
                  ? row.estado === 'dominio'
                    ? <Bi en="You know this well." es="Ya lo dominas." />
                    : <Bi en="Let’s practice this one more." es="Practiquemos esto un poco más." />
                  : ESTADOS[row.estado]}
              </span>
            </div>
            <div className="practice-row__bar"><span style={{ '--pct': row.porcentaje / 100 }} /></div>
            {row.error && (
              <p className="practice-row__error">
                Eligió «{row.error.elegida}» en vez de «{row.error.correcta}» ({row.error.times} {row.error.times === 1 ? 'vez' : 'veces'}).
              </p>
            )}
          </li>
        ))}
      </ul>
      {game.bilingue && log.length > 0 && (
        <details className="practice-log">
          <summary><Bi en="Mistake log" es="Registro de errores" /></summary>
          <ul>
            {log.map((result, index) => (
              <li key={`${result.id}-${index}`}>
                {new Date(result.hora).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', second: '2-digit' })} · {result.id} · «{result.elegida}» → «{result.correcta}» · {game.etiquetas[result.etiqueta] ?? result.etiqueta}
              </li>
            ))}
          </ul>
        </details>
      )}
      <div className="games-row">
        {game.bilingue && !game.sinRepetir && missed.length > 0 && (
          <button type="button" className="btn-secondary" onClick={() => setReviewing(true)}><Bi en="Review your mistakes" es="Revisa tus errores" /></button>
        )}
        {!(game.sinRepetir && !hasMore) && (
          <button type="button" className="btn-primary" onClick={onAgain}>
            {game.bilingue ? (hasMore ? <Bi en="Next round" es="Otra ronda" /> : <Bi en="Start again" es="Empezar de nuevo" />) : hasMore ? 'Otra ronda' : 'Empezar de nuevo'}
          </button>
        )}
        <button type="button" className="btn-secondary" onClick={copy}>{copied ? 'Copiado' : 'Copiar para la hoja CEFR'}</button>
      </div>
    </div>
  )
}

export default RoundSummary
