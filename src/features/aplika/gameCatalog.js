import { GAME_TOPICS, TOPICS } from '../../content/aplika/topics.js'
import { ARCADE_GAMES } from '../../content/arcade/games.js'
import { GAMES } from '../games/gamesData.js'
import { aplikaArcadePath, aplikaGamePath } from './paths.js'

/** How each game is played, with one name for the same way of playing in both engines. */
const MECHANIC_NAMES = {
  puertas: 'Puertas', mostrador: 'Mostrador', linea: 'Línea del tiempo', arbol: 'Árbol', cartel: 'Cartel para leer', clasifica: 'Cestas', ordena: 'Ordenar', ruleta: 'Ruleta', chat: 'Chat',
  eleccion: 'Elegir', fichas: 'Ordenar', posicion: 'Ubicar la palabra', unir: 'Unir', mejor: 'Mejor respuesta', corregir: 'Corregir', pares: 'Parejas', mixta: 'Mixto',
}
/** The clock games have their own screens instead of a shared mechanic. */
const CLOCK_MECHANICS = { lab: 'Reloj', challenge: 'Por equipos', spinner: 'Ruleta', builder: 'Ordenar', memory: 'Parejas', mime: 'Mímica', ask: 'Pregunta y responde', order: 'Ordenar' }

/** Topic of the games that have no entry in GAME_TOPICS yet: they still show, at the end. */
export const NO_TOPIC = { id: 'sin-tema', en: 'No topic yet', es: 'Sin tema todavía', nivel: null }

function entry(id, fields) {
  const { tema = NO_TOPIC.id, foco = fields.titulo } = GAME_TOPICS[id] ?? {}
  return { id, tema, foco, ...fields }
}

/** Every class game in one list: the arcade ones first, then practice and clock games. */
export const CATALOG = [
  ...ARCADE_GAMES.map((game) => entry(game.id, {
    titulo: game.titulo, icono: game.icono, arcade: true, to: aplikaArcadePath(game.id),
    mecanica: MECHANIC_NAMES[game.mecanica] ?? game.mecanica, ejercicios: game.banco.length,
  })),
  ...GAMES.map((game) => entry(game.id, {
    titulo: game.label, icono: game.icon, arcade: false, to: aplikaGamePath(game.id),
    mecanica: game.practice ? MECHANIC_NAMES[game.practice.mecanica] ?? game.practice.mecanica : CLOCK_MECHANICS[game.id],
    ejercicios: game.practice?.banco.length ?? null,
  })),
]

export const MECHANICS = [...new Set(CATALOG.map((game) => game.mecanica))].sort((a, b) => a.localeCompare(b, 'es'))

const plain = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'")

/**
 * Topics in the order of the plan, each with its games that pass the filters. A topic of the plan without games also
 * comes (it can hold material), unless the filters leave it out; other topics left empty are not returned.
 */
export function catalogByTopic({ nivel = '', mecanica = '', texto = '' } = {}, games = CATALOG) {
  const words = plain(texto).split(/\s+/).filter(Boolean)
  const matches = (...texts) => {
    const haystack = plain(texts.join(' '))
    return words.every((word) => haystack.includes(word))
  }
  const isEmpty = (topic) => !games.some((game) => game.tema === topic.id)
  return [...TOPICS, NO_TOPIC]
    .filter((topic) => !nivel || topic.nivel === nivel)
    .map((topic) => ({
      topic,
      games: games.filter((game) => game.tema === topic.id && (!mecanica || game.mecanica === mecanica)
        && matches(topic.en, topic.es, game.foco, game.titulo, game.mecanica)),
    }))
    .filter(({ topic, games: found }) => found.length > 0
      || (topic !== NO_TOPIC && isEmpty(topic) && !mecanica && matches(topic.en, topic.es)))
}
