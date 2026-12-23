// Present Perfect vs Past Perfect: las dos usan el mismo participio y solo cambia el auxiliar
// (have/has vs had). Lo que las separa es el punto de vista: AHORA (have/has) o OTRO MOMENTO DEL
// PASADO (had). La teoría marca justo lo que confunde: already / just / never...before / for / since,
// las contracciones ('ve, 's, 'd) y los errores típicos. Todo se resuelve tocando, sin escribir.
const PICK = 'Elige: ¿have/has (ahora) o had (antes de otro momento pasado)?'

const c = (id, sentence, answer, others, explanation, extra = {}) => ({
  id,
  type: 'choice',
  prompt: PICK,
  sentence,
  options: [answer, ...others],
  answer,
  explanation,
  ...extra,
})

export const PRESENT_PERFECT_VS_PAST_PERFECT = {
  id: 'present-perfect-vs-past-perfect',
  title: 'Present Perfect vs Past Perfect',
  lessons: [
    {
      id: 'ppv-l1-ahora-o-antes',
      title: '¿Ahora o antes?',
      theory: [
        { type: 'text', text: 'Las dos formas usan el MISMO participio (finished, gone, seen). Lo único que cambia es el auxiliar, y con él, el punto de vista: Present Perfect (have/has) mira el pasado DESDE AHORA. Past Perfect (had) lo mira DESDE OTRO MOMENTO DEL PASADO.' },
        { type: 'table', columns: ['Qué cambia', 'Present Perfect', 'Past Perfect'], rows: [
          ['Auxiliar', 'have / has', 'had (con todos los sujetos)'],
          ['Punto de vista', 'AHORA', 'Otro momento del pasado'],
          ['Se conecta con', 'el presente: resultado o experiencia', 'otra acción pasada que vino después'],
          ['Ejemplo', 'I have lost my keys. (ahora no las tengo)', "I had lost my keys, so I couldn't get in."],
          ['En español', 'he perdido', 'había perdido'],
        ] },
        { type: 'example', text: 'I have lost my keys. I can\'t open the door now.', translation: 'He perdido mis llaves. Ahora no puedo abrir la puerta. (AHORA)' },
        { type: 'example', text: "I had lost my keys, so I couldn't open the door.", translation: 'Había perdido mis llaves, así que no pude abrir la puerta. (ANTES de ese momento del pasado)' },
        { type: 'tip', text: 'Truco: si hablas de cómo están las cosas AHORA, usa have/has. Si cuentas una historia en pasado y algo ya había pasado antes, usa had. «He» y «había» en español te ayudan: he comido → have eaten · había comido → had eaten.' },
        { type: 'scene', title: 'Mismo verbo, dos momentos', items: [
          { emoji: '🔑', text: 'I have lost my keys.', translation: 'He perdido mis llaves. (y ahora no las tengo)' },
          { emoji: '🚪', text: "I had lost my keys, so I couldn't get in.", translation: 'Había perdido mis llaves, así que no pude entrar. (antes de ese momento)' },
          { emoji: '⏰', text: 'I had slept before the alarm rang.', translation: 'Había dormido antes de que sonara la alarma.' },
        ] },
        { type: 'timeline', title: 'Dos puntos de vista', now: 90, events: [
          { emoji: '🔑', label: 'I had lost my keys (antes)', from: 25 },
          { emoji: '🚪', label: "I couldn't get in (después, todavía pasado)", from: 55 },
          { emoji: '🔒', label: 'I have lost my keys (AHORA sigue así)', from: 85 },
        ] },
      ],
      exercises: [
        c('ppv-l1-e1', "Look! I ___ my keys. I can't open the door now.", 'have lost', ['had lost'], '«Now» (ahora no puedo abrir): el resultado está en el presente → have lost.', { picture: '🔑' }),
        c('ppv-l1-e2', 'Yesterday I was late because I ___ the bus.', 'had missed', ['have missed'], 'Es una historia de ayer: perder el bus pasó antes de llegar tarde → had missed.', { picture: '🚌' }),
        { id: 'ppv-l1-e3', type: 'choice', picture: '🍽️', prompt: '¿Cuál significa «Ya había comido cuando él llegó»?', options: ['I had eaten when he arrived.', 'I have eaten when he arrived.'], answer: 'I had eaten when he arrived.', explanation: 'Había comido = had eaten. «Have eaten» es «he comido» (ahora).' },
        { id: 'ppv-l1-e4', type: 'match', picture: '💡', prompt: 'Une cada frase con lo que significa.', pairs: [['I have finished', 'Terminé y ahora estoy libre'], ['I had finished', 'Terminé antes de otro momento pasado'], ['he perdido', 'have lost'], ['había perdido', 'had lost']] },
        { id: 'ppv-l1-e5', type: 'hunt', picture: '😢', prompt: 'Detective: toca la palabra incorrecta.', tokens: ['Yesterday', 'I', 'was', 'late', 'because', 'I', 'have', 'missed', 'the', 'bus.'], wrongIndex: 6, correction: 'Yesterday I was late because I had missed the bus.' },
        { id: 'ppv-l1-e6', type: 'reorder', picture: '⏳', prompt: 'Arma la frase: Él ya se había ido cuando yo llegué.', tokens: ['He', 'had', 'left', 'when', 'I', 'arrived.'], answer: ['He', 'had', 'left', 'when', 'I', 'arrived.'] },
      ],
    },
    {
      id: 'ppv-l2-palabras-trampa',
      title: 'Palabras que confunden',
      theory: [
        { type: 'text', text: 'Hay palabras que aparecen en los DOS tiempos (already, just, never...before, for, yet). Por eso confunden. La palabra no decide: decide el momento desde el que hablas.' },
        { type: 'table', columns: ['Palabra', 'Con have/has (AHORA)', 'Con had (antes de otro momento pasado)'], rows: [
          ['already', 'She has already left. (y ahora no está)', 'She had already left when I arrived.'],
          ['just', 'He has just called.', 'He had just called when the bell rang.'],
          ['never ... before', 'I have never seen snow. (en mi vida)', 'I had never seen snow before that day.'],
          ['for / since', 'I have lived here for 3 years. (y sigo aquí)', 'I had lived there for 3 years when I moved.'],
          ['yet', 'Have you finished yet?', "She hadn't finished yet when we arrived."],
        ] },
        { type: 'table', columns: ['Solo Present Perfect (ahora)', 'Solo Past Perfect (historia en pasado)'], rows: [
          ['ever, so far, lately, recently', 'by the time + pasado simple'],
          ['today, this week, this year (sin terminar)', 'when + pasado simple'],
          ['now, still, up to now', 'before / after + pasado simple'],
        ] },
        { type: 'example', text: 'By the time we arrived, she had already left.', translation: 'Para cuando llegamos, ella ya se había ido.' },
        { type: 'tip', text: 'Mira la otra frase. ¿Hay un verbo en pasado simple (arrived, rang, moved)? Entonces es had. ¿Hay today, this week, so far, now? Entonces es have/has.' },
        { type: 'tip', text: 'Ojo: con yesterday, last year, in 2010 o ago no va ni have ni had: va pasado simple (I saw her yesterday).' },
      ],
      exercises: [
        c('ppv-l2-e1', 'She ___ already left when I arrived.', 'had', ['has', 'did', 'was'], 'already + when I arrived (pasado simple): salió antes → had already left.'),
        c('ppv-l2-e2', "I ___ never seen snow in my life, and I'm 30 now.", 'have', ['had', 'did', 'was'], 'in my life y «now»: hablas desde ahora → have never seen.'),
        c('ppv-l2-e3', 'By the time the movie started, we ___ bought the tickets.', 'had', ['have', 'has', 'did'], 'By the time + pasado simple (started): comprar fue antes → had bought.'),
        c('ppv-l2-e4', 'We ___ lived here for ten years, and we love it.', 'have', ['had', 'has', 'did'], '«Love» está en presente: vivimos aquí hasta hoy → have lived.'),
        c('ppv-l2-e5', 'She ___ lived there for ten years when she moved to Bogotá.', 'had', ['has', 'have', 'was'], 'when she moved (pasado simple): los diez años vienen antes → had lived.'),
        c('ppv-l2-e6', '___ you finished your homework yet? I need the computer now.', 'Have', ['Had', 'Did', 'Has'], '«Now»: preguntas desde ahora, y you pide have → Have you finished...?'),
        c('ppv-l2-e7', 'He ___ just called when the bell rang.', 'had', ['has', 'have', 'did'], 'when the bell rang (pasado simple): llamó justo antes → had just called.'),
        c('ppv-l2-e8', 'So far this week, I ___ studied three times.', 'have', ['had', 'did', 'was'], 'So far this week (la semana no terminó): hablas desde ahora → have studied.'),
      ],
    },
    {
      id: 'ppv-l3-errores-contracciones',
      title: 'Errores y contracciones',
      theory: [
        { type: 'text', text: 'Los errores más comunes: usar el pasado simple como participio (have went), mezclar los dos tiempos en una frase y no saber qué es \'s o \'d. Aquí los tienes juntos.' },
        { type: 'table', columns: ['Error', 'Correcto', 'Por qué'], rows: [
          ['I have went to Cali.', 'I have gone to Cali.', 'went es pasado simple; el participio de go es gone'],
          ['She had left before I have arrived.', 'She had left before I arrived.', 'La acción de después va en pasado simple'],
          ['Yesterday I have seen her.', 'Yesterday I saw her.', 'yesterday pide pasado simple'],
          ['I had lived here since 2020. (y sigo)', 'I have lived here since 2020.', 'Si sigues viviendo aquí hoy, es have'],
        ] },
        { type: 'table', columns: ['Contracción', 'Significa', 'Ejemplo'], rows: [
          ["'ve", 'have', "I've finished. (ahora)"],
          ["'s", 'has (o is)', "She's gone = She has gone."],
          ["'d + participio", 'had', "I'd already left when you called."],
          ["'d + verbo base", 'would (otro tiempo)', "I'd go = I would go."],
        ] },
        { type: 'tip', text: "Después de 's o 'd mira la palabra siguiente: un participio (gone, finished) → has / had. Un verbo base (go) → would. Una -ing → is." },
      ],
      exercises: [
        { id: 'ppv-l3-e1', type: 'hunt', picture: '🚶', prompt: 'Detective: toca la palabra incorrecta.', tokens: ['She', 'has', 'went', 'to', 'the', 'market.'], wrongIndex: 2, correction: 'She has gone to the market.' },
        { id: 'ppv-l3-e2', type: 'hunt', picture: '🚌', prompt: 'Detective: toca la palabra incorrecta.', tokens: ['She', 'had', 'left', 'before', 'I', 'have', 'arrived.'], wrongIndex: 5, correction: 'She had left before I arrived.' },
        { id: 'ppv-l3-e3', type: 'hunt', picture: '👀', prompt: 'Detective: toca la palabra incorrecta.', tokens: ['Yesterday', 'I', 'have', 'seen', 'my', 'teacher.'], wrongIndex: 2, correction: 'Yesterday I saw my teacher.' },
        { id: 'ppv-l3-e4', type: 'choice', picture: '📝', prompt: "En «I'd finished before she called», la 'd es...", options: ['had', 'would', 'did', 'is'], answer: 'had', explanation: "'d + participio (finished) = had. Con un verbo base sería would." },
        { id: 'ppv-l3-e5', type: 'choice', picture: '🏃', prompt: "En «She's gone to the bank» (ahora no está), la 's es...", options: ['has', 'is', 'was', 'does'], answer: 'has', explanation: "'s + participio (gone) = has. She's gone = She has gone." },
        c('ppv-l3-e6', 'Look! The door is open. Someone ___ it.', 'has opened', ['had opened', 'did open', 'was open'], '«Is open» (ahora): resultado presente → has opened.', { picture: '🚪' }),
        c('ppv-l3-e7', 'The door was open when I got there. Someone ___ it.', 'had opened', ['has opened', 'did open', 'was open'], 'Era una escena del pasado (was open, got): abrirla fue antes → had opened.', { picture: '🔑' }),
        { id: 'ppv-l3-e8', type: 'reorder', picture: '🌍', prompt: 'Arma la frase: Yo nunca he estado allí.', tokens: ['I', 'have', 'never', 'been', 'there.'], answer: ['I', 'have', 'never', 'been', 'there.'] },
      ],
    },
    {
      id: 'ppv-l4-quiz-mixto',
      title: 'Quiz mixto',
      theory: [
        { type: 'text', text: 'Todo junto, con el formato de la evaluación: lee la situación y elige. Antes de responder pregúntate: ¿hablo de AHORA o cuento algo que pasó antes de otro momento del pasado?' },
        { type: 'tip', text: 'Descarta primero los distractores: el presente (breaks), formas mal escritas (was break) y el auxiliar que no encaja con el momento.' },
      ],
      exercises: [
        c('ppv-l4-e1', 'Maria is happy because she ___ her exam results today.', 'has received', ['had received', 'receives', 'was receive'], 'Is happy y today: hablas desde ahora → has received.'),
        c('ppv-l4-e2', 'Maria was happy because she ___ her results before the party started.', 'had received', ['has received', 'receives', 'was receive'], 'Was happy y started: historia en pasado, recibirlos fue antes → had received.'),
        c('ppv-l4-e3', "Tom can't play today because he ___ his leg.", 'has broken', ['had broken', 'breaks', 'was break'], "Can't play today (ahora): resultado en el presente → has broken."),
        c('ppv-l4-e4', "Tom couldn't play last week because he ___ his leg.", 'had broken', ['has broken', 'breaks', 'was break'], "Couldn't play last week (pasado): romperse fue antes → had broken."),
        c('ppv-l4-e5', 'By the time I got to the station, the train ___.', 'had left', ['has left', 'leaves', 'was leave'], 'By the time I got (pasado simple): el tren salió antes → had left.'),
        c('ppv-l4-e6', "The train isn't here. It ___ already.", 'has left', ['had left', 'leaves', 'was leave'], "Isn't here (ahora): resultado presente → has left."),
        c('ppv-l4-e7', 'We ___ in this city for 5 years, and we still like it.', 'have lived', ['had lived', 'lives', 'was live'], 'Still like it: sigue siendo cierto hoy → have lived.'),
        c('ppv-l4-e8', 'The students ___ the classroom already when the teacher came in.', 'had cleaned', ['have cleaned', 'has cleaned', 'cleaning'], 'already + when the teacher came in (pasado simple): limpiaron antes → had cleaned.'),
      ],
    },
  ],
  // Repaso del módulo: preguntas distintas a las de las lecciones, también de elegir.
  reviewExercises: [
    { ...c('ppv-r1', "I ___ my phone! Can you call it? I can't find it now.", 'have lost', ['had lost'], 'Can\'t find it now: resultado presente → have lost.'), from: 'ppv-l1-ahora-o-antes' },
    { ...c('ppv-r2', 'When we arrived, the film ___ already started.', 'had', ['has', 'have', 'did'], 'When we arrived (pasado simple) + already: empezó antes → had already started.'), from: 'ppv-l2-palabras-trampa' },
    { id: 'ppv-r3', from: 'ppv-l3-errores-contracciones', type: 'choice', prompt: "En «We'd already eaten when they came», la 'd es...", options: ['had', 'would', 'did', 'is'], answer: 'had', explanation: "'d + participio (eaten) = had." },
    { ...c('ppv-r4', 'I ___ never traveled abroad, but next month I will.', 'have', ['had', 'did', 'was'], 'Next month: hablas desde ahora → have never traveled.'), from: 'ppv-l4-quiz-mixto' },
  ],
}
