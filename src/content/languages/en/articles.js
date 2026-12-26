// Tema 4: artículos a, an, the y sin artículo. Elaboración propia.
import { topicActivities } from './build.js'

export const ARTICLES = topicActivities(4, {
  card: {
    title: 'A, an, the o nada',
    blocks: [
      { title: 'Cuál va', table: [['', 'Cuándo', 'Ejemplo'], ['a / an', 'uno cualquiera, o se menciona por primera vez', 'I have a meeting.'], ['the', 'los dos sabemos cuál', 'The meeting starts now.'], ['nada', 'en general, con plurales o incontables', 'Teachers need patience.']] },
      { title: 'Profesiones', body: 'Con un oficio en singular siempre va a o an.', examples: ['I am an English teacher.', 'My mother is a nurse.'] },
      { title: 'a o an depende del sonido', body: 'an antes de sonido de vocal; a antes de sonido de consonante.', examples: ['an hour (la h no suena)', 'a university (suena «yu»)', 'an easy test'] },
      { title: 'Cómo suena the', body: '/ðə/ antes de consonante y /ði/ antes de vocal.', examples: ['the book, the university', 'the office, the hour'] },
    ],
  },
  listen: {
    title: '¿Cuál oíste?',
    pairs: [
      ['I need a pen.', 'I need the pen.', 'a: cualquiera. the: ese que ya conocemos.'],
      ['She is a teacher.', 'She is the teacher.', 'a: una de muchas. the: la de este grupo.'],
      ['I saw a dog.', 'I saw the dogs.', 'Cambia el artículo y la s final.'],
      ['Coffee is expensive.', 'The coffee is expensive.', 'Sin artículo: el café en general. the: este café.'],
      ['He went to school.', 'He went to the school.', 'to school: a estudiar. to the school: al edificio.'],
      ['It’s an old car.', 'It’s a gold car.', 'an old suena pegado: «anold».'],
      ['Give me an apple.', 'Give me the apple.', 'an: una. the: esa manzana.'],
      ['We have a class today.', 'We have class today.', 'La «a» es muy débil: escúchala con cuidado.'],
    ],
  },
  first: {
    title: 'La ruleta del profesor',
    titulo: 'Wheel: A, an, the or nothing',
    mecanica: 'ruleta',
    mision: ['Spin the wheel. Say the sentence with the right article.', 'Gira la ruleta. Di la frase con el artículo correcto.'],
    rows: [
      ['reconocer', 'I am ___ teacher.', 'Soy profesor.', 'a', ['an', 'the'], 'Jobs take a or an.', 'Los oficios llevan a o an.', 'a-an'],
      ['reconocer', 'She is ___ engineer.', 'Ella es ingeniera.', 'an', ['a', 'the'], 'an before a vowel sound.', 'an antes de vocal.', 'a-an'],
      ['reconocer', 'I waited for ___ hour.', 'Esperé una hora.', 'an', ['a', 'the'], 'The h in hour is silent.', 'La h de hour no suena.', 'a-an'],
      ['reconocer', 'He studies at ___ university.', 'Él estudia en una universidad.', 'a', ['an', '(nada)'], 'university starts with a "you" sound.', 'university empieza con sonido «yu».', 'a-an'],
      ['construir', '___ sun is very strong today.', 'El sol está muy fuerte hoy.', 'The', ['A', 'An'], 'There is only one sun.', 'Solo hay un sol.', 'the'],
      ['construir', 'I bought a book. ___ book is great.', 'Compré un libro. El libro es genial.', 'The', ['A', 'An'], 'Second mention takes the.', 'La segunda vez va the.', 'the'],
      ['construir', '___ life is beautiful.', 'La vida es hermosa.', '(nada)', ['The', 'A'], 'Life in general: no article.', 'La vida en general no lleva artículo.', 'zero'],
      ['producir', 'your job', 'tu oficio', 'I am an English teacher.', null, 'A job needs an article.', 'El oficio necesita artículo.', 'a-an', ['Say your job.', 'Di a qué te dedicas.']],
      ['producir', 'your classroom', 'tu salón', 'There is a board and the teacher’s desk.', null, 'a for new things, the for the known one.', 'a para lo nuevo, the para lo conocido.', 'the', ['Name two things there.', 'Nombra dos cosas que hay.']],
    ],
  },
  practice: {
    title: 'A, an, the o nada',
    rows: [
      ['I want to be ___ polyglot.', 'a', ['(nada)', 'the'], 'Lo que uno es o quiere ser lleva a.'],
      ['I study ___ systems engineering.', '(nada)', ['a', 'the'], 'Una carrera en general no lleva artículo.'],
      ['I speak ___ English at work.', '(nada)', ['the', 'an'], 'Los idiomas van sin artículo.'],
      ['Can you turn on ___ computer on my desk?', 'the', ['a', '(nada)'], 'Sabemos cuál: el de mi escritorio.'],
      ['My brother is ___ honest man.', 'an', ['a', '(nada)'], 'La h de honest no suena.'],
      ['___ children learn languages fast.', '(nada)', ['The', 'A'], 'Los niños en general: sin artículo.'],
      ['It was ___ best class of the year.', 'the', ['a', '(nada)'], 'Los superlativos llevan the.'],
      ['I have ___ idea.', 'an', ['a', '(nada)'], 'idea empieza con sonido de vocal.'],
      ['We need ___ information about the course.', '(nada)', ['an', 'a'], 'information es incontable.'],
      ['I play ___ guitar at church.', 'the', ['a', '(nada)'], 'Con instrumentos se usa the.'],
    ],
  },
  second: {
    title: 'Puertas en la sala de profesores',
    titulo: 'Doors: Teachers’ meeting',
    mecanica: 'puertas',
    mision: ['A new colleague asks. Open the door with the good answer.', 'Un colega nuevo pregunta. Abre la puerta con la buena respuesta.'],
    rows: [
      ['reconocer', 'What do you do?', '¿A qué te dedicas?', 'I’m a teacher.', ['I’m teacher.'], 'Jobs need a or an.', 'El oficio lleva a o an.', 'a-an'],
      ['reconocer', 'What do you teach?', '¿Qué enseñas?', 'I teach English.', ['I teach the English.'], 'Languages take no article.', 'Los idiomas van sin artículo.', 'zero'],
      ['reconocer', 'Where is your classroom?', '¿Dónde queda tu salón?', 'It’s next to the library.', ['It’s next to a library.'], 'We mean the school library.', 'Es la biblioteca del colegio.', 'the'],
      ['construir', 'Do you have a degree?', '¿Tienes un título?', 'I’m doing a degree in engineering.', ['I’m doing degree in the engineering.'], 'a degree, but engineering alone.', 'a degree, y engineering solo.', 'a-an'],
      ['construir', 'What do you take to class?', '¿Qué llevas a clase?', 'A laptop and the book we use.', ['Laptop and a book we use.'], 'a for any laptop, the for that book.', 'a para uno cualquiera, the para ese libro.', 'the'],
      ['construir', 'Do you like your students?', '¿Te gustan tus estudiantes?', 'Yes, teenagers are fun.', ['Yes, the teenagers are a fun.'], 'Teenagers in general: no article.', 'En general: sin artículo.', 'zero'],
      ['producir', 'What is the hardest part of the job?', '¿Qué es lo más difícil del trabajo?', 'The hardest part is finding time.', null, 'Superlatives take the; time takes none.', 'El superlativo lleva the; time, nada.', 'the', ['Start with "The hardest part".', 'Empieza con «The hardest part».']],
    ],
  },
  lines: [
    ['I’m an English teacher at a school.', 'Soy profesor de inglés en un colegio.', '«I’m an English» se une: «aimaninglish».'],
    ['The office is next to the library.', 'La oficina está junto a la biblioteca.', '«the office» /ði/, «the library» /ðə/.'],
    ['I study engineering at a university in the city.', 'Estudio ingeniería en una universidad de la ciudad.', '«a university» lleva sonido «yu».'],
    ['I always take a laptop and the class book.', 'Siempre llevo un portátil y el libro de la clase.', 'La «a» es muy corta y débil.'],
    ['The answer is at the end of the unit.', 'La respuesta está al final de la unidad.', '«the answer» y «the end» suenan /ði/.'],
    ['It was an honour to meet the other teachers.', 'Fue un honor conocer a los otros profesores.', '«an honour» sin h; «the other» /ði/.'],
  ],
  talk: 'Preséntate a un colega nuevo',
  mission: {
    title: 'Preséntate como profesor',
    intro: 'Habla un minuto sobre tu trabajo, tu carrera y lo que llevas a clase. Grábate y escúchate.',
    steps: ['I’m a…', 'I teach…', 'I’m studying…', 'In my classroom there is a…', 'The best part is…'],
    checks: ['Puse a o an antes de cada oficio', 'No puse the a los idiomas ni a las cosas en general', 'Dije the /ði/ antes de vocal', 'No me quedé sin terminar las frases'],
  },
})
