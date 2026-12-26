/**
 * Class material of the academy (tab MATERIAL DE CLASES of the study plan, A1 weeks 1 to 4), each under its topic.
 * The files stay in Aplika's Drive (anyone with the link can open them); only the link lives here.
 * What the tutor adds from the page is saved apart, in ResourceRepository.
 *
 *   Resource { id, tema, titulo, tipo, url }   tipo: see RESOURCE_TYPES in core/resources/resource.js
 */
const drive = (id) => `https://drive.google.com/file/d/${id}/view`

export const ACADEMY_RESOURCES = [
  { id: 'greetings-flashcards', tema: 'greetings', titulo: 'Flash cards: greetings', tipo: 'video', url: drive('1FtV_fpkwckB6GRvSoraYMRKoWFRvYNli') },
  { id: 'greetings-tema-1', tema: 'greetings', titulo: 'Tema 1: Greetings', tipo: 'pdf', url: drive('1X18uxI1QapdWluqSNgbXkP1AZTjCVGdw') },
  { id: 'greetings-london-1', tema: 'greetings', titulo: 'London to Edinburgh Challenge, episodio 1', tipo: 'web', url: 'https://www.bbc.co.uk/learningenglish/english/features/the_london_to_edinburgh_challenge/episode-1' },
  { id: 'greetings-london-1-hoja', tema: 'greetings', titulo: 'London to Edinburgh, episodio 1: hoja de trabajo', tipo: 'pdf', url: drive('1t9LbFKQV6eJU3flD8KbDA8Ao2Q8fosUJ') },
  { id: 'greetings-to-be', tema: 'greetings', titulo: 'Tema 3: Verb to be and personal information', tipo: 'pdf', url: drive('1pWq_v8VfJTcgY9UcCkc-U7C1MnTvPsOJ') },
  { id: 'greetings-alphabet', tema: 'greetings', titulo: 'English Alphabet Song, con preguntas', tipo: 'web', url: 'https://eslvideo.com/quiz.php?id=44552' },

  { id: 'questions-countries', tema: 'personal-questions', titulo: 'Countries, jobs and numbers', tipo: 'pdf', url: drive('1-zLau5sty1nkfPrz0H5kQi09mzWpkIXf') },
  { id: 'questions-pronouns', tema: 'personal-questions', titulo: 'Tema 2: Personal pronouns and adjectives', tipo: 'pdf', url: drive('1s1jlkvAm0WRawpXwXdf1WnZ6Bs44Rw8R') },
  { id: 'questions-wh', tema: 'personal-questions', titulo: 'WH questions', tipo: 'imagen', url: drive('1TtWCllJOKsZIYx4ZWmN9pnkRkAHagVXp') },
  { id: 'questions-tom-jerry', tema: 'personal-questions', titulo: 'Tom & Jerry: WH questions, video con preguntas', tipo: 'web', url: 'https://edpuzzle.com/media/6883d8fae718b23f8ecd6bd9' },
  { id: 'questions-agendaweb', tema: 'personal-questions', titulo: 'What, who, when, where: ejercicios', tipo: 'web', url: 'https://agendaweb.org/exercises/grammar/questions/what-who-when-where.htm' },
  { id: 'questions-articles', tema: 'personal-questions', titulo: 'Articles: a, an, the', tipo: 'pdf', url: drive('1BqkG9xD-hqvOTNcN_9DcaMdktVYSv88E') },

  { id: 'family-describing', tema: 'family', titulo: 'Describing people', tipo: 'pdf', url: drive('1P7ZU8YasD9ECWywh1otQmQJHPW5S6S7G') },
  { id: 'family-possessives', tema: 'family', titulo: 'Possessives and Saxon genitive', tipo: 'pdf', url: drive('1DSI6sEOcsN4-LCUk8YrP43KKmPUVXQ5T') },

  { id: 'frequency-tema-5', tema: 'frequency', titulo: 'Tema 5: Adverbs of frequency', tipo: 'pdf', url: drive('1CK08DmtIH__34NPOtA8SMpWPWs9ZsE46') },

  { id: 'places-there-is', tema: 'places', titulo: 'Tema 6: This, that, there is and there are', tipo: 'pdf', url: drive('1k6_RksdCxCKKZdyzALsucPeC5b9XjMJL') },
  { id: 'places-london-3-hoja', tema: 'places', titulo: 'London to Edinburgh, episodio 3: hoja de trabajo', tipo: 'pdf', url: drive('1IBatzOGRVRxrNFl7yZnM494L7-O1Wzq9') },
]

/** Free material from outside the academy, picked for the first topics of the plan. */
export const EXTERNAL_RESOURCES = [
  { id: 'bc-meeting', tema: 'greetings', titulo: 'Video: Meeting new people (British Council)', tipo: 'web', url: 'https://learnenglish.britishcouncil.org/free-resources/speaking/a1/meeting-new-people' },
  { id: 'bc-students', tema: 'greetings', titulo: 'Listening: Meeting other students (British Council)', tipo: 'web', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/a1/meeting-other-students' },
  { id: 'elllo-teachers', tema: 'greetings', titulo: 'Listening: Meet the teachers, verbo to be (ELLLO)', tipo: 'web', url: 'https://elllo.org/english/grammar/A1-01-Be-Verbs-Aimee-Todd-Introductions.htm' },
  { id: 'yt-formal', tema: 'greetings', titulo: 'Video: saludos formales e informales', tipo: 'video', url: 'https://www.youtube.com/watch?v=WyBY5KoOf8g' },
  { id: 'yt-introductions', tema: 'greetings', titulo: 'Video: saludar y presentarse', tipo: 'video', url: 'https://www.youtube.com/watch?v=7aWhs5G6I-I' },
  { id: 'bc-from', tema: 'personal-questions', titulo: 'Video: Talking about where you are from (British Council)', tipo: 'web', url: 'https://learnenglish.britishcouncil.org/free-resources/speaking/a1/talking-about-where-youre' },
  { id: 'bbc-from', tema: 'personal-questions', titulo: 'Video: Saying where you are from (BBC)', tipo: 'video', url: 'https://www.youtube.com/watch?v=31y2Bq1RYQA' },
  { id: 'yt-basic', tema: 'personal-questions', titulo: 'Video: conversación muy básica, A1-A2', tipo: 'video', url: 'https://www.youtube.com/watch?v=0K6w0yKHRtc' },
  { id: 'elllo-name', tema: 'personal-questions', titulo: 'Listening corto: What is your name? (ELLLO)', tipo: 'web', url: 'https://elllo.org/video/A1BEG/A1-002-SYUZAN-NAME.htm' },
  { id: 'elllo-from', tema: 'personal-questions', titulo: 'Listening corto: Where are you from? (ELLLO)', tipo: 'web', url: 'https://elllo.org/video/A1BEG/A1-023-DANDARA-WHERE-ARE-YOU-FROM.html' },
  { id: 'yt-possessive-adj', tema: 'family', titulo: 'Video: familia y adjetivos posesivos', tipo: 'video', url: 'https://www.youtube.com/watch?v=oMx--wqIKWE' },
  { id: 'yt-family-quiz', tema: 'family', titulo: 'Video: familia y posesivo ’s, con quiz', tipo: 'video', url: 'https://www.youtube.com/watch?v=7s_1kDT49Ns' },
  { id: 'yt-possessive-s', tema: 'family', titulo: 'Video: el posesivo ’s', tipo: 'video', url: 'https://www.youtube.com/watch?v=ngrxJ5LZb-0' },
  { id: 'elllo-family', tema: 'family', titulo: 'Listening: My family, posesivos (ELLLO)', tipo: 'web', url: 'https://elllo.org/english/grammar/A1-17-Possessives.htm' },
  { id: 'elllo-katie', tema: 'family', titulo: 'Video: My English family, nivel A2 (ELLLO)', tipo: 'web', url: 'https://elllo.org/english/1451/1467-Katie-Family.htm' },
]
