import { useEffect, useRef, useState } from 'react'
import ClockFace from './ClockFace.jsx'
import { shuffled, spokenPhrase } from './clockLogic.js'
import { MEMORY_PAIRS } from './gamesData.js'

function newDeck() {
  return shuffled(
    MEMORY_PAIRS.flatMap((time, key) => [
      { key, kind: 'clock', time },
      { key, kind: 'text', time },
    ]),
  ).map((card, id) => ({ ...card, id }))
}

/** Find the clock and its time in words. The tutor flips the cards the students call out. */
function MemoryMatch() {
  const [cards, setCards] = useState(newDeck)
  const [open, setOpen] = useState([])
  const [found, setFound] = useState([])
  const [moves, setMoves] = useState(0)
  const timeout = useRef(null)

  useEffect(() => () => clearTimeout(timeout.current), [])

  function flip(id) {
    if (open.length === 2 || open.includes(id) || found.includes(cards[id].key)) return
    const nextOpen = [...open, id]
    setOpen(nextOpen)
    if (nextOpen.length < 2) return
    setMoves((m) => m + 1)
    const [a, b] = nextOpen.map((i) => cards[i])
    const match = a.key === b.key
    timeout.current = setTimeout(() => {
      if (match) setFound((f) => [...f, a.key])
      setOpen([])
    }, match ? 500 : 1400)
  }

  function restart() {
    clearTimeout(timeout.current)
    setCards(newDeck())
    setOpen([])
    setFound([])
    setMoves(0)
  }

  const finished = found.length === MEMORY_PAIRS.length

  return (
    <div className="games-stage">
      <div className="games-side games-side--narrow">
        <p className="games-lead">Encuentren el reloj y su hora. Digan dos números de carta.</p>
        <p className="games-say" role="status">
          {finished ? `¡Lo lograron en ${moves} intentos!` : `Intentos: ${moves} · Parejas: ${found.length}/${MEMORY_PAIRS.length}`}
        </p>
        <button type="button" className="btn-primary" onClick={restart}>Nuevo juego</button>
      </div>
      <div className="games-grid">
        {cards.map((card) => {
          const done = found.includes(card.key)
          const up = done || open.includes(card.id)
          return (
            <button
              key={card.id}
              type="button"
              className={`games-card${up ? ' games-card--up' : ''}${done ? ' games-card--done' : ''}`}
              aria-label={up ? undefined : `Carta ${card.id + 1}`}
              onClick={() => flip(card.id)}
            >
              {up ? (card.kind === 'clock' ? <ClockFace h={card.time.h} m={card.time.m} /> : spokenPhrase(card.time.h, card.time.m)) : card.id + 1}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default MemoryMatch
