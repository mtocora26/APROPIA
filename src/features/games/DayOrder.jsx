import { useState } from 'react'
import { numericPhrase, shuffled } from './clockLogic.js'
import { DAYS } from './gamesData.js'

function deal(dayIndex) {
  const events = DAYS[dayIndex].events.map((event, order) => ({ ...event, order }))
  let bank = shuffled(events)
  for (let i = 0; i < 10 && bank.every((event, at) => event.order === at); i += 1) bank = shuffled(events)
  return { dayIndex, bank, placed: [], checked: false }
}

/**
 * "Ana's day": events come shuffled and the class puts them in order. When
 * it is right, each one becomes a full sentence in third person to read aloud.
 */
function DayOrder() {
  const [state, setState] = useState(() => deal(0))
  const day = DAYS[state.dayIndex]
  const full = state.placed.length === day.events.length
  const correct = full && state.placed.every((event, at) => event.order === at)

  function place(event) {
    setState((s) => ({ ...s, bank: s.bank.filter((e) => e !== event), placed: [...s.placed, event], checked: false }))
  }
  function unplace(event) {
    setState((s) => ({ ...s, placed: s.placed.filter((e) => e !== event), bank: [...s.bank, event], checked: false }))
  }

  return (
    <div className="games-stage games-stage--col">
      <p className="games-lead">Pongan en orden el día de <b>{day.who}</b>: ¿qué hace primero, después, al final?</p>

      <ol className="games-order" aria-label="El día en orden">
        {state.placed.map((event, at) => (
          <li key={event.order}>
            <button type="button" className="games-word" onClick={() => unplace(event)}>
              {at + 1}. {event.text}
            </button>
            {correct && (
              <span className="games-say games-say--good">
                {day.who} {event.text} at {numericPhrase(event.time.h, event.time.m)} {event.part}.
              </span>
            )}
          </li>
        ))}
      </ol>

      <div className="games-bank" aria-label="Lo que falta">
        {state.bank.map((event) => (
          <button key={event.order} type="button" className="games-word" onClick={() => place(event)}>{event.text}</button>
        ))}
      </div>

      <p className={`games-feedback${state.checked ? (correct ? ' games-feedback--ok' : ' games-feedback--no') : ''}`} aria-live="polite">
        {state.checked ? (correct ? `Great! Ahora díganlo en voz alta: “${day.who} ...”` : 'Casi. Revisen qué va antes.') : ''}
      </p>

      <div className="games-row">
        <button type="button" className="btn-primary" disabled={!full} onClick={() => setState((s) => ({ ...s, checked: true }))}>Revisar</button>
        <button type="button" className="btn-secondary" onClick={() => setState(deal(state.dayIndex))}>Barajar de nuevo</button>
        <button type="button" className="btn-secondary" onClick={() => setState(deal((state.dayIndex + 1) % DAYS.length))}>
          Otro día ({DAYS[(state.dayIndex + 1) % DAYS.length].who})
        </button>
      </div>
    </div>
  )
}

export default DayOrder
