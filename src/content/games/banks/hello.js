// Clase Marlin Jiménez (09/12/2026 21:00, primera clase): Hello (greetings, verb to be, countries, alphabet).
// Games 1 (Meet and greet) and 2 (Who, what, where?), 20 exercises each.
// RAW_* is copied from the class note (JSON blocks); the note is the source of truth, so change the content there.

import { fromNote } from './fromNote.js'

export const RAW_MEET_AND_GREET = [
  {"id":"m1-01","juego":"Meet and greet","tipo":"una","nivel":1,"enunciado":"Good morning! How are you?","opciones":["I’m fine, thanks. And you?","I’m fine you."],"respuesta":"I’m fine, thanks. And you?","etiqueta":"greetings","explicacion":{"en":"Answer and ask back: And you?","es":"Responde y pregunta de vuelta: And you?"}},
  {"id":"m1-02","juego":"Meet and greet","tipo":"una","nivel":1,"enunciado":"You meet someone new. What do you say?","opciones":["Nice to meet you.","Nice to see the movie."],"respuesta":"Nice to meet you.","etiqueta":"greetings","explicacion":{"en":"Nice to meet you is for a first meeting.","es":"Nice to meet you se usa al conocer a alguien."}},
  {"id":"m1-03","juego":"Meet and greet","tipo":"una","nivel":1,"enunciado":"Complete: My name ___ Marlin.","opciones":["is","are"],"respuesta":"is","etiqueta":"to_be","explicacion":{"en":"My name is… (name = it, so is).","es":"My name is… (name = it, así que is)."}},
  {"id":"m1-04","juego":"Meet and greet","tipo":"una","nivel":1,"enunciado":"Complete: I ___ from Colombia.","opciones":["am","is"],"respuesta":"am","etiqueta":"to_be","explicacion":{"en":"With I, use am.","es":"Con I, usa am."}},
  {"id":"m1-05","juego":"Meet and greet","tipo":"una","nivel":1,"enunciado":"Complete: She ___ a teacher.","opciones":["is","are"],"respuesta":"is","etiqueta":"to_be","explicacion":{"en":"With she, use is.","es":"Con she, usa is."}},
  {"id":"m1-06","juego":"Meet and greet","tipo":"una","nivel":1,"enunciado":"It’s 8 p.m. You arrive at a friend’s house. What do you say?","opciones":["Good evening!","Good morning!"],"respuesta":"Good evening!","etiqueta":"greetings","explicacion":{"en":"Good evening is for the evening.","es":"Good evening se usa en la noche."}},
  {"id":"m1-07","juego":"Meet and greet","tipo":"una","nivel":2,"enunciado":"You say your age. Which is correct?","opciones":["I’m 25 years old.","I have 25 years.","I am 25 year.","I has 25 years."],"respuesta":"I’m 25 years old.","etiqueta":"age","explicacion":{"en":"In English, age uses I’m, not I have.","es":"En inglés la edad usa I’m, no I have."}},
  {"id":"m1-08","juego":"Meet and greet","tipo":"una","nivel":2,"enunciado":"Complete: They ___ from Mexico.","opciones":["are","is","am","be"],"respuesta":"are","etiqueta":"to_be","explicacion":{"en":"With they, use are.","es":"Con they, usa are."}},
  {"id":"m1-09","juego":"Meet and greet","tipo":"una","nivel":2,"enunciado":"A new classmate says: “Nice to meet you.” What do you answer?","opciones":["Nice to meet you, too.","Thank you, I’m fine.","Goodbye.","Yes, it is."],"respuesta":"Nice to meet you, too.","etiqueta":"greetings","explicacion":{"en":"Answer with the same phrase plus too.","es":"Responde con la misma frase más too."}},
  {"id":"m1-10","juego":"Meet and greet","tipo":"una","nivel":2,"enunciado":"Which question asks for a name?","opciones":["What’s your name?","Where are you from?","How old are you?","How are you?"],"respuesta":"What’s your name?","etiqueta":"questions","explicacion":{"en":"What’s your name? asks for the name.","es":"What’s your name? pregunta el nombre."}},
  {"id":"m1-11","juego":"Meet and greet","tipo":"corregir","nivel":1,"enunciado":"I have 25 years.","opciones":["I’m 25 years old.","I am 25 year.","I have 25 years old."],"respuesta":"I’m 25 years old.","etiqueta":"age","explicacion":{"en":"Age uses I’m ... years old.","es":"La edad usa I’m ... years old."}},
  {"id":"m1-12","juego":"Meet and greet","tipo":"corregir","nivel":1,"enunciado":"My name Marlin.","opciones":["My name is Marlin.","My name are Marlin.","Name is Marlin."],"respuesta":"My name is Marlin.","etiqueta":"to_be","explicacion":{"en":"Don’t forget is.","es":"No olvides is."}},
  {"id":"m1-13","juego":"Meet and greet","tipo":"corregir","nivel":2,"enunciado":"He are a teacher.","opciones":["He is a teacher.","He am a teacher.","He a teacher."],"respuesta":"He is a teacher.","etiqueta":"to_be","explicacion":{"en":"With he, use is.","es":"Con he, usa is."}},
  {"id":"m1-14","juego":"Meet and greet","tipo":"corregir","nivel":2,"enunciado":"I from Colombia.","opciones":["I’m from Colombia.","I from are Colombia.","I is from Colombia."],"respuesta":"I’m from Colombia.","etiqueta":"to_be","explicacion":{"en":"English needs I am: I’m from Colombia.","es":"El inglés necesita I am: I’m from Colombia."}},
  {"id":"m1-15","juego":"Meet and greet","tipo":"unir","nivel":1,"pares":[{"izq":"Hello!","der":"Hi!"},{"izq":"How are you?","der":"I’m fine, thanks."},{"izq":"What’s your name?","der":"My name is Ana."},{"izq":"Goodbye!","der":"See you!"}],"etiqueta":"greetings","explicacion":{"en":"Each phrase has a natural answer.","es":"Cada frase tiene una respuesta natural."}},
  {"id":"m1-16","juego":"Meet and greet","tipo":"unir","nivel":2,"pares":[{"izq":"Where are you from?","der":"I’m from Brazil."},{"izq":"How old are you?","der":"I’m thirty."},{"izq":"What do you do?","der":"I’m a nurse."},{"izq":"Nice to meet you.","der":"Nice to meet you, too."}],"etiqueta":"questions","explicacion":{"en":"Match each question with its answer.","es":"Une cada pregunta con su respuesta."}},
  {"id":"m1-17","juego":"Meet and greet","tipo":"mejor","nivel":2,"enunciado":"You meet a new person at a party.","opciones":[{"t":"Hi, I’m Marlin. Nice to meet you.","valor":"mejor","por_que":{"en":"Best: friendly and natural.","es":"Mejor: amable y natural."}},{"t":"My name is Marlin.","valor":"tambien","por_que":{"en":"Also correct: a little formal.","es":"También correcta: algo formal."}},{"t":"I’m call Marlin.","valor":"no","por_que":{"en":"Not correct: say I’m Marlin.","es":"No correcta: di I’m Marlin."}}],"etiqueta":"greetings"},
  {"id":"m1-18","juego":"Meet and greet","tipo":"mejor","nivel":2,"enunciado":"Someone asks: “How are you?”","opciones":[{"t":"I’m fine, thanks. And you?","valor":"mejor","por_que":{"en":"Best: it answers and asks back.","es":"Mejor: responde y pregunta de vuelta."}},{"t":"Fine, thanks.","valor":"tambien","por_que":{"en":"Also correct: short and natural.","es":"También correcta: corta y natural."}},{"t":"I have fine.","valor":"no","por_que":{"en":"Not correct: use I’m, not I have.","es":"No correcta: usa I’m, no I have."}}],"etiqueta":"greetings"},
  {"id":"m1-19","juego":"Meet and greet","tipo":"una","nivel":2,"enunciado":"Complete: We ___ students.","opciones":["are","is","am","be"],"respuesta":"are","etiqueta":"to_be","explicacion":{"en":"With we, use are.","es":"Con we, usa are."}},
  {"id":"m1-20","juego":"Meet and greet","tipo":"una","nivel":2,"enunciado":"Complete: ___ you from Peru?","opciones":["Are","Is","Am","Do"],"respuesta":"Are","etiqueta":"to_be","explicacion":{"en":"Questions with you start with Are.","es":"Las preguntas con you empiezan con Are."}},
]

export const RAW_WHO_WHAT_WHERE = [
  {"id":"m2-01","juego":"Who, what, where?","tipo":"una","nivel":1,"enunciado":"___ is your name? — Marlin.","opciones":["What","Where"],"respuesta":"What","etiqueta":"wh_questions","explicacion":{"en":"What asks for information: What’s your name?","es":"What pide información: What’s your name?"}},
  {"id":"m2-02","juego":"Who, what, where?","tipo":"una","nivel":1,"enunciado":"___ are you from? — Colombia.","opciones":["Where","Who"],"respuesta":"Where","etiqueta":"wh_questions","explicacion":{"en":"Where asks about a place.","es":"Where pregunta por un lugar."}},
  {"id":"m2-03","juego":"Who, what, where?","tipo":"una","nivel":1,"enunciado":"___ old are you? — Twenty-five.","opciones":["How","What"],"respuesta":"How","etiqueta":"wh_questions","explicacion":{"en":"How old are you? asks for age.","es":"How old are you? pregunta la edad."}},
  {"id":"m2-04","juego":"Who, what, where?","tipo":"una","nivel":1,"enunciado":"I’m from Brazil. I’m ___.","opciones":["Brazilian","Brazil"],"respuesta":"Brazilian","etiqueta":"nationalities","explicacion":{"en":"Nationality: Brazilian.","es":"Nacionalidad: Brazilian."}},
  {"id":"m2-05","juego":"Who, what, where?","tipo":"una","nivel":1,"enunciado":"How do you say 15 in English?","opciones":["fifteen","fifty"],"respuesta":"fifteen","etiqueta":"numbers","explicacion":{"en":"15 is fifteen; 50 is fifty.","es":"15 es fifteen; 50 es fifty."}},
  {"id":"m2-06","juego":"Who, what, where?","tipo":"una","nivel":1,"enunciado":"Which letter sounds like “ai”?","opciones":["I","E"],"respuesta":"I","etiqueta":"alphabet","explicacion":{"en":"The letter I sounds like ‘ai’.","es":"La letra I suena como ‘ai’."}},
  {"id":"m2-07","juego":"Who, what, where?","tipo":"una","nivel":2,"enunciado":"I’m from the USA. I’m ___.","opciones":["American","Americanish","USAn","Americ"],"respuesta":"American","etiqueta":"nationalities","explicacion":{"en":"Nationality of the USA: American.","es":"Nacionalidad de EE. UU.: American."}},
  {"id":"m2-08","juego":"Who, what, where?","tipo":"una","nivel":2,"enunciado":"How do you say 30 in English?","opciones":["thirty","thirteen","three","thirty-three"],"respuesta":"thirty","etiqueta":"numbers","explicacion":{"en":"30 is thirty; 13 is thirteen.","es":"30 es thirty; 13 es thirteen."}},
  {"id":"m2-09","juego":"Who, what, where?","tipo":"una","nivel":2,"enunciado":"___ do you do? — I’m a student.","opciones":["What","Who","Where","When"],"respuesta":"What","etiqueta":"wh_questions","explicacion":{"en":"What do you do? asks about your job.","es":"What do you do? pregunta por tu trabajo."}},
  {"id":"m2-10","juego":"Who, what, where?","tipo":"una","nivel":2,"enunciado":"Complete: Where ___ she from?","opciones":["is","are","am","do"],"respuesta":"is","etiqueta":"to_be","explicacion":{"en":"With she, use is.","es":"Con she, usa is."}},
  {"id":"m2-11","juego":"Who, what, where?","tipo":"corregir","nivel":1,"enunciado":"Where you are from?","opciones":["Where are you from?","Where you from are?","Where do you from?"],"respuesta":"Where are you from?","etiqueta":"wh_questions","explicacion":{"en":"In questions, put are before you.","es":"En preguntas, pon are antes de you."}},
  {"id":"m2-12","juego":"Who, what, where?","tipo":"corregir","nivel":1,"enunciado":"How old you are?","opciones":["How old are you?","How you old are?","How old do you?"],"respuesta":"How old are you?","etiqueta":"wh_questions","explicacion":{"en":"Question order: How old + are + you.","es":"Orden de pregunta: How old + are + you."}},
  {"id":"m2-13","juego":"Who, what, where?","tipo":"corregir","nivel":2,"enunciado":"I am colombian.","opciones":["I’m Colombian.","I am colombian.","I from Colombian."],"respuesta":"I’m Colombian.","etiqueta":"nationalities","explicacion":{"en":"Nationalities start with a capital letter.","es":"Las nacionalidades empiezan con mayúscula."}},
  {"id":"m2-14","juego":"Who, what, where?","tipo":"corregir","nivel":2,"enunciado":"She have 20 years.","opciones":["She is 20 years old.","She has 20 years.","She have 20 years old."],"respuesta":"She is 20 years old.","etiqueta":"age","explicacion":{"en":"Age uses is: She is 20 years old.","es":"La edad usa is: She is 20 years old."}},
  {"id":"m2-15","juego":"Who, what, where?","tipo":"unir","nivel":1,"pares":[{"izq":"Colombia","der":"Colombian"},{"izq":"Brazil","der":"Brazilian"},{"izq":"Mexico","der":"Mexican"},{"izq":"Spain","der":"Spanish"}],"etiqueta":"nationalities","explicacion":{"en":"Each country has its nationality.","es":"Cada país tiene su nacionalidad."}},
  {"id":"m2-16","juego":"Who, what, where?","tipo":"unir","nivel":2,"pares":[{"izq":"What’s your name?","der":"Marlin."},{"izq":"Where are you from?","der":"Colombia."},{"izq":"How old are you?","der":"Twenty-five."},{"izq":"What do you do?","der":"I’m a student."}],"etiqueta":"wh_questions","explicacion":{"en":"Match each question with its answer.","es":"Une cada pregunta con su respuesta."}},
  {"id":"m2-17","juego":"Who, what, where?","tipo":"ordenar","nivel":1,"palabras":["My","name","is","Marlin."],"respuesta":"My name is Marlin.","etiqueta":"word_order","explicacion":{"en":"My name + is + name.","es":"My name + is + nombre."}},
  {"id":"m2-18","juego":"Who, what, where?","tipo":"ordenar","nivel":2,"palabras":["Where","are","you","from?"],"respuesta":"Where are you from?","etiqueta":"word_order","explicacion":{"en":"Where + are + you + from.","es":"Where + are + you + from."}},
  {"id":"m2-19","juego":"Who, what, where?","tipo":"mejor","nivel":2,"enunciado":"Someone asks where you are from.","opciones":[{"t":"I’m from Colombia.","valor":"mejor","por_que":{"en":"Best: a full sentence.","es":"Mejor: una frase completa."}},{"t":"Colombia.","valor":"tambien","por_que":{"en":"Also correct: a short answer.","es":"También correcta: una respuesta corta."}},{"t":"I from Colombia.","valor":"no","por_que":{"en":"Not correct: am is missing.","es":"No correcta: falta am."}}],"etiqueta":"wh_questions"},
  {"id":"m2-20","juego":"Who, what, where?","tipo":"mejor","nivel":2,"enunciado":"Someone asks: “What do you do?” You study.","opciones":[{"t":"I’m a student.","valor":"mejor","por_que":{"en":"Best: a clear full answer.","es":"Mejor: una respuesta completa y clara."}},{"t":"Student.","valor":"tambien","por_que":{"en":"Also correct: very short.","es":"También correcta: muy corta."}},{"t":"I am student.","valor":"no","por_que":{"en":"Not correct: a is missing.","es":"No correcta: falta a."}}],"etiqueta":"wh_questions"},
]

// Drawings for each exercise (Aplika icons; moon and four flags added for this class), by id: [imagen, revela].
const PICTURES = {
  'm1-01': ['sunrise', 'sunrise'], 'm1-02': ['heart', 'heart'], 'm1-03': ['woman', 'woman'], 'm1-04': ['flag-co', 'flag-co'], 'm1-05': ['woman', 'woman'],
  'm1-06': ['moon', 'moon'], 'm1-07': ['calendar', 'calendar'], 'm1-08': ['flag-mx', 'flag-mx'], 'm1-09': ['heart', 'heart'], 'm1-10': ['qmark', 'qmark'],
  'm1-11': ['calendar', 'calendar'], 'm1-12': ['woman', 'woman'], 'm1-13': ['man', 'man'], 'm1-14': ['flag-co', 'flag-co'], 'm1-15': ['bubble', 'bubble'],
  'm1-16': ['bubble', 'bubble'], 'm1-17': ['heart', 'heart'], 'm1-18': ['bubble', 'bubble'], 'm1-19': ['book', 'book'], 'm1-20': ['qmark', 'qmark'],
  'm2-01': ['qmark', 'qmark'], 'm2-02': ['roadsign', 'roadsign'], 'm2-03': ['calendar', 'calendar'], 'm2-04': ['flag-br', 'flag-br'], 'm2-05': ['pencil', 'pencil'],
  'm2-06': ['book', 'book'], 'm2-07': ['flag-us', 'flag-us'], 'm2-08': ['pencil', 'pencil'], 'm2-09': ['book', 'book'], 'm2-10': ['woman', 'woman'],
  'm2-11': ['roadsign', 'roadsign'], 'm2-12': ['calendar', 'calendar'], 'm2-13': ['flag-co', 'flag-co'], 'm2-14': ['calendar', 'calendar'], 'm2-15': ['flag-br', 'flag-br'],
  'm2-16': ['bubble', 'bubble'], 'm2-17': ['woman', 'woman'], 'm2-18': ['roadsign', 'roadsign'], 'm2-19': ['flag-co', 'flag-co'], 'm2-20': ['book', 'book'],
}

export const MEET_AND_GREET = RAW_MEET_AND_GREET.map((item) => fromNote(item, 'meet-and-greet', PICTURES))
export const WHO_WHAT_WHERE = RAW_WHO_WHAT_WHERE.map((item) => fromNote(item, 'who-what-where', PICTURES))

/** Readable names of the etiquetas (English with its Spanish translation). */
export const HELLO_ETIQUETAS_BI = {
  greetings: { en: 'Greetings', es: 'Saludos' },
  to_be: { en: 'Verb to be: am, is, are', es: 'Verbo to be: am, is, are' },
  age: { en: 'Age: I’m … years old', es: 'La edad: I’m … years old' },
  questions: { en: 'Questions about you', es: 'Preguntas sobre ti' },
  wh_questions: { en: 'What, where, how', es: 'What, where, how' },
  nationalities: { en: 'Countries and nationalities', es: 'Países y nacionalidades' },
  numbers: { en: 'Numbers', es: 'Números' },
  alphabet: { en: 'The alphabet', es: 'El alfabeto' },
  word_order: { en: 'Word order', es: 'Orden de las palabras' },
}

export const HELLO_ETIQUETAS = Object.fromEntries(Object.entries(HELLO_ETIQUETAS_BI).map(([tag, name]) => [tag, `${name.en} · ${name.es}`]))
