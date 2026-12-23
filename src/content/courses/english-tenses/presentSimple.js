export const PRESENT_SIMPLE = {
  id: 'present-simple',
  title: 'Present Simple',
  lessons: [
    {
      id: 'prs-l1-estructura',
      title: 'Estructura y usos',
      theory: [
        { type: 'text', text: 'Present Simple: hábitos, rutinas y hechos que siempre son ciertos. Con he / she / it el verbo termina en -s.' },
        { type: 'table', columns: ['Sujeto', 'Verbo', 'Ejemplo'], rows: [
          ['I / you / we / they', 'verbo base', 'They play football.'],
          ['he / she / it', 'verbo + -s', 'She plays football.'],
        ] },
        { type: 'example', text: 'My brother studies every night.', translation: 'Mi hermano estudia todas las noches.' },
        { type: 'tip', text: 'Ortografía de he / she / it: work → works, watch → watches, study → studies, go → goes. Palabras típicas: every day, always, usually, on Mondays.' },
        { type: 'scene', title: 'La rutina de Ana', items: [
          { emoji: '🌅', text: 'She wakes up at six.', translation: 'Ella se despierta a las seis.' },
          { emoji: '🍳', text: 'She cooks breakfast.', translation: 'Ella prepara el desayuno.' },
          { emoji: '🏫', text: 'She goes to school.', translation: 'Ella va a la escuela.' },
          { emoji: '📚', text: 'She studies English.', translation: 'Ella estudia inglés.' },
        ] },
        { type: 'timeline', title: 'Pasa una y otra vez, no solo ahora', now: 50, events: [
          { emoji: '🌅', label: 'wakes up (every day)', from: 5, to: 95 },
          { emoji: '⚽', label: 'plays football (on Saturdays)', from: 20, to: 80 },
        ] },
      ],
      exercises: [
        { id: 'prs-l1-e1', type: 'choice', prompt: 'Elige la forma correcta.', sentence: 'My sister ___ in a bank.', options: ['work', 'works', 'working'], answer: 'works' },
        { id: 'prs-l1-e2', type: 'typed', prompt: 'Completa con «study» en Present Simple.', sentence: 'He ___ English every day.', answer: 'studies' },
        { id: 'prs-l1-e3', type: 'choice', prompt: 'Elige la forma de «watch».', sentence: 'She ___ TV at night.', options: ['watchs', 'watches', 'watching'], answer: 'watches' },
        { id: 'prs-l1-e4', type: 'choice', prompt: '¿Cuál frase es correcta?', options: ['They play football on Sundays.', 'They plays football on Sundays.', 'They playing football on Sundays.'], answer: 'They play football on Sundays.' },
        { id: 'prs-l1-e5', type: 'reorder', prompt: 'Ordena: Ella va a la escuela en bus.', tokens: ['She', 'goes', 'to', 'school', 'by', 'bus.'], answer: ['She', 'goes', 'to', 'school', 'by', 'bus.'] },
        { id: 'prs-l1-e6', type: 'match', prompt: 'Une el verbo con su forma para he / she / it.', pairs: [['work', 'works'], ['watch', 'watches'], ['study', 'studies'], ['go', 'goes']] },
        { id: 'prs-l1-e7', type: 'open', prompt: 'Cuenta 2 cosas que haces todos los días.', hints: ['I ... every day', 'I always ...'], modelAnswer: 'I wake up at seven. I drink coffee every morning.' },
      ],
    },
    {
      id: 'prs-l2-negativas-preguntas',
      title: 'Negativas y preguntas',
      theory: [
        { type: 'text', text: 'Con do / does se forma la negativa y la pregunta. Después de do / does el verbo va siempre en base, sin -s.' },
        { type: 'table', columns: ['Forma', 'Estructura', 'Ejemplo'], rows: [
          ['Negativa', 'don\'t / doesn\'t + verbo base', 'He doesn\'t work here.'],
          ['Pregunta', 'Do / Does + sujeto + verbo base?', 'Does she like coffee?'],
          ['Con wh-', 'Wh- + do / does + sujeto + verbo?', 'Where do you live?'],
          ['Respuesta corta', 'Yes, I do. / No, he doesn\'t.', 'Do they play? Yes, they do.'],
        ] },
        { type: 'example', text: 'Does your brother play the guitar? No, he doesn\'t.', translation: '¿Tu hermano toca la guitarra? No.' },
        { type: 'tip', text: 'La -s se la lleva does, no el verbo: Does she work? ✓ — Does she works? ✗.' },
        { type: 'scene', title: 'Lo que Tom hace y lo que no', items: [
          { emoji: '🎮', text: 'He plays video games.', translation: 'Él juega videojuegos.' },
          { emoji: '😴', text: 'He doesn\'t sleep early.', translation: 'Él no duerme temprano.' },
          { emoji: '🏃', text: 'He doesn\'t run.', translation: 'Él no corre.' },
          { emoji: '🎧', text: 'He listens to music.', translation: 'Él escucha música.' },
        ] },
        { type: 'timeline', title: 'Hábito: sí o no', now: 50, events: [
          { emoji: '🎧', label: 'listens to music (always)', from: 5, to: 95 },
          { emoji: '🏃', label: 'doesn\'t run (never)', from: 40, to: 60 },
        ] },
      ],
      exercises: [
        { id: 'prs-l2-e1', type: 'choice', prompt: 'Elige la negativa correcta.', sentence: 'My father ___ coffee.', options: ['doesn\'t drink', 'don\'t drink', 'doesn\'t drinks'], answer: 'doesn\'t drink' },
        { id: 'prs-l2-e2', type: 'typed', prompt: 'Completa la negativa.', sentence: 'They ___ work on Sundays.', answer: 'don\'t', alternatives: ['do not'] },
        { id: 'prs-l2-e3', type: 'choice', prompt: 'Elige la pregunta correcta.', options: ['Does she speak English?', 'Does she speaks English?', 'Do she speak English?'], answer: 'Does she speak English?' },
        { id: 'prs-l2-e4', type: 'reorder', prompt: 'Ordena: ¿Dónde vives?', tokens: ['Where', 'do', 'you', 'live?'], answer: ['Where', 'do', 'you', 'live?'] },
        { id: 'prs-l2-e5', type: 'choice', prompt: '¿Does he play? Respuesta corta negativa.', options: ['No, he doesn\'t.', 'No, he don\'t.', 'No, he isn\'t.'], answer: 'No, he doesn\'t.' },
        { id: 'prs-l2-e6', type: 'match', prompt: 'Une pregunta y respuesta corta.', pairs: [['Do you like pizza?', 'Yes, I do.'], ['Does she work here?', 'No, she doesn\'t.'], ['Do they live nearby?', 'Yes, they do.']] },
        { id: 'prs-l2-e7', type: 'typed', prompt: 'Completa la pregunta con «does».', sentence: '___ your sister like music?', answer: 'Does' },
      ],
    },
    {
      id: 'prs-l3-reto-creativo',
      title: 'Reto creativo',
      theory: [
        { type: 'text', text: 'Los adverbios de frecuencia dicen cuántas veces: always, usually, often, sometimes, never. Van antes del verbo principal y después de to be.' },
        { type: 'example', text: 'I usually walk to work, but I am never late.', translation: 'Normalmente camino al trabajo, pero nunca llego tarde.' },
        { type: 'tip', text: 'Orden: sujeto + adverbio + verbo (She always studies). Con to be: sujeto + be + adverbio (He is always happy). Errores comunes: olvidar la -s (He work ✗) o usar does con -s (Does he works? ✗).' },
        { type: 'scene', title: 'Un sábado normal', items: [
          { emoji: '🌅', text: 'I always wake up late.', translation: 'Siempre me despierto tarde.' },
          { emoji: '🐕', text: 'I usually walk my dog.', translation: 'Normalmente paseo a mi perro.' },
          { emoji: '🛒', text: 'I sometimes go shopping.', translation: 'A veces voy de compras.' },
          { emoji: '💼', text: 'I never work.', translation: 'Nunca trabajo.' },
        ] },
        { type: 'timeline', title: 'Qué tan seguido', now: 50, events: [
          { emoji: '🌅', label: 'always wake up late', from: 5, to: 95 },
          { emoji: '🛒', label: 'sometimes go shopping', from: 30, to: 70 },
        ] },
      ],
      exercises: [
        { id: 'prs-l3-e1', type: 'hunt', prompt: 'Detective: toca la palabra incorrecta.', tokens: ['She', 'always', 'study', 'in', 'the', 'library.'], wrongIndex: 2, correction: 'She always studies in the library.' },
        { id: 'prs-l3-e2', type: 'hunt', prompt: 'Detective: toca la palabra incorrecta.', tokens: ['Does', 'he', 'works', 'on', 'Saturdays?'], wrongIndex: 2, correction: 'Does he work on Saturdays?' },
        { id: 'prs-l3-e3', type: 'hunt', prompt: 'Detective: toca la palabra incorrecta.', tokens: ['They', 'doesn\'t', 'like', 'fish.'], wrongIndex: 1, correction: 'They don\'t like fish.' },
        { id: 'prs-l3-e4', type: 'dialogue', prompt: 'Conoces a un compañero nuevo.', lines: [
          { who: 'Friend', text: 'Do you play any sport?' },
          { who: 'Tú', options: ['Yes, I play football on Sundays.', 'Yes, I plays football on Sundays.', 'Yes, I am play football on Sundays.'], answer: 'Yes, I play football on Sundays.' },
          { who: 'Friend', text: 'Does your brother play too?' },
          { who: 'Tú', options: ['No, he doesn\'t. He swims.', 'No, he don\'t. He swims.', 'No, he doesn\'t. He swim.'], answer: 'No, he doesn\'t. He swims.' },
        ] },
        { id: 'prs-l3-e5', type: 'reorder', prompt: 'Ordena: Ellos nunca llegan tarde.', tokens: ['They', 'never', 'arrive', 'late.'], answer: ['They', 'never', 'arrive', 'late.'] },
        { id: 'prs-l3-e6', type: 'open', prompt: 'Describe la rutina de un familiar con 3 frases y un adverbio de frecuencia.', hints: ['My mother always ...', 'She usually ...', 'She never ...'], modelAnswer: 'My mother always wakes up early. She usually cooks breakfast. She never drinks coffee.' },
      ],
    },
  ],
  // Repaso del módulo: ejercicios distintos a los de las lecciones, en otros contextos.
  reviewExercises: [
    { id: 'prs-r1', from: 'prs-l1-estructura', type: 'choice', prompt: 'En la oficina. Elige la forma correcta.', sentence: 'My boss ___ at eight every day.', options: ['arrive', 'arrives', 'arriving'], answer: 'arrives' },
    { id: 'prs-r2', from: 'prs-l1-estructura', type: 'choice', prompt: 'En el parque. Elige la forma correcta.', sentence: 'The dog ___ after the ball.', options: ['runs', 'run', 'running'], answer: 'runs' },
    { id: 'prs-r3', from: 'prs-l2-negativas-preguntas', type: 'choice', prompt: 'Elige la negativa correcta.', sentence: 'We ___ eat meat.', options: ['don\'t', 'doesn\'t', 'isn\'t'], answer: 'don\'t' },
    { id: 'prs-r4', from: 'prs-l2-negativas-preguntas', type: 'reorder', prompt: 'Ordena: ¿Ella habla inglés?', tokens: ['Does', 'she', 'speak', 'English?'], answer: ['Does', 'she', 'speak', 'English?'] },
    { id: 'prs-r5', from: 'prs-l3-reto-creativo', type: 'hunt', prompt: 'Detective: toca la palabra incorrecta.', tokens: ['He', 'usually', 'drink', 'tea', 'at', 'night.'], wrongIndex: 2, correction: 'He usually drinks tea at night.' },
    { id: 'prs-r6', from: 'prs-l3-reto-creativo', type: 'open', prompt: 'Cuenta qué haces siempre y qué nunca haces los domingos (2 frases).', hints: ['I always ...', 'I never ...'], modelAnswer: 'I always sleep late. I never study on Sundays.' },
  ],
}
