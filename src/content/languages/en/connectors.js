// Tema 3: conectores. Elaboración propia.
import { piece, topicActivities } from './build.js'

export const CONNECTORS = topicActivities(3, {
  card: {
    title: 'Unir ideas',
    blocks: [
      { title: 'Cada conector dice una relación', table: [['', 'Sirve para', 'Ejemplo'], ['because', 'la causa', 'I left because I was tired.'], ['so', 'la consecuencia', 'I was tired, so I left.'], ['but', 'el contraste', 'It works, but it is slow.'], ['although', 'a pesar de', 'Although it was late, I stayed.']] },
      { title: 'Uno solo basta', body: 'En español se dice «aunque…, pero». En inglés no van juntos; tampoco because y so.', examples: ['Although it was hard, I finished.', 'It was hard, but I finished.'] },
      { title: 'However', body: 'Es como «sin embargo». Va al empezar una frase nueva, seguido de coma.', examples: ['The app was ready. However, the server was down.'] },
      { title: 'Ordenar una historia', examples: ['First, I checked the cables.', 'Then I restarted the computer.', 'In the end, it worked.'], body: 'first, then, after that, finally, in the end.' },
    ],
  },
  listen: {
    title: '¿Qué conector oíste?',
    pairs: [
      ['I was tired, so I left.', 'I was tired, but I stayed.', 'so anuncia una consecuencia; but, algo contrario.'],
      ['I stayed because it was raining.', 'I stayed although it was raining.', 'because: por la lluvia. although: a pesar de ella.'],
      ['First we tested it.', 'Then we tested it.', 'first: en primer lugar. then: después.'],
      ['In the end, it worked.', 'At the end of the day, it worked.', 'in the end: finalmente. at the end of: al final de algo.'],
      ['We can go now or later.', 'We can go now and later.', 'or: una de dos. and: las dos.'],
      ['I’ll help if you ask.', 'I’ll help when you ask.', 'if: quizá pidas. when: cuando pidas.'],
      ['He works and studies.', 'He works or studies.', 'and suma; or separa.'],
      ['It was cheap, so we bought it.', 'It was cheap, though we didn’t buy it.', 'though marca contraste, como although.'],
    ],
  },
  first: {
    title: 'Arma la idea',
    titulo: 'Build: Join the ideas',
    mecanica: 'ordena',
    mision: ['Put the pieces in order. Join the ideas.', 'Ordena las piezas y une las ideas.'],
    rows: [
      piece('reconocer', 'Me quedé en casa porque estaba enfermo.', 'I stayed home because I was sick', ['I stayed home', 'because', 'I was sick'], 'First the fact, then the cause.', 'Primero el hecho y luego la causa.', 'because'),
      piece('reconocer', 'Estaba lloviendo, así que tomamos un taxi.', 'It was raining so we took a taxi', ['It was raining', 'so', 'we took a taxi'], 'Cause first, then so.', 'La causa primero y luego so.', 'so'),
      piece('reconocer', 'Es barato, pero es lento.', 'It is cheap but it is slow', ['It is cheap', 'but', 'it is slow'], 'but joins two opposite ideas.', 'but une dos ideas opuestas.', 'but'),
      piece('construir', 'Aunque era tarde, seguimos trabajando.', 'Although it was late we kept working', ['Although', 'it was late', 'we kept working', 'but'], 'Although does not need but.', 'Con although no va but.', 'although', 'but'),
      piece('construir', 'Primero revisé el cable y luego reinicié el equipo.', 'First I checked the cable and then I restarted the computer', ['First', 'I checked the cable', 'and then', 'I restarted the computer', 'and than'], 'then means after that; than compares.', 'then es «luego»; than compara.', 'order', 'and than'),
      piece('construir', 'Al final, todo funcionó.', 'In the end everything worked', ['In the end', 'everything', 'worked', 'At end'], 'We say in the end.', 'Se dice in the end.', 'order', 'At end'),
      piece('producir', 'Estudio inglés porque quiero viajar.', 'I study English because I want to travel.', null, 'because gives the reason.', 'because da la razón.', 'because'),
      piece('producir', 'El sistema falló, así que llamé a soporte.', 'The system failed, so I called support.', null, 'so gives the result.', 'so da la consecuencia.', 'so'),
    ],
  },
  practice: {
    title: 'Elige el conector',
    rows: [
      ['The system was slow, ___ we restarted it.', 'so', ['because', 'although'], 'Lo segundo es la consecuencia: so.'],
      ['We restarted it ___ it was slow.', 'because', ['so', 'however'], 'Lo segundo es la causa: because.'],
      ['___ I studied a lot, I was nervous.', 'Although', ['Because', 'But'], 'A pesar de: although.'],
      ['It is a good phone, ___ it is expensive.', 'but', ['because', 'so'], 'Contraste: but.'],
      ['The plan was simple. ___, it failed.', 'However', ['Because', 'Although'], 'Frase nueva con coma: However.'],
      ['First I read the email, and ___ I called her.', 'then', ['than', 'so that'], 'then: después. than es para comparar.'],
      ['We looked for it everywhere and, ___, we found it.', 'in the end', ['at end', 'in final'], 'in the end: finalmente.'],
      ['Although it was late, ___', 'we kept working.', ['but we kept working.', 'so we kept working.'], 'Con although no va but ni so.'],
      ['I don’t teach on Sundays, ___ I’m free.', 'so', ['but', 'because'], 'Consecuencia: so.'],
      ['He passed the test ___ the difficult questions.', 'despite', ['although', 'because'], 'despite va antes de un sustantivo; although, antes de una frase.'],
    ],
  },
  second: {
    title: 'El chat del equipo',
    titulo: 'Chat: The team group',
    mecanica: 'chat',
    mision: ['Your team writes. Pick the reply that joins well.', 'Tu equipo escribe. Elige la respuesta que une bien.'],
    rows: [
      ['reconocer', 'The demo is cancelled!', '¡Cancelaron la demostración!', 'Really? But we worked so hard!', ['Really? So we worked so hard!'], 'but shows contrast.', 'but marca contraste.', 'contraste'],
      ['reconocer', 'I couldn’t open the file.', 'No pude abrir el archivo.', 'That’s because it’s too big.', ['That’s so it’s too big.'], 'because gives the cause.', 'because da la causa.', 'causa'],
      ['reconocer', 'The internet is down again.', 'Se cayó el internet otra vez.', 'So we can’t upload it today.', ['Because we can’t upload it today.'], 'so shows the result.', 'so muestra la consecuencia.', 'consecuencia'],
      ['construir', 'You fixed it in ten minutes?', '¿Lo arreglaste en diez minutos?', 'Yes, although it looked difficult.', ['Yes, although but it looked difficult.'], 'One connector is enough.', 'Basta un conector.', 'contraste'],
      ['construir', 'Why were you late?', '¿Por qué llegaste tarde?', 'First the bus broke down, and then it rained.', ['First the bus broke down, and than it rained.'], 'then = after that.', 'then: después.', 'orden'],
      ['construir', 'Did the client accept?', '¿Aceptó el cliente?', 'In the end, yes!', ['At end, yes!'], 'We say in the end.', 'Se dice in the end.', 'orden'],
      ['producir', 'Are you coming to the meeting?', '¿Vienes a la reunión?', 'I’d like to, but I have a class.', null, 'but introduces the problem.', 'but presenta el problema.', 'contraste', ['Say no with "but".', 'Di que no con «but».']],
      ['producir', 'The server is slow today.', 'El servidor está lento hoy.', 'Yes, so I’m going to restart it.', null, 'so introduces your action.', 'so presenta tu acción.', 'consecuencia', ['Answer with "so".', 'Responde con «so».']],
    ],
  },
  lines: [
    ['I was tired, but I finished the report.', 'Estaba cansado, pero terminé el informe.', 'Haz una pausa corta antes de «but».'],
    ['The internet was down, so we worked offline.', 'No había internet, así que trabajamos sin conexión.', 'Pausa en la coma. worked termina en /t/.'],
    ['Although it was difficult, I didn’t give up.', 'Aunque fue difícil, no me rendí.', 'La «th» de although vibra: /ɔːlˈðoʊ/.'],
    ['I changed the password because someone had it.', 'Cambié la contraseña porque alguien la tenía.', 'changed termina en /d/. «because» va sin pausa.'],
    ['However, the problem came back the next day.', 'Sin embargo, el problema volvió al día siguiente.', 'Pausa después de «However».'],
    ['First we tested it, then we fixed it, and in the end it worked.', 'Primero lo probamos, luego lo arreglamos y al final funcionó.', 'tested /ɪd/, fixed /t/, worked /t/.'],
  ],
  talk: 'Te entrevistan sobre un problema que resolviste',
  mission: {
    title: 'Cuenta un problema que resolviste',
    intro: 'Cuéntalo en un minuto, uniendo las ideas. Evita frases cortas y sueltas. Grábate y escúchate.',
    steps: ['First…', '…because…', 'So I…', 'However…', 'In the end…'],
    checks: ['Usé al menos cuatro conectores distintos', 'No junté although con but', 'Hice pausas donde van', 'La historia tiene final'],
  },
})
