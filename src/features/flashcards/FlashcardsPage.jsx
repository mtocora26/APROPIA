import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { DECKS } from '../../content/decks/index.js'
import { VERB_DECKS, verbOfCard } from '../../content/decks/verbDecks.js'
import { DEFAULT_PACE_ID, paceById, SESSION_PACES, sessionsToIntroduce } from '../../core/flashcards/flashcardSession.js'
import { packProgress } from '../../core/flashcards/packProgress.js'
import { getDeckStats } from '../../core/fsrs/fsrs.js'
import { studyNow } from '../../core/fsrs/studyClock.js'
import Icon from '../../ui/Icon.jsx'
import Meter from '../../ui/Meter.jsx'
import Panel from '../../ui/Panel.jsx'
import EnglishNav from '../english/EnglishNav.jsx'
import { useFlashcardRepository, useStudents } from '../students/studentContext.js'
import './flashcards.css'

const PACE_KEY = 'apropia.flashcards.ritmo'

/** The pace picked last time on this device (a convenience: it works without storage). */
function usePace() {
  const [paceId, setPaceId] = useState(() => {
    try {
      return paceById(localStorage.getItem(PACE_KEY)).id
    } catch {
      return DEFAULT_PACE_ID
    }
  })
  const choose = (id) => {
    setPaceId(id)
    try {
      localStorage.setItem(PACE_KEY, id)
    } catch {
      // Without storage the choice just lasts until the page is closed.
    }
  }
  return [paceById(paceId), choose]
}

/** Review link: the pace goes along as «ritmo» so the session is sized for the time there is. */
const reviewPath = (target, packId, pace) => {
  const params = new URLSearchParams()
  if (packId) params.set('pack', packId)
  params.set('ritmo', pace.id)
  return `/flashcards/${target}?${params}`
}

/** Deck list with how many cards the active student has due in each. */
function FlashcardsPage() {
  const [pace, setPace] = usePace()
  const repository = useFlashcardRepository()
  const { activeStudent } = useStudents()
  const [result, setResult] = useState({ stats: null, cardsByDeck: null, error: null })

  useEffect(() => {
    let ignore = false

    Promise.all(DECKS.map((deck) => repository.getCards(deck.id)))
      .then((cardsByDeck) => {
        const now = studyNow()
        const stats = Object.fromEntries(
          DECKS.map((deck, index) => [
            deck.id,
            getDeckStats(deck.cards.map((card) => card.id), cardsByDeck[index], now),
          ]),
        )
        const saved = Object.fromEntries(DECKS.map((deck, index) => [deck.id, cardsByDeck[index]]))
        if (!ignore) setResult({ stats, cardsByDeck: saved, error: null })
      })
      .catch((error) => {
        if (!ignore) setResult({ stats: null, cardsByDeck: null, error })
      })

    return () => {
      ignore = true
    }
  }, [repository])

  return (
    <section className="flashcards">
      <EnglishNav />
      <h1>Flashcards</h1>
      <p className="flashcards__intro">
        Repaso espaciado de <strong>{activeStudent.name}</strong>: cada tarjeta vuelve cuando está por
        olvidarse.
      </p>

      {result.error && (
        <p role="alert" className="flashcards__error">
          No se pudo leer el avance: {result.error.message}
        </p>
      )}

      <Panel featured className="flashcards__mixed">
        <h2>Práctica mixta de verbos</h2>
        <p>
          Los {VERB_DECKS.length} modos se turnan, así ves cada verbo de varias formas. Cada sesión repasa
          primero lo que toca (hasta {pace.reviewLimit} tarjetas) y suma {pace.newGroups} verbos nuevos.
        </p>
        <PaceSelector pace={pace} onChange={setPace} />
        <div className="flashcards__actions">
          <Link to={reviewPath('verbos-mixto', null, pace)} className="btn-primary">
            Practicar
          </Link>
          <Link to="/verbos" className="btn-secondary">
            Estudiar la lista de verbos
          </Link>
        </div>
      </Panel>

      <LevelProgress cardsByDeck={result.cardsByDeck} pace={pace} />

      <h2 className="label flashcards__section">Mazos por modo</h2>
      <ul className="flashcards__decks">
        {DECKS.map((deck) => (
          <li key={deck.id} className="deck">
            <DeckLink deck={deck} stats={result.stats?.[deck.id]} />
            {deck.packs?.length > 0 && <DeckPacks deck={deck} />}
          </li>
        ))}
      </ul>
    </section>
  )
}

// Tipos de tarjeta que se pueden practicar por separado (ids de VERB_DECKS), además de la mezcla.
const MIXED = 'mixed'
const MODES = [
  { id: MIXED, label: 'Mixta', desc: 'Los 4 tipos se turnan' },
  { id: 'verbs-three-forms', label: '3 formas', desc: 'Presente · pasado · participio' },
  { id: 'verbs-base-past', label: 'Pasado', desc: 'Presente → pasado simple' },
  { id: 'verbs-sentences', label: 'En contexto', desc: 'Completa la frase' },
  { id: 'verbs-es-base', label: 'Español → inglés', desc: 'Del significado al verbo' },
]

/** Progress of each level (a student's own verb list) and of each of its sections, with a link to practise it. */
function LevelProgress({ cardsByDeck, pace }) {
  const [mode, setMode] = useState(MIXED)
  const levelPacks = VERB_DECKS[0].packs.filter((pack) => pack.id.startsWith('level-'))
  if (levelPacks.length === 0) return null

  const now = studyNow()
  const decks = mode === MIXED ? VERB_DECKS : VERB_DECKS.filter((deck) => deck.id === mode)
  const target = mode === MIXED ? 'verbos-mixto' : mode
  const progressOf = (packId) =>
    packProgress(
      decks.map((deck) => ({
        cardIds: deck.packs.find((pack) => pack.id === packId)?.cardIds ?? [],
        cards: cardsByDeck?.[deck.id] ?? {},
      })),
      now,
      verbOfCard,
    )

  return (
    <Panel className="flashcards__level">
      <h2 className="label flashcards__section">{levelPacks[0].group.replace('Nivel: ', '')}</h2>
      <div className="flashcards__modes" role="group" aria-label="Tipo de tarjeta por practicar">
        {MODES.map((option) => (
          <button
            key={option.id}
            type="button"
            className="flashcards__mode"
            aria-pressed={mode === option.id}
            onClick={() => setMode(option.id)}
          >
            <strong>{option.label}</strong>
            <small>{option.desc}</small>
          </button>
        ))}
      </div>
      <ul className="flashcards__level-list">
        {levelPacks.map((pack) => {
          const progress = progressOf(pack.id)
          const seen = progress.total - progress.newCount

          return (
            <li key={pack.id}>
              <Link to={reviewPath(target, pack.id, pace)} className="flashcards__level-link">
                <span className="deck__title">{pack.title}</span>
                <Meter value={seen} max={progress.total} label={`${seen} de ${progress.total} verbos vistos`} />
                {cardsByDeck ? (
                  <small>
                    {progress.total} verbos · {progress.newCount} sin ver · {progress.learningCount} en aprendizaje · {progress.masteredCount} dominados
                    {progress.dueCount > 0 && ` · ${progress.dueCount} por repasar`}
                    {progress.newCount > 0 && ` · ~${sessionsToIntroduce(progress.newCount, pace)} sesiones para ver los que faltan (ritmo ${pace.label.toLowerCase()})`}
                  </small>
                ) : (
                  <small>{progress.total} verbos</small>
                )}
              </Link>
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}

/** How big each session is: more new verbs per sitting means the whole list is seen in fewer sessions. */
function PaceSelector({ pace, onChange }) {
  return (
    <div className="flashcards__modes" role="group" aria-label="Ritmo de la sesión">
      {SESSION_PACES.map((option) => (
        <button
          key={option.id}
          type="button"
          className="flashcards__mode"
          aria-pressed={pace.id === option.id}
          onClick={() => onChange(option.id)}
        >
          <strong>{option.label}</strong>
          <small>
            {option.newGroups} verbos nuevos · {option.reviewLimit} repasos
          </small>
        </button>
      ))}
    </div>
  )
}

function DeckLink({ deck, stats }) {
  const total = deck.cards.length
  const seen = stats ? total - stats.newCount : 0
  // «dueCount» counts new cards too: what is left are reviews that came due.
  const reviews = stats ? stats.dueCount - stats.newCount : 0

  return (
    <Link to={`/flashcards/${deck.id}`} className="deck__link">
      <span className="deck__title">{deck.title}</span>
      <span className="deck__desc">{deck.description}</span>
      <span className="deck__stats">
        <Meter value={seen} max={total} label={`${seen} de ${total} tarjetas vistas`} />
        {stats ? (
          <>
            <span>
              {seen} de {total} vistas
            </span>
            {stats.dueCount === 0 ? (
              <span>Al día</span>
            ) : (
              <span className="deck__due">
                {reviews} para repasar · {stats.newCount} nuevas
              </span>
            )}
          </>
        ) : (
          <span>{total} tarjetas</span>
        )}
      </span>
      <span className="deck__arrow" aria-hidden="true">
        <Icon name="forward" size={20} />
      </span>
    </Link>
  )
}

/** Practise only a theme or a pattern of the deck, e.g. «Viajes» or «sing – sang – sung». */
function DeckPacks({ deck }) {
  const groups = [...new Set(deck.packs.map((pack) => pack.group))].map((group) => [
    group,
    deck.packs.filter((pack) => pack.group === group),
  ])

  return (
    <details className="deck__packs">
      <summary>Paquetes por tema o patrón</summary>
      {groups.map(([group, packs]) => (
        <div key={group}>
          <p className="deck__pack-group">{group}</p>
          <ul>
            {packs.map((pack) => (
              <li key={pack.id}>
                <Link to={`/flashcards/${deck.id}?pack=${pack.id}`}>
                  {pack.title} <small>({pack.cardIds.length})</small>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </details>
  )
}

export default FlashcardsPage
