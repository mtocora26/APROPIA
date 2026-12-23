import { useState } from 'react'
import { shuffle } from '../../../core/games/session.js'
import { FREQUENCY_SCALE } from '../../../content/games/index.js'

/** Order always → never on a 100 % → 0 % line. One attempt is recorded. */
function FrequencyScale({ onResult }) {
  const [bank, setBank] = useState(() => shuffle(FREQUENCY_SCALE.map((item) => item.word)))
  const [placed, setPlaced] = useState([])
  const [done, setDone] = useState(null)

  function check() {
    const ok = placed.join(' ') === FREQUENCY_SCALE.map((item) => item.word).join(' ')
    setDone(ok ? 'ok' : 'no')
    onResult({ ok, elegida: placed.join(' > '), correcta: FREQUENCY_SCALE.map((item) => item.word).join(' > ') })
  }
  function reset() {
    setBank(shuffle(FREQUENCY_SCALE.map((item) => item.word)))
    setPlaced([])
    setDone(null)
  }

  return (
    <div className="games-stage games-stage--col">
      <p className="games-lead">Ordena de «siempre» (100 %) a «nunca» (0 %).</p>
      <ol className="practice-scale" aria-label="Escala">
        {FREQUENCY_SCALE.map((item, i) => (
          <li key={item.word} className="practice-scale__step">
            <span className="practice-scale__pct">{item.percent} %</span>
            {placed[i] ? (
              <button type="button" className="games-word" disabled={done !== null} onClick={() => { setPlaced((all) => all.filter((_, at) => at !== i)); setBank((all) => [...all, placed[i]]) }}>{placed[i]}</button>
            ) : (
              <span className="practice-scale__empty" />
            )}
          </li>
        ))}
      </ol>
      <div className="games-bank" aria-label="Adverbios">
        {bank.map((word) => (
          <button key={word} type="button" className="games-word" disabled={done !== null} onClick={() => { setBank((all) => all.filter((item) => item !== word)); setPlaced((all) => [...all, word]) }}>{word}</button>
        ))}
      </div>
      <p className={`games-feedback${done ? ` games-feedback--${done}` : ''}`} aria-live="polite">
        {done === 'ok' ? 'Correcto: always → usually → often → sometimes → never' : done === 'no' ? 'Casi: mira la escala y vuelve a intentar.' : ''}
      </p>
      <div className="games-row">
        <button type="button" className="btn-primary" disabled={placed.length < FREQUENCY_SCALE.length || done !== null} onClick={check}>Revisar</button>
        <button type="button" className="btn-secondary" onClick={reset}>{done ? 'Otra vez' : 'Borrar'}</button>
      </div>
    </div>
  )
}

export default FrequencyScale
