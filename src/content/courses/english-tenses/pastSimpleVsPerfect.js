// Past Simple vs Past Perfect: ¿cuál elijo? Todo es de tocar (nada de teclado), con una sola regla
// por lección y una palabra pista por ejercicio, pensado para sesiones cortas y poca concentración.
// Cada ejercicio de elegir lleva una pista (already, by the time, before / yesterday, then, last night)
// que deja UNA sola respuesta posible; sin pista, «ate» y «had eaten» serían ambas correctas.
export const PAST_SIMPLE_VS_PERFECT = {
  id: 'past-simple-vs-perfect',
  title: 'Past Simple vs Past Perfect',
  lessons: [
    {
      id: 'spp-l1-primero-despues',
      title: '¿Qué pasó primero?',
      theory: [
        { type: 'text', text: 'Un solo truco: cuando hay DOS cosas en el pasado, la que pasó PRIMERO lleva had + participio (Past Perfect). La que pasó DESPUÉS va en pasado simple.' },
        { type: 'table', columns: ['¿Cuántas acciones?', 'Tiempo', 'Ejemplo'], rows: [
          ['Una sola, ordenada', 'Past Simple', 'I ate pizza.'],
          ['La que pasó PRIMERO', 'Past Perfect (had + participio)', 'I had eaten.'],
          ['La que pasó DESPUÉS', 'Past Simple', '...when she called.'],
        ] },
        { type: 'example', text: 'I had eaten when she called.', translation: 'Yo ya había comido cuando ella llamó. (primero comí, después llamó)' },
        { type: 'timeline', title: 'Primero → después', now: 90, events: [
          { emoji: '🍕', label: 'I had eaten (primero)', from: 25 },
          { emoji: '📞', label: 'She called (después)', from: 60 },
        ] },
        { type: 'scene', title: 'Primero una, después otra', items: [
          { emoji: '🚌', text: 'The bus had left.', translation: 'El bus ya se había ido. (primero)' },
          { emoji: '🏃', text: 'I arrived.', translation: 'Yo llegué. (después)' },
          { emoji: '😢', text: 'I missed the bus.', translation: 'Perdí el bus. (resultado)' },
        ] },
        { type: 'tip', text: 'Pregúntate: ¿cuál pasó primero? Esa lleva had. La otra, pasado simple.' },
      ],
      exercises: [
        { id: 'spp-l1-e1', type: 'reorder', picture: '⏳', prompt: 'Línea de tiempo: toca las tarjetas en el orden en que pasó. ¿Qué pasó primero?', tokens: ['Anna had left.', 'Tom arrived.', 'Tom was sad.'], answer: ['Anna had left.', 'Tom arrived.', 'Tom was sad.'], explanation: 'Primero Anna se fue (had left), después llegó Tom, y por eso Tom estaba triste.' },
        { id: 'spp-l1-e2', type: 'choice', picture: '🍕', prompt: '¿Qué pasó primero? «I had eaten before she called.»', options: ['I ate', 'She called'], answer: 'I ate', explanation: 'Lo que lleva had (had eaten) pasó primero.' },
        { id: 'spp-l1-e3', type: 'choice', picture: '🎬', prompt: 'Anna had left. Then Tom arrived. ¿Tom vio a Anna?', options: ['Sí, la vio', 'No, ya se había ido'], answer: 'No, ya se había ido', explanation: 'Anna had left = ya se había ido antes de que Tom llegara.' },
        { id: 'spp-l1-e4', type: 'hunt', picture: '🍿', prompt: 'Detective: toca la palabra incorrecta.', tokens: ['When', 'I', 'arrived,', 'the', 'movie', 'have', 'already', 'started.'], wrongIndex: 5, correction: 'When I arrived, the movie had already started.' },
        { id: 'spp-l1-e5', type: 'reorder', picture: '🚌', prompt: 'Arma la frase con las fichas: Ella se había ido antes de que yo llegara.', tokens: ['She', 'had', 'left', 'before', 'I', 'arrived.'], answer: ['She', 'had', 'left', 'before', 'I', 'arrived.'] },
        { id: 'spp-l1-e6', type: 'choice', picture: '⏰', prompt: '¿Qué pasó primero? «By the time we got home, the movie had started.»', options: ['We got home', 'The movie started'], answer: 'The movie started', explanation: 'By the time + had: la película empezó antes de que llegáramos.' },
      ],
    },
    {
      id: 'spp-l2-palabras-pista',
      title: 'Las palabras pista',
      theory: [
        { type: 'text', text: 'Las palabras pista te dicen el tiempo sin pensar mucho. Si ves una de la columna azul, usa had + participio. Si ves una de la otra, usa pasado simple.' },
        { type: 'table', columns: ['Past Simple (una acción)', 'Past Perfect (ya había pasado)'], rows: [
          ['yesterday', 'already'],
          ['last night', 'before'],
          ['then / after that', 'by the time'],
          ['at 5 pm', 'never ... before'],
        ] },
        { type: 'example', text: 'By the time I arrived, she had already gone.', translation: 'Para cuando llegué, ella ya se había ido.' },
        { type: 'scene', title: 'Pista → tiempo', items: [
          { emoji: '📅', text: 'Yesterday I ate pizza.', translation: 'Ayer comí pizza. (Past Simple)' },
          { emoji: '✅', text: 'I had already eaten.', translation: 'Ya había comido. (Past Perfect)' },
          { emoji: '🌙', text: 'Last night I watched TV.', translation: 'Anoche vi televisión. (Past Simple)' },
        ] },
        { type: 'tip', text: 'Ante la duda: busca already, before o by the time. Si no aparece ninguno, casi siempre es pasado simple.' },
      ],
      exercises: [
        { id: 'spp-l2-e1', type: 'choice', picture: '🍕', prompt: 'Elige el tiempo con la palabra pista.', sentence: 'Yesterday I ___ pizza.', options: ['ate', 'had eaten'], answer: 'ate', explanation: 'Yesterday = un momento del pasado → Past Simple.' },
        { id: 'spp-l2-e2', type: 'choice', picture: '🚌', prompt: 'Elige el tiempo con la palabra pista.', sentence: 'By the time we arrived, the train ___.', options: ['left', 'had left'], answer: 'had left', explanation: 'By the time = para cuando → primero pasó el tren, por eso had left.' },
        { id: 'spp-l2-e3', type: 'choice', picture: '📺', prompt: 'Elige el tiempo con la palabra pista.', sentence: 'Last night I ___ a movie with my sister.', options: ['watched', 'had watched'], answer: 'watched', explanation: 'Last night = momento puntual → Past Simple.' },
        { id: 'spp-l2-e4', type: 'choice', picture: '📚', prompt: 'Elige el tiempo con la palabra pista.', sentence: 'Before the class started, I ___ my homework.', options: ['finished', 'had finished'], answer: 'had finished', explanation: 'Before = antes de otra acción → Past Perfect.' },
        { id: 'spp-l2-e5', type: 'choice', picture: '🚪', prompt: 'Elige el tiempo con la palabra pista.', sentence: 'Then she ___ the door.', options: ['opened', 'had opened'], answer: 'opened', explanation: 'Then = después, en orden → Past Simple.' },
        { id: 'spp-l2-e6', type: 'match', picture: '💡', prompt: 'Une la palabra pista con la forma que pide.', pairs: [['yesterday', 'ate'], ['already', 'had eaten'], ['last night', 'watched'], ['by the time', 'had watched']] },
      ],
    },
    {
      id: 'spp-l3-historia',
      title: 'Historia: ¿quién se comió la pizza?',
      theory: [
        { type: 'text', text: 'Ahora todo junto. Lee la historia, elige la frase correcta y la historia sigue. Si te equivocas, aparece una explicación corta.' },
        { type: 'table', columns: ['Para recordar', 'Ejemplo'], rows: [
          ['Primero → had + participio', 'The pizza had disappeared.'],
          ['Después → pasado simple', 'When I got home...'],
          ['Participios que no se escriben igual', 'go → gone · see → seen · eat → eaten'],
        ] },
        { type: 'timeline', title: 'La pizza', now: 90, events: [
          { emoji: '🍕', label: 'The pizza had disappeared (primero)', from: 30 },
          { emoji: '🏠', label: 'I got home (después)', from: 60 },
        ] },
        { type: 'tip', text: 'Participios que salen mucho: gone, seen, eaten, written, taken, done.' },
      ],
      exercises: [
        { id: 'spp-l3-e1', type: 'dialogue', picture: '🍕', prompt: 'Historia: llegas a casa y la pizza ya no está. Elige qué dices.', lines: [
          { who: '📖', text: 'You got home at 8 pm. Your pizza was not on the table.' },
          { who: 'You', options: ['When I got home, the pizza had already disappeared.', 'When I got home, the pizza has already disappeared.', 'When I got home, the pizza had already disappear.'], answer: 'When I got home, the pizza had already disappeared.' },
          { who: 'Brother', text: 'Sorry! I was very hungry, so I ate it.' },
          { who: 'You', options: ['I was sad because I had wanted it for dinner.', 'I was sad because I have wanted it for dinner.', 'I was sad because I had want it for dinner.'], answer: 'I was sad because I had wanted it for dinner.' },
        ] },
        { id: 'spp-l3-e2', type: 'choice', picture: '👀', prompt: 'Tom had gone home. Then Sara arrived. ¿Sara vio a Tom?', options: ['Sí, lo vio', 'No, ya se había ido'], answer: 'No, ya se había ido', explanation: 'Tom had gone = ya se había ido antes de que Sara llegara.' },
        { id: 'spp-l3-e3', type: 'hunt', picture: '📝', prompt: 'Detective: toca la palabra incorrecta.', tokens: ['She', 'had', 'wrote', 'the', 'letter', 'before', 'noon.'], wrongIndex: 2, correction: 'She had written the letter before noon.' },
        { id: 'spp-l3-e4', type: 'hunt', picture: '🍽️', prompt: 'Detective: toca la palabra incorrecta.', tokens: ['After', 'he', 'had', 'eaten,', 'he', 'has', 'gone', 'out.'], wrongIndex: 5, correction: 'After he had eaten, he went out.' },
        { id: 'spp-l3-e5', type: 'reorder', picture: '⏳', prompt: 'Línea de tiempo: toca en el orden en que pasó.', tokens: ['I had missed the bus.', 'I was late for class.', 'The teacher was angry.'], answer: ['I had missed the bus.', 'I was late for class.', 'The teacher was angry.'], explanation: 'Primero perdí el bus (causa), después llegué tarde y el profesor se enojó.' },
        { id: 'spp-l3-e6', type: 'match', picture: '💡', prompt: 'Une el verbo con su participio (el que va después de had).', pairs: [['go', 'gone'], ['see', 'seen'], ['eat', 'eaten'], ['write', 'written']] },
      ],
    },
  ],
  // Repaso del módulo: ejercicios distintos a los de las lecciones, en otros contextos (todos de tocar).
  reviewExercises: [
    { id: 'spp-r1', from: 'spp-l1-primero-despues', type: 'choice', picture: '🎬', prompt: '¿Qué pasó primero? «When I got to the cinema, the film had begun.»', options: ['I got to the cinema', 'The film began'], answer: 'The film began', explanation: 'had begun = la película empezó antes de que yo llegara.' },
    { id: 'spp-r2', from: 'spp-l1-primero-despues', type: 'reorder', picture: '⏳', prompt: 'Línea de tiempo: toca en el orden en que pasó.', tokens: ['Mia had cooked dinner.', 'Dad came home.', 'They ate together.'], answer: ['Mia had cooked dinner.', 'Dad came home.', 'They ate together.'] },
    { id: 'spp-r3', from: 'spp-l2-palabras-pista', type: 'choice', picture: '📚', prompt: 'Elige el tiempo con la palabra pista.', sentence: 'Last week we ___ to the beach.', options: ['went', 'had gone'], answer: 'went', explanation: 'Last week = momento puntual → Past Simple.' },
    { id: 'spp-r4', from: 'spp-l2-palabras-pista', type: 'choice', picture: '😴', prompt: 'Elige el tiempo con la palabra pista.', sentence: 'She was tired because she ___ never slept so little before.', options: ['has', 'had'], answer: 'had', explanation: 'never ... before en el pasado → had slept.' },
    { id: 'spp-r5', from: 'spp-l3-historia', type: 'hunt', picture: '📝', prompt: 'Detective: toca la palabra incorrecta.', tokens: ['I', 'had', 'saw', 'him', 'before.'], wrongIndex: 2, correction: 'I had seen him before.' },
    { id: 'spp-r6', from: 'spp-l3-historia', type: 'choice', picture: '👀', prompt: 'Anna had gone. Then Tom arrived. ¿Cuál es cierta?', options: ['Tom saw Anna.', 'Tom did not see Anna.'], answer: 'Tom did not see Anna.', explanation: 'Anna had gone = ya no estaba cuando Tom llegó.' },
  ],
}
