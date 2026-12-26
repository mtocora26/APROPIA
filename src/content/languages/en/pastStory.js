// Tema 1: pasado simple y continuo, con la historia de un cliente difícil. Elaboración propia.

const PAIRS = [
  ['They wait for an answer.', 'They waited for an answer.', 'wait → waited: se agrega una sílaba, /ɪd/.'],
  ['I call every customer.', 'I called every customer.', 'call → called: /d/, sin sílaba nueva.'],
  ['We open at eight.', 'We opened at eight.', 'open → opened: /d/, sin sílaba nueva.'],
  ['I ask a question.', 'I asked a question.', 'ask → asked: la k y la t van pegadas, sin sílaba nueva.'],
  ['I check every order.', 'I checked every order.', 'check → checked: /t/, sin sílaba nueva.'],
  ['They need a refund.', 'They needed a refund.', 'need → needed: se agrega una sílaba, /ɪd/.'],
  ['They say it is late.', 'They said it is late.', 'say → said: suena «sed», no «seid».'],
  ['We tell the manager.', 'We told the manager.', 'tell → told: cambia la vocal, /oʊ/.'],
  ['I speak to the driver.', 'I spoke to the driver.', 'speak → spoke: cambia la vocal, /oʊ/.'],
  ['They take the bus.', 'They took the bus.', 'take → took: cambia la vocal, /ʊ/.'],
]

/** `[frase, respuesta, [distractores], por qué]` */
const QUESTIONS = [
  ['The system stopped while I ___ a customer.', 'was helping', ['help', 'were helping'], 'Estaba en curso cuando pasó lo otro. Con I va was.'],
  ['The customer ___ very angry yesterday.', 'was', ['were', 'is'], 'The customer es una sola persona: was.'],
  ['Did he ___ for your name?', 'ask', ['asked', 'asking'], 'Después de did, el verbo vuelve a su forma base.'],
  ['First I checked the order, and then I ___ the problem.', 'explained', ['explain', 'was explain'], 'Un hecho después de otro: pasado simple.'],
  ['What ___ when the manager arrived?', 'were you doing', ['did you doing', 'you were doing'], 'Pregunta en continuo: were + you + -ing.'],
  ['She ___ the policy, so I explained it again.', 'didn’t understand', ['didn’t understood', 'wasn’t understand'], 'didn’t ya marca el pasado; el verbo va en base.'],
  ['Two customers ___ in line at that moment.', 'were waiting', ['was waiting', 'were wait'], 'Son dos: were, y el verbo con -ing.'],
  ['He started yelling, but I ___ calm.', 'stayed', ['stay', 'staying'], 'La historia va en pasado: no saltes al presente.'],
  ['I was nervous, but I ___ the answer.', 'knew', ['was knowing', 'know'], 'know es un verbo de estado: va en simple.'],
  ['He ___ his order was late.', 'said', ['say', 'sayed'], 'say es irregular: said.'],
]

const bi = (en, es) => ({ en, es })
const ex = (id, ronda, frase, frase_es, respuesta, otras, porque, etiqueta, instruccion) => ({
  id: `cd-${id}`,
  ronda,
  frase,
  frase_es,
  ...(otras && { opciones: [respuesta, ...otras] }),
  respuesta,
  porque,
  etiqueta,
  ...(instruccion && { instruccion }),
})

export const DIFFICULT_CUSTOMER = {
  id: 'en-cliente-dificil',
  titulo: 'Counter: The difficult customer',
  mecanica: 'mostrador',
  mision: bi('A customer is angry. Explain what happened, in the past.', 'Un cliente está molesto. Explica qué pasó, en pasado.'),
  banco: [
    ex('r1', 'reconocer', 'Did you receive my email?', '¿Recibió mi correo?', 'Yes, I received it this morning.', ['Yes, I receive it this morning.'], bi('This morning is finished: received.', 'Ya pasó: received.'), 'regular'),
    ex('r2', 'reconocer', 'Where was my order yesterday?', '¿Dónde estaba mi pedido ayer?', 'It was in our warehouse.', ['It were in our warehouse.'], bi('It goes with was.', 'It va con was.'), 'was / were'),
    ex('r3', 'reconocer', 'What did your coworker say?', '¿Qué dijo su compañera?', 'She said it was on its way.', ['She say it was on its way.'], bi('Say is irregular: said.', 'Say es irregular: said.'), 'irregular'),
    ex('r4', 'reconocer', 'Did you call the delivery company?', '¿Llamó a la empresa de envíos?', 'Yes, I called them an hour ago.', ['Yes, I call them an hour ago.'], bi('Ago needs the past: called.', 'Ago pide pasado: called.'), 'regular'),
    ex('c1', 'construir', 'Why didn’t you answer the phone?', '¿Por qué no contestó el teléfono?', 'I was helping another customer.', ['I helping another customer.', 'I were helping another customer.'], bi('I + was + -ing: it was in progress.', 'I + was + -ing: estaba en curso.'), 'continuo'),
    ex('c2', 'construir', 'Did you check the address?', '¿Revisó la dirección?', 'Yes, I checked it twice.', ['Yes, I did checked it twice.', 'Yes, I was check it twice.'], bi('One past form is enough: checked.', 'Basta una marca de pasado: checked.'), 'regular'),
    ex('c3', 'construir', 'What happened to my package?', '¿Qué pasó con mi paquete?', 'The driver took it to the wrong building.', ['The driver taked it to the wrong building.', 'The driver takes it to the wrong building.'], bi('Take is irregular: took.', 'Take es irregular: took.'), 'irregular'),
    ex('c4', 'construir', 'What were you doing when I called?', '¿Qué estaba haciendo cuando llamé?', 'I was talking to the manager.', ['I talk to the manager.', 'I was talk to the manager.'], bi('Was needs -ing: was talking.', 'Was pide -ing: was talking.'), 'continuo'),
    ex('c5', 'construir', 'Did they tell you about the delay?', '¿Le avisaron de la demora?', 'No, they didn’t tell me.', ['No, they didn’t told me.', 'No, they not told me.'], bi('After didn’t, use the base verb: tell.', 'Después de didn’t va el verbo base: tell.'), 'did'),
    ex('p1', 'producir', 'So what happened with my order?', 'Entonces, ¿qué pasó con mi pedido?', 'The driver went to the wrong address, so I called him.', null, bi('Go and call in the past: went, called.', 'Go y call en pasado: went, called.'), 'historia', bi('Answer aloud. Use go and call.', 'Responde en voz alta. Usa go y call.')),
    ex('p2', 'producir', 'What did the manager say?', '¿Qué dijo la gerente?', 'She said you needed a refund.', null, bi('Say and need in the past: said, needed.', 'Say y need en pasado: said, needed.'), 'historia', bi('Answer aloud. Use say and need.', 'Responde en voz alta. Usa say y need.')),
    ex('p3', 'producir', 'What were you doing when the system stopped?', '¿Qué estaba haciendo cuando se cayó el sistema?', 'I was checking your order when it stopped.', null, bi('Long action with -ing; the interruption in the simple past.', 'La acción larga con -ing; la que interrumpe, en simple.'), 'historia', bi('Answer aloud. Use check and stop.', 'Responde en voz alta. Usa check y stop.')),
    ex('p4', 'producir', 'And how did you solve it?', '¿Y cómo lo resolvió?', 'I spoke to the driver and he brought the package.', null, bi('Speak and bring in the past: spoke, brought.', 'Speak y bring en pasado: spoke, brought.'), 'historia', bi('Answer aloud. Use speak and bring.', 'Responde en voz alta. Usa speak y bring.')),
  ],
}

/** `pastDoors`: el juego de verbos en pasado que ya existe en el Arcade. */
export const pastStoryActivities = (pastDoors) => [
  {
    id: 'en-1-ficha',
    kind: 'ficha',
    title: 'La acción y el fondo',
    blocks: [
      { title: 'La idea', body: 'El pasado simple hace avanzar la historia: pasó esto y luego esto. El pasado continuo pinta lo que ya estaba ocurriendo.', examples: ['I was helping a customer when the system stopped.'] },
      {
        title: 'Cómo se forman',
        table: [['', 'Simple', 'Continuo'], ['Afirmar', 'He called.', 'He was calling.'], ['Negar', 'He didn’t call.', 'He wasn’t calling.'], ['Preguntar', 'Did he call?', 'Was he calling?']],
      },
      { title: 'Was o were', body: 'I, he, she, it llevan was. You, we, they llevan were. «The customer» es una persona: was.', examples: ['The customer was angry.', 'The customers were angry.'] },
      { title: 'Did ya marca el pasado', body: 'Después de did o didn’t, el verbo vuelve a su forma base.', examples: ['Did he call?', 'I didn’t understand.'] },
      { title: 'No saltes al presente', body: 'Si la historia empezó en pasado, sigue en pasado hasta el final.', examples: ['He said his order was late, and I checked it.'] },
    ],
    ask: 'Explica la regla con tus palabras, como en una clase.',
  },
  { id: 'en-1-oido', kind: 'oido', title: '¿Presente o pasado?', items: PAIRS.map(([present, past, why], index) => ({ id: `en-1-oido-${index + 1}`, options: [present, past], why })) },
  { id: 'en-1-puertas', kind: 'juego', title: 'Las puertas del pasado', game: pastDoors },
  { id: 'en-1-practica', kind: 'practica', title: 'Simple, continuo, was y were', items: QUESTIONS.map(([prompt, answer, others, why], index) => ({ id: `en-1-q${index + 1}`, prompt, answer, options: [answer, ...others], why })) },
  { id: 'en-1-mostrador', kind: 'juego', title: 'El cliente difícil', game: DIFFICULT_CUSTOMER },
  {
    id: 'en-1-hablar',
    kind: 'hablar',
    title: 'Frases de la historia',
    lines: [
      { text: 'The customer wanted the order on Friday.', es: 'El cliente quería el pedido el viernes.', tip: 'wanted tiene dos sílabas, /ɪd/. «The order» suena /ði/.' },
      { text: 'I asked for the address and checked the invoice.', es: 'Pedí la dirección y revisé la factura.', tip: 'asked y checked terminan en /t/, sin sílaba nueva.' },
      { text: 'He said the email was wrong.', es: 'Dijo que el correo estaba mal.', tip: 'said suena «sed». «The email» suena /ði/.' },
      { text: 'I told the manager, and she called the office.', es: 'Le conté a la gerente y ella llamó a la oficina.', tip: 'told lleva /oʊ/; called termina en /d/. «The manager» /ðə/, «the office» /ði/.' },
      { text: 'We solved the problem, and he thanked me.', es: 'Resolvimos el problema y me dio las gracias.', tip: 'solved termina en /d/; thanked, en /t/.' },
      { text: 'In the end, the customer bought another one.', es: 'Al final, el cliente compró otro.', tip: '«The end» suena /ði/. bought lleva /ɔː/ y la gh no suena.' },
    ],
  },
  { id: 'en-1-ia', kind: 'ia', title: 'Cuéntale a un amigo tu peor cliente' },
  {
    id: 'en-1-mision',
    kind: 'mision',
    title: 'Cuenta la historia en un minuto',
    intro: 'Cuéntala tres veces: la primera completa, la segunda más corta y la tercera en un minuto. Graba la última y escúchala.',
    steps: ['One day…', 'I was …ing when…', 'He said…', 'So I…', 'In the end…'],
    checks: ['Todos los verbos quedaron en pasado', 'Se oyen los finales en -ed', 'Usé was con una sola persona', 'La historia tiene final'],
  },
]
