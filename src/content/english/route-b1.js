// Ruta B1. Elaboración propia: el orden sigue las semanas del plan (ver docs/mi-ingles/PLAN.md) y se suma la gramática
// que lista Cambridge B1 Preliminary. Ninguna explicación ni ejercicio está copiado de un manual.

const t = (title, body, examples) => ({ title, body, examples })
/** `[frase, respuesta, [distractores], por qué]` */
const qs = (week, rows) => rows.map(([prompt, answer, others, why], i) => ({ id: `b1-${week}-${i + 1}`, prompt, answer, options: [answer, ...others], why }))

const week = (n, title, goal, theory, rows, speak) => ({ n, title, goal, theory, questions: qs(n, rows), speak })

export const B1_WEEKS = [
  week(1, 'Contar el pasado', 'Narrar qué pasó, qué estaba pasando y qué solías hacer.', [
    t('Pasado simple', 'Acciones terminadas en un momento del pasado. Regulares con -ed; en preguntas y negaciones se usa did y el verbo vuelve a su forma base.', 'I visited Cali last year. Did you go? I didn’t see it.'),
    t('Pasado continuo', 'was / were + -ing: lo que estaba en curso cuando pasó otra cosa. Suele ir con when y while.', 'I was cooking when you called.'),
    t('used to', 'Costumbres o estados del pasado que ya no son así.', 'I used to play football. Did you use to live here?'),
    t('Presente perfecto o pasado simple', 'have / has + participio cuando no importa el momento o sigue conectado con ahora (ever, never, yet, already, since, for). Si dices cuándo, pasado simple.', 'I have been to Peru. I went to Peru in May.'),
  ], [
    ['I ___ dinner when the lights went out.', 'was cooking', ['cooked', 'have cooked'], 'Estaba en curso cuando pasó lo otro: pasado continuo.'],
    ['We ___ that film last Friday.', 'saw', ['have seen', 'were seeing'], 'Dice cuándo (last Friday): pasado simple.'],
    ['Did you ___ the museum?', 'visit', ['visited', 'visiting'], 'Con did el verbo va en su forma base.'],
    ['She ___ in Pasto, but now she lives in Bogotá.', 'used to live', ['was used to live', 'use to live'], 'Algo que era así y ya no: used to.'],
    ['I ___ never tried sushi.', 'have', ['did', 'was'], 'never sin un momento concreto: presente perfecto.'],
    ['While they ___, it started to rain.', 'were walking', ['walk', 'have walked'], 'while introduce la acción que estaba en curso.'],
    ['He has worked here ___ 2020.', 'since', ['for', 'from'], 'since va con el punto de inicio; for con la duración.'],
    ['___ you finished your homework yet?', 'Have', ['Did', 'Were'], 'yet va con el presente perfecto.'],
  ], ['Cuenta lo que hiciste el fin de semana pasado, con al menos una frase con when.', 'Di tres cosas que solías hacer de niño y ya no haces.']),

  week(2, 'Comparar y conectar', 'Comparar personas y cosas, y unir ideas.', [
    t('Comparativos y superlativos', 'Cortos: -er / the -est. Largos: more / the most. Irregulares: good, better, the best; bad, worse, the worst.', 'bigger than; the most expensive.'),
    t('(not) as … as, enough, too', 'as … as iguala; not as … as es «no tan». enough va después del adjetivo y antes del sustantivo. too + adjetivo es «demasiado».', 'not as cold as; old enough; enough money; too hot to sleep.'),
    t('Orden de adjetivos', 'Opinión, tamaño, edad, forma, color, origen, material y luego el sustantivo.', 'a lovely small old red Italian car'),
    t('Conectores y so / nor', 'and, but, so (así que), because (porque), although (aunque). Para «yo también» se repite el auxiliar: So do I. Para «yo tampoco»: Neither do I o Nor do I.', 'I like tea. — So do I.'),
  ], [
    ['This phone is ___ than mine.', 'cheaper', ['more cheap', 'the cheapest'], 'Adjetivo corto y than: -er.'],
    ['It is the ___ interesting book I have read.', 'most', ['more', 'much'], 'Superlativo de adjetivo largo: the most.'],
    ['My bag is not as heavy ___ yours.', 'as', ['than', 'like'], 'La comparación de igualdad es as … as.'],
    ['He is not old ___ to drive.', 'enough', ['too', 'very'], 'enough va después del adjetivo.'],
    ['She has a ___ table.', 'big old wooden', ['wooden old big', 'old big wooden'], 'Tamaño, edad y material, en ese orden.'],
    ['I was tired, ___ I went to bed.', 'so', ['because', 'although'], 'La segunda parte es consecuencia: so.'],
    ['___ it was raining, we played.', 'Although', ['Because', 'So'], 'Contraste: aunque llovía.'],
    ['“I don’t eat meat.” “___ do I.”', 'Neither', ['So', 'Either'], 'Para coincidir con una negación: Neither / Nor.'],
  ], ['Compara dos ciudades que conozcas con tres comparativos y un superlativo.', 'Describe un objeto tuyo con tres adjetivos en orden.']),

  week(3, 'Poder y obligación', 'Hablar de habilidades, reglas y consejos.', [
    t('can y could', 'Habilidad, posibilidad y permiso. Van con el verbo base, sin to. could es el pasado o una petición amable.', 'Can you swim? Could you help me?'),
    t('must, have to, mustn’t', 'must y have to: obligación (have to suele venir de fuera). mustn’t es prohibido; don’t have to es «no hace falta».', 'You mustn’t smoke here. You don’t have to come.'),
    t('should, ought to, need', 'should y ought to dan consejo. need to es necesitar; needn’t es «no hace falta».', 'You ought to rest. You needn’t wait.'),
  ], [
    ['She can ___ three languages.', 'speak', ['to speak', 'speaks'], 'Después de un modal va el verbo base.'],
    ['You ___ park here; it is forbidden.', 'mustn’t', ['don’t have to', 'needn’t'], 'Prohibición: mustn’t.'],
    ['Tomorrow is a holiday, so I ___ get up early.', 'don’t have to', ['mustn’t', 'can’t'], 'No hace falta: don’t have to.'],
    ['You look ill. You ___ see a doctor.', 'should', ['can', 'would'], 'Consejo: should.'],
    ['You ought ___ apologise.', 'to', ['for', 'that'], 'ought siempre lleva to.'],
    ['He ___ to wear a uniform at work.', 'has', ['must', 'should'], 'Solo have to lleva to: He has to.'],
    ['When I was five, I ___ read.', 'couldn’t', ['can’t', 'mustn’t'], 'Habilidad en el pasado: could / couldn’t.'],
    ['We have lots of time. We ___ hurry.', 'needn’t', ['mustn’t', 'can’t'], 'No es necesario: needn’t.'],
  ], ['Di tres reglas de tu trabajo o universidad con must, mustn’t y don’t have to.', 'Da dos consejos a alguien que quiere aprender inglés.']),

  week(4, 'Si pasa esto', 'Hablar de hechos generales y de posibilidades reales.', [
    t('Condicional cero', 'if + presente, presente: algo que siempre pasa.', 'If you heat ice, it melts.'),
    t('Primer condicional', 'if + presente, will + verbo base: algo posible en el futuro. Después de if no va will.', 'If it rains, we will stay home.'),
    t('unless y when', 'unless es «a menos que» (if not). when se usa si es seguro que va a pasar; if, si puede que no.', 'I won’t go unless you come.'),
  ], [
    ['If I ___ time, I will call you.', 'have', ['will have', 'had'], 'Después de if va presente.'],
    ['If you mix blue and yellow, you ___ green.', 'get', ['will have got', 'got'], 'Hecho general: presente en las dos partes.'],
    ['She ___ angry if you are late.', 'will be', ['is being', 'was'], 'Consecuencia posible en el futuro: will.'],
    ['You won’t pass ___ you study.', 'unless', ['if', 'when'], 'unless = si no estudias.'],
    ['I will text you ___ I get home.', 'when', ['unless', 'although'], 'Es seguro que vas a llegar: when.'],
    ['If he ___ hurry, he will miss the bus.', 'doesn’t', ['won’t', 'isn’t'], 'Negación en presente después de if.'],
    ['What will you do if it ___?', 'rains', ['will rain', 'rain'], 'Presente, con -s en tercera persona.'],
    ['If you don’t water plants, they ___.', 'die', ['would die', 'died'], 'Algo que siempre pasa: presente.'],
  ], ['Di tres cosas que harás si tienes el fin de semana libre.', 'Explica dos reglas de la naturaleza o de la cocina con el condicional cero.']),

  week(5, 'Phrasal verbs y formas en -ing', 'Usar verbos con partícula, gerundios e infinitivos.', [
    t('Phrasal verbs', 'Verbo + partícula con significado propio. get up (levantarse), turn off (apagar), look for (buscar), give up (dejar), find out (averiguar).', 'I gave up sugar.'),
    t('Separables', 'Con turn off, pick up y otros, el pronombre va en medio.', 'Turn it off (no: turn off it).'),
    t('-ing o infinitivo', 'enjoy, finish, mind, avoid + -ing. want, decide, hope, plan + to. Después de preposición, siempre -ing.', 'I enjoy reading. I want to read. Good at cooking.'),
  ], [
    ['The light is on. Please ___.', 'turn it off', ['turn off it', 'turn it of'], 'Con pronombre, va entre el verbo y la partícula.'],
    ['I’m ___ my keys. Have you seen them?', 'looking for', ['looking after', 'looking up'], 'look for = buscar.'],
    ['She decided ___ smoking.', 'to give up', ['giving up', 'give up'], 'decide + infinitivo con to.'],
    ['I enjoy ___ early.', 'getting up', ['to get up', 'get up'], 'enjoy + -ing.'],
    ['He is very good at ___.', 'cooking', ['cook', 'to cook'], 'Después de preposición, -ing.'],
    ['We need to ___ what time it starts.', 'find out', ['give up', 'turn on'], 'find out = averiguar.'],
    ['Would you mind ___ the window?', 'opening', ['to open', 'open'], 'mind + -ing.'],
    ['I hope ___ you soon.', 'to see', ['seeing', 'see'], 'hope + infinitivo con to.'],
  ], ['Cuenta tu rutina de la mañana usando tres phrasal verbs.', 'Di dos cosas que disfrutas hacer y dos que quieres aprender.']),

  week(6, 'Contar lo que dijeron', 'Repetir mensajes y preguntar con cortesía.', [
    t('Estilo indirecto', 'Al contar lo dicho, el tiempo suele retroceder: presente a pasado, will a would, can a could. Cambian también pronombres y referencias.', '“I am tired.” → He said (that) he was tired.'),
    t('say y tell', 'tell lleva la persona; say no (o la lleva con to).', 'She told me. She said to me.'),
    t('Preguntas indirectas', 'Para sonar amable se empieza con Could you tell me o Do you know, y después va el orden de afirmación, sin do.', 'Do you know where the bank is?'),
  ], [
    ['“I like jazz.” → She said she ___ jazz.', 'liked', ['likes to', 'has like'], 'El presente retrocede a pasado.'],
    ['“I will help.” → He said he ___ help.', 'would', ['will to', 'did'], 'will pasa a would.'],
    ['She ___ me that she was busy.', 'told', ['said', 'spoke'], 'Con la persona directa: tell.'],
    ['He ___ that he was from Peru.', 'said', ['told', 'told to'], 'Sin persona: say.'],
    ['Could you tell me where ___?', 'the station is', ['is the station', 'does the station'], 'En la pregunta indirecta no se invierte.'],
    ['Do you know what time ___?', 'the shop opens', ['does the shop open', 'opens the shop'], 'Sin do y con orden de afirmación.'],
    ['“I can swim.” → She said she ___ swim.', 'could', ['can to', 'might to'], 'can pasa a could.'],
    ['He asked me ___ I liked the city.', 'if', ['that', 'do'], 'Pregunta de sí o no: if.'],
  ], ['Cuenta tres cosas que alguien te dijo hoy.', 'Pregunta una dirección y una hora de forma indirecta.']),

  week(7, 'Planes y predicciones', 'Hablar del futuro y ubicarlo en el tiempo y el lugar.', [
    t('going to, will, might', 'going to: plan ya decidido o algo que se ve venir. will: decisión en el momento, promesa u opinión. might: quizá.', 'I’m going to study. I’ll get it. It might rain.'),
    t('Preposiciones de tiempo', 'at para horas (at six), on para días y fechas (on Monday), in para meses, años y partes del día (in May, in the morning). Excepción: at night.'),
    t('Preposiciones de lugar', 'at un punto (at the door), on una superficie (on the table), in dentro (in the box). into y to indican movimiento.'),
  ], [
    ['Look at those clouds. It ___ rain.', 'is going to', ['will to', 'is'], 'Se ve venir: going to.'],
    ['“The phone is ringing.” “I ___ answer it.”', 'will', ['am going', 'might to'], 'Decisión en el momento: will.'],
    ['I’m not sure. I ___ go to the party.', 'might', ['am going to', 'will definitely'], 'Duda: might.'],
    ['The class starts ___ seven o’clock.', 'at', ['on', 'in'], 'Hora: at.'],
    ['We travel ___ Friday.', 'on', ['at', 'in'], 'Día: on.'],
    ['My birthday is ___ July.', 'in', ['on', 'at'], 'Mes: in.'],
    ['The keys are ___ the table.', 'on', ['in', 'into'], 'Sobre una superficie: on.'],
    ['She walked ___ the room.', 'into', ['on', 'at'], 'Movimiento hacia dentro: into.'],
  ], ['Cuenta tus planes para el próximo mes con going to y might.', 'Describe dónde está cada cosa en tu escritorio.']),

  week(8, 'Voz pasiva', 'Decir qué se hace o se hizo sin centrarse en quién.', [
    t('Pasiva presente y pasada', 'be (am, is, are, was, were) + participio. Se usa cuando importa la acción o no se sabe quién. Si se menciona, con by.', 'Coffee is grown here. It was built by them.'),
    t('Causativo: have / get something done', 'Alguien hace algo por ti: have o get + objeto + participio.', 'I had my hair cut.'),
  ], [
    ['Coffee ___ in Colombia.', 'is grown', ['grows it', 'is growing by'], 'Pasiva presente: is + participio.'],
    ['The bridge ___ in 1990.', 'was built', ['is built', 'built'], 'Pasado: was + participio.'],
    ['These cars ___ in Japan.', 'are made', ['is made', 'are make'], 'Plural: are + participio.'],
    ['The window was broken ___ a ball.', 'by', ['for', 'from'], 'El que hace la acción va con by.'],
    ['English ___ all over the world.', 'is spoken', ['is speaking', 'speaks'], 'Participio de speak: spoken.'],
    ['I ___ my phone stolen last week.', 'had', ['was', 'did'], 'had + objeto + participio: me lo robaron.'],
    ['We are going to have the house ___.', 'painted', ['paint', 'painting'], 'Causativo: objeto + participio.'],
    ['When ___ the letters sent?', 'were', ['did', 'have'], 'Pregunta en pasiva: were + sujeto + participio.'],
  ], ['Describe cómo se prepara un plato de tu región usando la pasiva.', 'Di dos cosas que mandas a hacer: I have … cut, repaired o cleaned.']),

  week(9, 'Imaginar', 'Hablar de situaciones irreales o poco probables.', [
    t('Segundo condicional', 'if + pasado, would + verbo base. El pasado aquí no habla del pasado sino de algo imaginado.', 'If I had money, I would travel.'),
    t('If I were you', 'Para aconsejar; were sirve para todas las personas.', 'If I were you, I would call.'),
    t('Primero o segundo', 'Primero: puede pasar. Segundo: es imaginario o muy improbable.'),
  ], [
    ['If I ___ rich, I would buy an island.', 'were', ['am', 'would be'], 'Situación imaginaria: pasado después de if.'],
    ['What ___ you do if you saw a ghost?', 'would', ['will', 'did'], 'La consecuencia imaginada lleva would.'],
    ['If I were you, I ___ take the job.', 'would', ['will', 'am'], 'Consejo: If I were you, I would…'],
    ['If she ___ near, she would visit us.', 'lived', ['lives', 'would live'], 'Pasado después de if, no would.'],
    ['I would help you if I ___ .', 'could', ['can', 'will'], 'could es el pasado de can.'],
    ['If it rains tomorrow, we ___ the bus.', 'will take', ['would take', 'took'], 'Es posible de verdad: primer condicional.'],
    ['If I had wings, I ___ to work.', 'would fly', ['will fly', 'flew'], 'Imposible: would.'],
    ['He would sleep more if he ___ so much.', 'didn’t work', ['doesn’t work', 'wouldn’t work'], 'Negación en pasado después de if.'],
  ], ['Di qué harías si pudieras vivir en otro país un año.', 'Aconseja a un amigo con If I were you en tres situaciones.']),

  week(10, 'Opinar y debatir', 'Dar tu opinión, estar de acuerdo o no, y dar detalles.', [
    t('Opinar', 'I think, In my opinion, It seems to me. Para coincidir: I agree (no: I am agree). Para discrepar con suavidad: I see your point, but…'),
    t('Relativas', 'who para personas, which para cosas, that para ambos, where para lugares, whose para posesión.', 'The man who called; the city where I live.'),
    t('Interrumpir y aclarar', 'Sorry to interrupt, Could you say that again?, What do you mean?, Anyway…'),
  ], [
    ['I ___ with you.', 'agree', ['am agree', 'am agreeing of'], 'agree es verbo, no lleva am.'],
    ['___ my opinion, cities need more parks.', 'In', ['On', 'At'], 'La expresión es In my opinion.'],
    ['The woman ___ lives next door is a nurse.', 'who', ['which', 'where'], 'Persona: who.'],
    ['This is the café ___ we met.', 'where', ['which', 'who'], 'Lugar: where.'],
    ['I have a friend ___ brother is a chef.', 'whose', ['who', 'that'], 'Posesión: whose.'],
    ['The film ___ we saw was long.', 'that', ['who', 'where'], 'Cosa: that o which.'],
    ['Sorry, could you say that ___?', 'again', ['another', 'other'], 'say that again = repetirlo.'],
    ['It depends ___ the price.', 'on', ['of', 'from'], 'La expresión es depend on.'],
  ], ['Da tu opinión sobre estudiar en línea, con una razón y un ejemplo.', 'Responde a alguien que opina lo contrario: reconoce su punto y da el tuyo.']),
]

/** Semanas 11 y 12: proyecto y evaluación, con las cuatro partes del oral de Cambridge B1. Las consignas son propias. */
export const B1_PROJECT = [
  { title: 'Entrevista', prompt: 'Preséntate: dónde vives, qué estudias o en qué trabajas y qué haces en tu tiempo libre (2 minutos).' },
  { title: 'Turno largo', prompt: 'Elige una foto de tu celular y descríbela durante un minuto: quiénes están, qué hacen, dónde es y qué pudo pasar antes.' },
  { title: 'Tarea en pareja', prompt: 'Un amigo cumple años. Compara en voz alta cinco regalos posibles y decide cuál es el mejor y por qué.' },
  { title: 'Discusión', prompt: '¿Prefieres celebrar en casa o salir? Opina, pregunta la opinión del otro y responde.' },
]
