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
