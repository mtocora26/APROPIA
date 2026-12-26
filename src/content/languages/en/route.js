// Plan de inglés de B1 a C1. El orden cruza el plan de Aplika y Cambridge (ver docs/mi-ingles/PLAN.md); «source» dice
// de dónde sale cada tema. Las situaciones y preguntas son propias: no vienen de Cambridge ni de Aplika.
import { PAST_VERB_DOORS } from '../../arcade/banks/juliethWeekend.js'
import { ARTICLES } from './articles.js'
import { COMPARATIVES, CONDITIONALS, FUTURE, MODALS, PAST_PERFECT, USED_TO } from './b1a.js'
import { CONNECTORS } from './connectors.js'
import { ADVANCED_PASSIVE, CAUSE_EFFECT, DEDUCTION, IDIOMS, PAST_MODALS, THIRD_CONDITIONAL, WISH } from './b2.js'
import { ARGUE, ELLIPSIS, EMPHASIS, MIXED, PARTICIPLES, REPORTING, SUMMARY } from './c1.js'
import { GERUND, PASSIVE, PHRASALS, RELATIVES, REPORTED, SECOND_CONDITIONAL } from './b1b.js'
import { CAUSATIVE, ED_ING, INDIRECT, OPINIONS, QUANTIFIERS, SO_SUCH } from './b1c.js'
import { pastStoryActivities } from './pastStory.js'
import { PREPOSITIONS } from './prepositions.js'
import { PRESENT_PERFECT } from './presentPerfect.js'
import { withWriting } from './writing.js'

const PAST_DOORS = {
  id: 'en-puertas-pasado',
  titulo: 'Doors: Past verb doors',
  mecanica: 'puertas',
  mision: { en: 'Open the right door. Use the past.', es: 'Abre la puerta correcta. Usa el pasado.' },
  banco: PAST_VERB_DOORS,
}

const READY = { 1: pastStoryActivities(PAST_DOORS), 2: PREPOSITIONS, 3: CONNECTORS, 4: ARTICLES, 5: PRESENT_PERFECT, 6: USED_TO, 7: PAST_PERFECT, 8: COMPARATIVES, 9: MODALS, 10: FUTURE, 11: CONDITIONALS,
  12: PHRASALS, 13: GERUND, 14: SECOND_CONDITIONAL, 15: RELATIVES, 16: PASSIVE, 17: REPORTED,
  18: INDIRECT, 19: QUANTIFIERS, 20: SO_SUCH, 21: ED_ING, 22: OPINIONS, 23: CAUSATIVE,
  24: DEDUCTION, 25: PAST_MODALS, 26: THIRD_CONDITIONAL, 27: WISH, 28: ADVANCED_PASSIVE, 29: CAUSE_EFFECT, 30: IDIOMS,
  31: MIXED, 32: PARTICIPLES, 33: EMPHASIS, 34: ARGUE, 35: SUMMARY, 36: REPORTING, 37: ELLIPSIS }

/** `[título, fuente, [sonido en español, en inglés], situación, qué usar, [tres puntos]]` */
const rows = {
  B1: [
    ['Pasado simple y continuo', 'Aplika B1, semana 1 · Complete First 3', ['-ed e irregulares', 'regular -ed endings and irregular past verbs'], 'I worked in customer service. You are a friend who wants to hear about my worst customer.', 'the past simple and the past continuous', ['What was happening before the problem started', 'What the customer said and what I did', 'How it ended and what I learned']],
    ['Preposiciones de tiempo y lugar', 'B1 Preliminary · Complete First 3 y 8', ['the antes de vocal y consonante', '"the" before vowel and consonant sounds'], 'You are visiting my city and staying near my home.', 'in, on, at, to and into', ['My day, with times and days', 'What there is in my neighbourhood and where', 'How to get from my home to an interesting place']],
    ['Conectores', 'Aplika B1, semana 2', ['pausas al unir ideas', 'pauses before and after linking words'], 'You are interviewing me about a technical problem I solved.', 'because, so, although, however and in the end', ['What the problem was and why it happened', 'What I tried that did not work', 'What finally worked and the result']],
    ['Artículos: a, an, the', 'Aplika Elementary 1 · Complete First 6', ['a, an y the débiles', 'weak "a", "an" and "the"'], 'We have just met at a teachers’ meeting.', 'a, an, the, and no article', ['My job and the place where I teach', 'My degree and the tools I use', 'The things I always take to class']],
    ['Presente perfecto o pasado simple', 'Aplika Elementary 2 · B1 Preliminary', ['I’ve, she’s y participios', 'short forms like "I\'ve" and past participles'], 'We are getting to know each other on a long bus trip.', 'the present perfect for experience and the past simple for details', ['Places I have been to', 'Jobs or projects I have done', 'Something I have never done but want to try']],
    ['Used to y would', 'B1 Preliminary · Complete First 3', ['used to suena «iusta»', '"used to" said as one word'], 'We are looking at old photos from my childhood.', 'used to and would for past habits', ['Where I used to live and play', 'What my family would do on Sundays', 'How my life is different now']],
    ['Pasado perfecto y narración', 'Aplika Elementary 3 · Complete First 3', ['had reducido: I’d', 'the short form "I\'d" for "I had"'], 'You are a podcast host collecting stories about bad days.', 'the past perfect to say what had happened before', ['A day when everything went wrong', 'What I had forgotten or had not done', 'How I felt when I found out']],
    ['Comparativos y superlativos', 'Aplika B1, semana 2 · B1 Preliminary', ['-er y than débiles', 'weak "-er" and "than"'], 'You want to move to Colombia and cannot choose a city.', 'comparatives, superlatives and (not) as … as', ['Two cities I know, compared', 'The best and worst places to live', 'Which one I recommend and why']],
    ['Modales: habilidad, obligación y consejo', 'Aplika B1, semana 3 · B1 Preliminary', ['can y can’t', 'the difference between "can" and "can\'t"'], 'It is your first week at the school where I work and you need help.', 'can, must, have to, mustn’t, don’t have to and should', ['The rules teachers have to follow', 'What you mustn’t do and what you don’t have to do', 'My advice for your first class']],
    ['Futuro: going to, will, might', 'Aplika B1, semana 7', ['I’ll y gonna', '"I\'ll" and "going to" in fast speech'], 'It is the start of the year and we are talking about our plans.', 'going to for plans, will for decisions and might for doubts', ['My plans for work and study this year', 'What might change those plans', 'What I think life will be like in five years']],
    ['Condicional cero y primero', 'Aplika B1, semana 4 · B1 Preliminary', ['entonación de las dos partes', 'the intonation of the two halves of an "if" sentence'], 'We are organising a weekend trip and many things can go wrong.', 'if and unless with the zero and first conditional', ['What we will do if it rains', 'What happens if we miss the bus', 'What we need unless we want problems']],
    ['Phrasal verbs', 'Aplika B1, semana 5', ['acento en la partícula', 'stress on the particle in phrasal verbs'], 'You are my roommate and we are talking about our routines.', 'phrasal verbs such as get up, turn off, look for, give up and find out', ['My morning, step by step', 'A habit I gave up or want to give up', 'Something I lost and had to look for']],
    ['Verbo + -ing o infinitivo', 'Aplika Intermediate 2 · Complete First 7', ['-ing y to débil', 'the "-ing" ending and weak "to"'], 'You are helping me choose a new hobby.', 'verbs followed by -ing or by to + verb', ['What I enjoy and what I avoid doing', 'What I want or hope to learn', 'What I am good at and interested in']],
    ['Segundo condicional', 'Aplika B1, semana 9 · Complete First 5', ['would reducido: I’d', 'the short form "I\'d" for "I would"'], 'We are imagining very different lives.', 'the second conditional and "if I were you"', ['What I would do with a year off', 'What I would change about education', 'Advice for a friend who hates their job']],
    ['Relativas: who, which, that', 'B1 Preliminary · Complete First 11', ['that débil', 'weak "that"'], 'We are playing a guessing game: I describe people, places and things without naming them.', 'who, which, that, where and whose', ['A person who changed my life', 'A place where I feel calm', 'An object that I use every day']],
    ['Pasiva presente y pasada', 'Aplika B1, semana 8 · Complete First 14', ['was y were débiles', 'weak "was" and "were" before a participle'], 'You are a tourist and I am your guide in Colombia.', 'the present and past passive', ['How coffee is grown and prepared', 'An old building: when it was built and by whom', 'A typical dish and how it is made']],
    ['Estilo indirecto', 'Aplika B1, semana 6 · Complete First 8', ['said y told enlazados', '"said" and "told" linked to the next word'], 'You missed an important meeting and I tell you what people said.', 'reported speech with say, tell and ask', ['What the boss said about the schedule', 'What a colleague asked', 'What everyone agreed to do']],
    ['Preguntas indirectas', 'Aplika Intermediate 3 · B1 Preliminary', ['entonación cortés', 'polite intonation in indirect questions'], 'You work at an airport information desk and I am lost.', 'indirect questions such as "Could you tell me where…?"', ['Where my gate is', 'What time boarding starts', 'What I should do about my lost bag']],
    ['Cantidades, too y enough', 'Aplika Elementary 1 · Complete First 4 y 6', ['vocales de much y many', 'the vowels in "much" and "many"'], 'We are planning a dinner for twenty people with little money.', 'much, many, a few, a little, too and enough', ['What food we need and how much', 'What we already have enough of', 'What is too expensive and how to fix it']],
    ['So y such', 'Aplika Elementary 3 · Complete First 4', ['acento para enfatizar', 'extra stress on "so" and "such"'], 'You are a friend who loves strong opinions about films and music.', 'so + adjective and such + noun, with that', ['A film that was so good that I saw it twice', 'Such a bad experience that I left', 'A song that is so important to me']],
    ['Adjetivos en -ed e -ing', 'Aplika Intermediate 1 · Complete First 2', ['-ed en adjetivos', 'the "-ed" ending in adjectives'], 'We are talking about classes, as student and as teacher.', 'adjectives like bored and boring, and adjective order', ['A class that was really interesting', 'A moment when I felt embarrassed or surprised', 'What makes students feel motivated']],
    ['Opinar y debatir', 'Aplika B1, semana 10 · B1 Preliminary', ['entonación al discrepar', 'intonation when you disagree politely'], 'You disagree with me about online classes.', 'opinions, polite disagreement, so do I and neither do I', ['My opinion, with a reason and an example', 'Your opposite opinion: I answer it', 'Something we both agree on']],
    ['Causativo: have something done', 'B1 Preliminary · Complete First 13', ['have it done enlazado', '"have it done" said as one group'], 'I have just moved to a new flat and nothing works.', 'have or get something done', ['What I need to have repaired', 'What I had done last week', 'What I prefer to do myself']],
  ],
  B2: [
    ['Deducción: must be, can’t be, might be', 'Aplika B2 · Complete First 9', ['must be sin la t', '"must be" without the "t"'], 'We find a suitcase with strange objects and try to guess whose it is.', 'must, can’t, might and could for deduction', ['Who the owner must or can’t be', 'Where the person might be from', 'What the strangest object could be for']],
    ['Might have, could have, should have', 'Aplika Intermediate 3', ['should’ve, could’ve', '"should\'ve", "could\'ve" and "might\'ve"'], 'A project at work failed and we are talking about what happened.', 'past modals: might have, could have and should have', ['What might have caused the problem', 'What we should have done earlier', 'What could have been even worse']],
    ['Tercer condicional', 'Aplika B2 · Complete First 12', ['would’ve y hadn’t', '"would\'ve" and "hadn\'t"'], 'We are talking about the decisions that changed our lives.', 'the third conditional', ['A decision that changed my life', 'What would have happened if I had chosen differently', 'Something lucky that almost did not happen']],
    ['Wish, if only y hope', 'Complete First 12', ['entonación de lamento', 'the intonation of regret'], 'It is late at night and we are being honest with each other.', 'wish and if only for regrets, and hope for the future', ['Something I wish were different now', 'Something I wish I had done', 'What I hope will happen this year']],
    ['Pasiva avanzada y estilo indirecto', 'Aplika B2 · Complete First 8 y 14', ['been y being', '"been" and "being"'], 'You are a reporter and I am giving you news about my city.', 'the passive in all tenses and reporting verbs like claim, deny and suggest', ['What is being built or changed', 'What has been promised and by whom', 'What people have complained about or denied']],
    ['Causa y consecuencia', 'Aplika B2', ['pausas entre causa y efecto', 'pauses between cause and effect'], 'I am explaining to a non-technical client why the system failed.', 'due to, because of, as a result and therefore', ['What failed and why', 'The consequences for the users', 'What we will do so that it does not happen again']],
    ['Phrasal verbs e idioms', 'Aplika B2 e Intermediate 3', ['enlace y ritmo', 'linking and rhythm in idioms'], 'You are an old friend and we are catching up after five years.', 'phrasal verbs and common idioms', ['How work has been going', 'A time when I was in over my head', 'People I get along with and someone I lost touch with']],
  ],
  C1: [
    ['Condicionales mixtos', 'Aplika Advanced · Complete First 12', ['reducciones seguidas', 'several short forms in one sentence'], 'You are writing an article about how the past shapes the present.', 'mixed conditionals', ['How my life would be now if I had not learned English', 'A past decision that explains who I am today', 'How my country would be different if one event had not happened']],
    ['Participios y relativas reducidas', 'Aplika Advanced', ['pausas en incisos', 'pauses around extra information'], 'I am presenting a project to an international team.', 'participle clauses and reduced relative clauses', ['The background of the project', 'The problems found and the people involved', 'The results obtained']],
    ['Énfasis y marcadores del discurso', 'Aplika Advanced', ['acento de contraste', 'contrastive stress'], 'I am giving a short talk and you are the audience.', 'emphasis (what I need is…, not only…) and discourse markers', ['The one idea people should remember', 'A common belief that is wrong', 'A strong closing']],
    ['Argumentar, rebatir y opinar con cautela', 'Aplika Advanced', ['entonación de duda y certeza', 'intonation for doubt and certainty'], 'We are in a formal debate about artificial intelligence in schools.', 'hedging, conceding a point and arguing against it', ['My position, stated carefully', 'Your strongest argument, which I accept in part', 'My answer and my conclusion']],
    ['Resumir ideas de otros', 'Aplika Advanced', ['agrupar palabras', 'grouping words into chunks'], 'You have not read an article or heard a talk that I know well.', 'summarising and paraphrasing', ['The main idea in one minute', 'Two supporting ideas in my own words', 'What I think of it, separated from what the author says']],
    ['Pasiva y verbos de reporte', 'Aplika Advanced', ['ritmo en frases largas', 'rhythm in long sentences'], 'We are discussing news that nobody has confirmed.', 'structures like "it is said that" and "he is believed to have"', ['A rumour and where it comes from', 'What is known and what is only believed', 'How reliable it seems to be']],
    ['Evitar repeticiones', 'Aplika Advanced', ['quitar acento a lo ya dicho', 'reducing stress on known information'], 'We are comparing two job offers.', 'so, one, do, neither and leaving words out', ['What each offer includes', 'Which one I prefer and why', 'What you would do and whether I would do so too']],
  ],
}

const build = (level, [title, source, [es, en], scene, focus, points], n) => {
  const base = { id: `en-${n}`, n, language: 'en', level, title, source, sound: { es, en }, talk: { scene, focus, points } }
  return { ...base, activities: withWriting(n, READY[n]) }
}

export const ENGLISH_ROUTE = Object.entries(rows)
  .flatMap(([level, list]) => list.map((row) => [level, row]))
  .map(([level, row], index) => build(level, row, index + 1))
