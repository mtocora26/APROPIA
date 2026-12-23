import { useState } from 'react'
import { shuffled } from './clockLogic.js'
import { SENTENCES } from './gamesData.js'

function deal(index) {
  const sentence = SENTENCES[index]
  let bank = shuffled(sentence)
  for (let i = 0; i < 10 && bank.join('|') === sentence.join('|'); i += 1) bank = shuffled(sentence)
  return { index, placed: [], bank, feedback: null, shake: 0 }
}

/** Students tell the tutor which word to tap first, second… to practice word order. */
function SentenceBuilder() {
  const [state, setState] = useState(() => deal(0))
  const sentence = SENTENCES[state.index]

  function place(word, at) {
    setState((s) => ({ ...s, bank: s.bank.filter((_, i) => i !== at), placed: [...s.placed, word], feedback: null }))
  }
  function unplace(word, at) {
    setState((s) => ({ ...s, placed: s.placed.filter((_, i) => i !== at), bank: [...s.bank, word], feedback: null }))
  }
  function check() {
    const ok = state.placed.join('|') === sentence.join('|')
    setState((s) => ({ ...s, feedback: ok ? 'ok' : 'no', shake: ok ? s.shake : s.shake + 1 }))
  }
  const written = `${sentence.join(' ')}${sentence.at(-1).endsWith('?') ? '' : '.'}`

  return (
    <div className="games-stage games-stage--col">
      <p className="games-lead">Díganme qué palabra tocar primero, segundo, tercero…</p>
      <div className="games-line" key={state.shake} data-shake={state.shake > 0 && state.feedback === 'no' ? '' : undefined} aria-label="Your sentence">
        {state.placed.map((word, i) => (
          <button key={`${word}-${i}`} type="button" className="games-word" onClick={() => unplace(word, i)}>{word}</button>
        ))}
      </div>
      <div className="games-bank" aria-label="Word bank">
        {state.bank.map((word, i) => (
          <button key={`${word}-${i}`} type="button" className="games-word" onClick={() => place(word, i)}>{word}</button>
        ))}
      </div>
      <p className={`games-feedback${state.feedback ? ` games-feedback--${state.feedback}` : ''}`} aria-live="polite">
        {state.feedback === 'ok' ? `Great! ${written}` : state.feedback === 'no' ? 'Try again!' : ''}
      </p>
      <div className="games-row">
        <button type="button" className="btn-primary" onClick={check} disabled={state.bank.length > 0}>Revisar</button>
        <button type="button" className="btn-secondary" onClick={() => setState((s) => ({ ...s, bank: [...s.bank, ...s.placed], placed: [], feedback: null }))}>Borrar</button>
        <button type="button" className="btn-secondary" onClick={() => setState(deal((state.index + 1) % SENTENCES.length))}>Siguiente frase</button>
        <span className="games-count">Frase {state.index + 1} de {SENTENCES.length}</span>
      </div>
    </div>
  )
}

export default SentenceBuilder
