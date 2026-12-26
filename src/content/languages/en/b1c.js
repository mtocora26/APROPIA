// Temas 18 a 23. Elaboración propia.
import { piece, topicActivities } from './build.js'

export const INDIRECT = topicActivities(18, {
  card: { title: 'Preguntar con cortesía', blocks: [
    { title: 'Empieza suave', body: 'Después va el orden de una afirmación, sin do, does ni did.', examples: ['Where is the gate?', 'Could you tell me where the gate is?'] },
    { title: 'Frases de entrada', table: [['Frase', 'Para'], ['Could you tell me…', 'pedir un dato'], ['Do you know…', 'saber si lo sabe'], ['I was wondering if…', 'muy formal']] },
    { title: 'Sí o no', body: 'Se usa if o whether.', examples: ['Do you know if the flight is late?'] },
  ] },
  listen: { title: '¿Directa o indirecta?', pairs: [
    ['Where is it?', 'Do you know where it is?', 'El verbo pasa al final.'], ['What time is it?', 'What time is it at?', 'La segunda pregunta por la hora de algo.'], ['Is it late?', 'Is it gate eight?', 'late /leɪt/; eight /eɪt/.'],
    ['Can you tell me?', 'Can you tell Amy?', 'me o el nombre Amy.'], ['Do you know if he’s here?', 'Do you know if he’ll hear?', 'here: aquí. hear: oír.'], ['I wonder why.', 'I want a pie.', 'wonder /ʌ/.'],
  ] },
  first: { title: 'Arma la pregunta cortés', titulo: 'Build: Polite questions', mecanica: 'ordena', mision: ['Ask politely. Put it in order.', 'Pregunta con cortesía.'], rows: [
    piece('reconocer', '¿Me puede decir dónde está la puerta?', 'Could you tell me where the gate is', ['Could you tell me', 'where', 'the gate', 'is'], 'Verb at the end.', 'El verbo va al final.', 'order'),
    piece('reconocer', '¿Sabe qué hora es?', 'Do you know what time it is', ['Do you know', 'what time', 'it', 'is'], 'it is, not is it.', 'it is, no is it.', 'order'),
    piece('reconocer', '¿Sabe si el vuelo está retrasado?', 'Do you know if the flight is late', ['Do you know', 'if', 'the flight', 'is late'], 'if for yes/no.', 'if para sí o no.', 'if'),
    piece('construir', '¿Puede decirme a qué hora sale?', 'Can you tell me when it leaves', ['Can you tell me', 'when', 'it', 'leaves', 'does'], 'No does.', 'Sin does.', 'no-do', 'does'),
    piece('construir', '¿Sabe dónde dejé mi maleta?', 'Do you know where I left my bag', ['Do you know', 'where', 'I left', 'my bag', 'did I leave'], 'Statement order.', 'Orden de afirmación.', 'no-do', 'did I leave'),
    piece('producir', '¿Me podría decir cuánto cuesta?', 'Could you tell me how much it costs?', null, 'how much it costs.', 'how much it costs.', 'order'),
    piece('producir', 'Quisiera saber si puedo cambiar el asiento.', 'I was wondering if I could change my seat.', null, 'I was wondering if…', 'I was wondering if…', 'if'),
  ] },
  practice: { title: 'Orden correcto', rows: [
    ['Do you know where ___?', 'the toilet is', ['is the toilet', 'does the toilet be'], 'Sujeto antes del verbo.'], ['Could you tell me what time ___?', 'boarding starts', ['does boarding start', 'starts boarding does'], 'Sin does.'], ['Can you tell me ___ this bus goes downtown?', 'if', ['that', 'do'], 'Sí o no: if.'], ['I wonder why ___ late.', 'it is', ['is it', 'does it'], 'it is.'],
    ['Do you know who ___ the desk?', 'works at', ['does work at', 'work does at'], 'who es el sujeto.'], ['Could you tell me how ___ there?', 'I can get', ['can I get', 'do I get'], 'I can get.'], ['Do you know when ___?', 'she arrived', ['did she arrive', 'did she arrived'], 'Sin did.'], ['___ you tell me the way, please?', 'Could', ['Are', 'Do'], 'Could you tell me…?'],
  ] },
  second: { title: 'La ruleta del aeropuerto', titulo: 'Wheel: At the airport', mecanica: 'ruleta', mision: ['Spin and ask politely.', 'Gira y pregunta con cortesía.'], rows: [
    ['reconocer', 'You need the gate number.', 'Necesitas la puerta.', 'Could you tell me where my gate is?', ['Could you tell me where is my gate?'], 'where my gate is.', 'where my gate is.', 'order'],
    ['reconocer', 'You want the boarding time.', 'Quieres la hora de abordar.', 'Do you know when boarding starts?', ['Do you know when does boarding start?'], 'No does.', 'Sin does.', 'no-do'],
    ['construir', 'Your bag is missing.', 'Falta tu maleta.', 'Can you tell me what I should do?', ['Can you tell me what should I do?'], 'what I should do.', 'what I should do.', 'order'],
    ['construir', 'You are not sure about the Wi-Fi.', '¿Hay wifi?', 'Do you know if there is Wi-Fi?', ['Do you know if is there Wi-Fi?'], 'if there is.', 'if there is.', 'if'],
    ['producir', 'the exchange office', 'la casa de cambio', 'Excuse me, could you tell me where the exchange office is?', null, 'Verb at the end.', 'Verbo al final.', 'order', ['Ask for it politely.', 'Pregunta con cortesía.']],
    ['producir', 'the price of the ticket', 'el precio', 'Do you know how much the ticket costs?', null, 'No does.', 'Sin does.', 'no-do', ['Ask politely.', 'Pregunta con cortesía.']],
  ] },
  lines: [['Could you tell me where gate five is?', '¿Me dice dónde está la puerta cinco?', '«Could you» suena «cúyu».'], ['Do you know what time it starts?', '¿Sabe a qué hora empieza?', 'La voz baja suave al final.'], ['Excuse me, is this the line?', 'Disculpe, ¿es esta la fila?', '«Excuse me» con subida cortés.'], ['I was wondering if you could help me.', 'Quisiera saber si puede ayudarme.', 'wondering /ʌ/.'], ['Would you mind saying that again?', '¿Le molestaría repetirlo?', '«Would you» suena «wúyu».']],
  talk: 'Estás perdido en un aeropuerto',
  mission: { title: 'Pregunta en el aeropuerto', intro: 'Haz cinco preguntas corteses distintas. Grábate y escucha el tono.', steps: ['Could you tell me…?', 'Do you know…?', 'I was wondering if…', 'Can you tell me…?'], checks: ['Sin do ni did dentro', 'Verbo al final', 'Usé if para sí o no', 'Sonó amable'] },
})

export const QUANTIFIERS = topicActivities(19, {
  card: { title: 'Cuánto', blocks: [
    { title: 'Contables e incontables', table: [['', 'Contables', 'Incontables'], ['muchos', 'many eggs', 'much rice'], ['unos pocos', 'a few eggs', 'a little rice'], ['muchos (ambos)', 'a lot of eggs', 'a lot of rice']] },
    { title: 'few y a few', body: 'a few es «algunos»; few es «casi ninguno».', examples: ['I have a few friends.', 'I have few friends.'] },
    { title: 'too y enough', body: 'too va antes del adjetivo. enough va después del adjetivo y antes del sustantivo.', examples: ['It’s too expensive.', 'It isn’t big enough.', 'We have enough chairs.'] },
  ] },
  listen: { title: '¿Qué cantidad oíste?', pairs: [
    ['a few eggs', 'few eggs', 'a few: algunos. few: casi ninguno.'], ['too much', 'too many', 'much: incontable. many: contable.'], ['It’s too cold.', 'It’s two coats.', 'too cold: demasiado frío.'],
    ['a little milk', 'a litre of milk', 'little: poco. litre: litro.'], ['fifteen people', 'fifty people', 'Acento: fifTEEN, FIFty.'], ['enough food', 'no food', 'enough: suficiente.'],
  ] },
  first: { title: 'La despensa', titulo: 'Baskets: Much or many', mecanica: 'clasifica', mision: ['Count it or not? Much or many?', '¿Se cuenta? ¿Much o many?'], pregunta: ['Much or many?', '¿Much o many?'], rows: [
    ['reconocer', 'potatoes', 'papas', 'many', ['much'], 'You can count them.', 'Se cuentan.', 'count'], ['reconocer', 'rice', 'arroz', 'much', ['many'], 'Uncountable.', 'Incontable.', 'uncount'],
    ['reconocer', 'chairs', 'sillas', 'many', ['much'], 'Countable.', 'Contable.', 'count'], ['construir', 'money', 'plata', 'much', ['many'], 'Uncountable.', 'Incontable.', 'uncount'],
    ['construir', 'people', 'gente', 'many', ['much'], 'people is plural.', 'people es plural.', 'count'], ['construir', 'bread', 'pan', 'much', ['many'], 'Uncountable.', 'Incontable.', 'uncount'],
    ['producir', 'what you need for dinner', 'qué necesitas', 'We need a few tomatoes and a little oil.', null, 'a few / a little.', 'a few / a little.', 'few-little', ['Use "a few" and "a little".', 'Usa «a few» y «a little».']],
    ['producir', 'something you have enough of', 'algo que te sobra', 'We have enough plates.', null, 'enough + noun.', 'enough + sustantivo.', 'enough', ['Use "enough".', 'Usa «enough».']],
  ] },
  practice: { title: 'Elige la cantidad', rows: [
    ['How ___ sugar do you want?', 'much', ['many', 'few'], 'Incontable.'], ['There are only a ___ chairs.', 'few', ['little', 'much'], 'Contable: a few.'], ['Add a ___ salt.', 'little', ['few', 'many'], 'Incontable: a little.'], ['This soup is ___ hot to eat.', 'too', ['enough', 'very much'], 'too + adjetivo.'],
    ['The table isn’t big ___.', 'enough', ['too', 'much'], 'enough va después.'], ['We don’t have ___ money.', 'enough', ['too', 'many'], 'enough + sustantivo.'], ['I have ___ free time, so I’m bored.', 'too much', ['too many', 'enough not'], 'time incontable.'], ['She has ___ friends; she feels alone.', 'few', ['a few', 'little'], 'few: casi ninguno.'],
  ] },
  second: { title: 'El mercado de la cena', titulo: 'Counter: Dinner for twenty', mecanica: 'mostrador', mision: ['Plan a cheap dinner.', 'Planea una cena económica.'], rows: [
    ['reconocer', 'How many people are coming?', '¿Cuántos vienen?', 'About twenty. That’s a lot!', ['About twenty. That’s much!'], 'a lot.', 'a lot.', 'a-lot'],
    ['reconocer', 'How much rice do we need?', '¿Cuánto arroz?', 'A lot, about two kilos.', ['Many, about two kilos.'], 'rice: a lot / much.', 'rice no lleva many.', 'uncount'],
    ['construir', 'Is chicken OK?', '¿Sirve pollo?', 'Yes, if it isn’t too expensive.', ['Yes, if it isn’t expensive too much.'], 'too + adjective.', 'too + adjetivo.', 'too'],
    ['construir', 'Do we have enough glasses?', '¿Hay vasos?', 'No, we only have a few.', ['No, we only have a little.'], 'glasses: a few.', 'glasses: a few.', 'few-little'],
    ['producir', 'The pot is small.', 'La olla es pequeña.', 'It isn’t big enough for twenty people.', null, 'adjective + enough.', 'adjetivo + enough.', 'enough', ['Use "enough".', 'Usa «enough».']],
    ['producir', 'Shrimp is the best option!', '¡Camarones!', 'No, shrimp is too expensive.', null, 'too.', 'too.', 'too', ['Disagree with "too".', 'Discrepa con «too».']],
  ] },
  lines: [['How much does it cost?', '¿Cuánto cuesta?', 'much: vocal corta /ʌ/.'], ['We need a lot of rice.', 'Necesitamos mucho arroz.', '«a lot of» suena «alótov».'], ['There are too many people.', 'Hay demasiada gente.', 'many suena «méni».'], ['It’s not big enough.', 'No es lo bastante grande.', '«big enough» se une.'], ['We have a few eggs and a little milk.', 'Tenemos unos huevos y algo de leche.', '«little»: la «tt» suave.']],
  talk: 'Planeen una cena para veinte con poca plata',
  mission: { title: 'Planea la cena', intro: 'Un minuto: qué hay, qué falta y qué es muy caro. Grábate.', steps: ['We need a lot of…', 'We have a few…', 'There is a little…', '…is too…', 'We don’t have enough…'], checks: ['much con incontables', 'a few con contables', 'enough en su sitio', 'No dije «too much» por «very»'] },
})

export const SO_SUCH = topicActivities(20, {
  card: { title: 'So y such', blocks: [
    { title: 'Cuál va', table: [['', 'Antes de', 'Ejemplo'], ['so', 'adjetivo o adverbio', 'so good'], ['such', 'sustantivo (con o sin adjetivo)', 'such a good film'], ['so much / so many', 'cantidad', 'so many people']] },
    { title: 'Con that', body: 'Muestra la consecuencia.', examples: ['It was so good that I saw it twice.', 'It was such a bad day that I left.'] },
    { title: 'El artículo', body: 'such a con singular contable; sin a con plural o incontable.', examples: ['such a nice song', 'such nice songs', 'such bad weather'] },
  ] },
  listen: { title: '¿So o such?', pairs: [
    ['It’s so nice.', 'It’s such ice.', 'so nice: tan agradable.'], ['It’s such a shame.', 'It’s such a game.', 'shame: pena. game: juego.'], ['so much fun', 'so much sun', 'fun con /f/; sun con /s/.'],
    ['It was so long.', 'It was so wrong.', 'long con /l/; wrong con /r/.'], ['such a hot day', 'such a hard day', 'hot corta; hard larga con «r».'], ['I liked it so much.', 'I like it so much.', 'La -ed suena /t/.'],
  ] },
  first: { title: 'Las puertas de la opinión', titulo: 'Doors: So or such', mecanica: 'puertas', mision: ['Open the right door: so or such?', '¿So o such?'], rows: [
    ['reconocer', 'The film was ___ boring.', 'La película fue muy aburrida.', 'so', ['such', 'such a'], 'so + adjective.', 'so + adjetivo.', 'so'], ['reconocer', 'It was ___ great concert.', 'Fue un gran concierto.', 'such a', ['so', 'such'], 'such a + noun.', 'such a + sustantivo.', 'such'],
    ['reconocer', 'They are ___ kind people.', 'Son gente tan amable.', 'such', ['so', 'such a'], 'Plural: no a.', 'Plural: sin a.', 'such'], ['construir', 'She sings ___ well!', '¡Canta tan bien!', 'so', ['such', 'such a'], 'so + adverb.', 'so + adverbio.', 'so'],
    ['construir', 'We had ___ terrible weather.', 'Tuvimos un clima terrible.', 'such', ['such a', 'so'], 'weather is uncountable.', 'weather es incontable.', 'such'], ['construir', 'There were ___ many people.', 'Había tanta gente.', 'so', ['such', 'such a'], 'so many.', 'so many.', 'so-many'],
    ['producir', 'It was so a good movie.', 'Fue una película muy buena.', 'It was such a good movie.', null, 'such a + noun.', 'such a + sustantivo.', 'such', ['Fix it and say it.', 'Corrígela y dila.']], ['producir', 'The song is beautiful. I cry.', 'La canción me hace llorar.', 'The song is so beautiful that I cry.', null, 'so … that.', 'so … that.', 'so-that', ['Join with "so … that".', 'Une con «so … that».']],
  ] },
  practice: { title: 'Completa', rows: [
    ['It’s ___ important song to me.', 'such an', ['so', 'such a'], 'important empieza con vocal.'], ['I was ___ tired that I fell asleep.', 'so', ['such', 'too'], 'so … that.'], ['We had ___ fun!', 'so much', ['such much', 'so many'], 'fun incontable.'], ['He tells ___ funny stories.', 'such', ['so', 'such a'], 'Plural.'],
    ['It was so expensive ___ we left.', 'that', ['than', 'what'], 'so … that.'], ['I’ve never seen ___ big crowd.', 'such a', ['so', 'such'], 'crowd contable.'], ['Why are you ___ quiet?', 'so', ['such', 'such a'], 'so + adjetivo.'], ['There’s ___ little time.', 'so', ['such', 'such a'], 'so little.'],
  ] },
  second: { title: 'El chat de las reseñas', titulo: 'Chat: Hot takes', mecanica: 'chat', mision: ['React with strong opinions.', 'Reacciona con entusiasmo.'], rows: [
    ['reconocer', 'I just watched the new film!', '¡Acabo de ver la película!', 'Me too! It’s so good!', ['Me too! It’s such good!'], 'so + adjective.', 'so + adjetivo.', 'so'],
    ['reconocer', 'We waited three hours in line.', 'Esperamos tres horas.', 'No way! That’s such a long time.', ['No way! That’s so a long time.'], 'such a + noun.', 'such a.', 'such'],
    ['construir', 'I cried at the end.', 'Lloré al final.', 'It was such a sad ending!', ['It was such sad ending!'], 'ending needs a.', 'ending lleva a.', 'such'],
    ['construir', 'The singer was amazing.', 'El cantante fue genial.', 'She has such a great voice!', ['She has so great voice!'], 'such a + noun.', 'such a.', 'such'],
    ['producir', 'Did you like the restaurant?', '¿Te gustó el sitio?', 'The food was so good that I went back.', null, 'so … that.', 'so … that.', 'so-that', ['Answer with "so … that".', 'Responde con «so … that».']],
    ['producir', 'How was your trip?', '¿Cómo te fue?', 'It was such a fantastic trip!', null, 'such a.', 'such a.', 'such', ['Answer with "such a".', 'Responde con «such a».']],
  ] },
  lines: [['That’s so cool!', '¡Qué bueno!', 'Alarga «so» para enfatizar.'], ['It was such a nice day.', 'Fue un día tan bonito.', '«such a» suena «sácha».'], ['I’m so happy for you.', 'Me alegro mucho por ti.', 'Sube en «so».'], ['I’ve never had such good coffee.', 'Nunca tomé un café tan bueno.', 'Acento en «such».'], ['It was so funny that I cried.', 'Fue tan gracioso que lloré.', 'cried termina en /d/.']],
  talk: 'Opinen con fuerza sobre cine y música',
  mission: { title: 'Recomienda con entusiasmo', intro: 'Un minuto sobre una película o canción, exagerando un poco. Grábate.', steps: ['It was so…', 'It has such a…', '…so much that…', 'I’ve never seen such…'], checks: ['so sin sustantivo', 'such a con singular', 'Usé that', 'Se oyó el énfasis'] },
})

export const ED_ING = topicActivities(21, {
  card: { title: '-ed o -ing', blocks: [
    { title: 'Quién siente y qué causa', table: [['-ed: cómo te sientes', '-ing: lo que lo causa'], ['I’m bored.', 'The class is boring.'], ['I’m interested.', 'The topic is interesting.'], ['I’m tired.', 'The trip was tiring.']] },
    { title: 'Cuidado', body: 'I’m boring significa «soy aburrido».', examples: ['I am bored. / I am boring.'] },
    { title: 'Orden de adjetivos', body: 'opinión, tamaño, edad, color, origen.', examples: ['a nice big old house', 'a beautiful red Colombian bag'] },
  ] },
  listen: { title: '¿-ed o -ing?', pairs: [
    ['I’m bored.', 'I’m boring.', 'bored: estoy aburrido. boring: soy aburrido.'], ['He’s tired.', 'He’s tiring.', 'tiring: cansa a otros.'], ['It’s amazed me.', 'It’s amazing.', 'La primera: me asombró.'],
    ['She’s interested.', 'She’s interesting.', 'Le interesa o es interesante.'], ['They’re surprised.', 'They’re surprises.', '/d/ frente a /ɪz/.'], ['It was excited talk.', 'It was exciting talk.', 'exciting: emocionante.'],
  ] },
  first: { title: 'La ruleta de las emociones', titulo: 'Wheel: Bored or boring', mecanica: 'ruleta', mision: ['Spin and choose -ed or -ing.', 'Gira y elige -ed o -ing.'], rows: [
    ['reconocer', 'The lesson was really ___.', 'La lección fue muy interesante.', 'interesting', ['interested'], 'It causes the feeling.', 'Causa la emoción.', 'ing'], ['reconocer', 'I was ___ in the meeting.', 'Estaba aburrido.', 'bored', ['boring'], 'How I felt.', 'Cómo me sentí.', 'ed'],
    ['reconocer', 'What a ___ day!', '¡Qué día tan cansón!', 'tiring', ['tired'], 'The day causes it.', 'El día cansa.', 'ing'], ['construir', 'She looked ___ at the news.', 'Se veía sorprendida.', 'surprised', ['surprising'], 'Her feeling.', 'Su emoción.', 'ed'],
    ['construir', 'My mistake was so ___.', 'Mi error dio mucha pena.', 'embarrassing', ['embarrassed'], 'The mistake causes it.', 'El error lo causa.', 'ing'], ['producir', 'how you feel before a test', 'antes de un examen', 'I feel worried before a test.', null, 'feelings take -ed.', 'sentimientos con -ed.', 'ed', ['Say how you feel.', 'Di cómo te sientes.']],
    ['producir', 'a class you liked', 'una clase que te gustó', 'It was a really motivating class.', null, 'the class causes it: -ing.', 'la clase lo causa: -ing.', 'ing', ['Describe it.', 'Descríbela.']],
  ] },
  practice: { title: 'Elige el adjetivo', rows: [
    ['Grammar can be ___.', 'confusing', ['confused', 'confuse'], 'Causa confusión.'], ['I’m ___ about the grammar.', 'confused', ['confusing', 'confuse'], 'Cómo me siento.'], ['The students were ___ to start.', 'excited', ['exciting', 'excite'], 'Su emoción.'], ['That was a ___ film.', 'frightening', ['frightened', 'fright'], 'La película asusta.'],
    ['Are you ___ in music?', 'interested', ['interesting', 'interest'], 'interested in.'], ['He has a ___ car.', 'small red', ['red small', 'red and smallest'], 'Tamaño antes que color.'], ['It’s a ___ bag.', 'lovely old', ['old lovely', 'oldly love'], 'Opinión antes que edad.'], ['Her news was ___.', 'shocking', ['shocked', 'shock'], 'La noticia impacta.'],
  ] },
  second: { title: 'Las notas de clase', titulo: 'Signs: Class feedback', mecanica: 'cartel', mision: ['Read the comments. Answer.', 'Lee los comentarios y responde.'], carteles: [
    ['good', 'Comment 1', 'The game was exciting and I never felt bored. The teacher is amazing, although the homework was a bit tiring.', 'El juego fue emocionante y nunca me aburrí. El profe es genial, aunque la tarea cansó un poco.'],
    ['bad', 'Comment 2', 'I was confused because the instructions were confusing. I felt embarrassed when I had to speak.', 'Me confundí porque las instrucciones eran confusas. Me dio pena tener que hablar.'],
  ], rows: [
    ['reconocer', 'How was the game?', '¿Cómo fue el juego?', 'It was exciting.', ['It was excited.'], '-ing for things.', '-ing para cosas.', 'ing', null, 'good'],
    ['reconocer', 'How did the second student feel?', '¿Cómo se sintió?', 'The student felt confused.', ['The student felt confusing.'], '-ed for feelings.', '-ed para emociones.', 'ed', null, 'bad'],
    ['construir', 'What was tiring?', '¿Qué cansó?', 'The homework was.', ['The student was tiring.'], 'The homework causes it.', 'La tarea cansa.', 'ing', null, 'good'],
    ['construir', 'Why was the student confused?', '¿Por qué?', 'The instructions were confusing.', ['The instructions were confused.'], '-ing for the cause.', '-ing para la causa.', 'ing', null, 'bad'],
    ['producir', 'What motivates your students?', '¿Qué los motiva?', 'They feel motivated when the class is interesting.', null, '-ed and -ing together.', '-ed y -ing juntas.', 'ed', ['Answer out loud.', 'Responde en voz alta.'], 'good'],
    ['producir', 'Were you ever embarrassed in class?', '¿Te dio pena alguna vez?', 'Yes, I was embarrassed when I forgot a word.', null, '-ed for you.', '-ed para ti.', 'ed', ['Tell it.', 'Cuéntalo.'], 'bad'],
  ] },
  lines: [['I was really bored.', 'Estaba muy aburrido.', 'bored: una sílaba, termina en /d/.'], ['It was so interesting.', 'Fue muy interesante.', 'interesting: «íntresting».'], ['I’m excited about it.', 'Me emociona.', 'excited termina en /ɪd/.'], ['That’s embarrassing.', 'Qué pena.', 'Acento en «bar».'], ['She was surprised and relaxed.', 'Estaba sorprendida y tranquila.', 'surprised /zd/; relaxed /kst/.']],
  talk: 'Hablen de clases como alumno y como profesor',
  mission: { title: 'Cuenta una clase', intro: 'Un minuto sobre una clase que te marcó y cómo te sentiste. Grábate.', steps: ['The class was…ing', 'I felt…ed', 'The most …ing moment…', 'My students feel…'], checks: ['-ed para sentir', '-ing para lo que causa', 'Pronuncié bien la -ed', 'No dije «I’m boring» sin querer'] },
})

export const OPINIONS = topicActivities(22, {
  card: { title: 'Opinar y discrepar', blocks: [
    { title: 'Dar tu opinión', examples: ['In my opinion, …', 'I think that …', 'As I see it, …'] },
    { title: 'Discrepar con cortesía', examples: ['I see your point, but…', 'I’m not sure about that.', 'I agree up to a point.'] },
    { title: 'Yo también y yo tampoco', table: [['Dicen', 'Respondes'], ['I like it.', 'So do I.'], ['I don’t like it.', 'Neither do I.'], ['I’m tired.', 'So am I.']] },
    { title: 'Ojo', body: 'Es «I agree», nunca «I am agree».' },
  ] },
  listen: { title: '¿De acuerdo o no?', pairs: [
    ['I agree.', 'I don’t agree.', 'don’t cambia todo.'], ['So do I.', 'So did I.', 'do: hoy. did: antes.'], ['Neither do I.', 'Neither can I.', 'El auxiliar copia al de la frase.'],
    ['You’re right.', 'You’re rude.', 'right: tienes razón. rude: grosero.'], ['I think so.', 'I sink so.', 'think con la lengua entre los dientes.'], ['I can’t agree more.', 'I can agree more.', 'can’t…more: totalmente de acuerdo.'],
  ] },
  first: { title: 'Arma tu postura', titulo: 'Build: Your position', mecanica: 'ordena', mision: ['Build the opinion.', 'Arma la opinión.'], rows: [
    piece('reconocer', 'En mi opinión, ayudan.', 'In my opinion they help', ['In my opinion', 'they', 'help'], 'In my opinion.', 'In my opinion.', 'opinion'),
    piece('reconocer', 'Estoy de acuerdo contigo.', 'I agree with you', ['I', 'agree', 'with you', 'am'], 'agree is a verb.', 'agree es verbo.', 'agree', 'am'),
    piece('reconocer', 'Entiendo tu punto, pero no.', 'I see your point but no', ['I see', 'your point', 'but', 'no'], 'I see your point.', 'I see your point.', 'disagree'),
    piece('construir', 'Yo tampoco.', 'Neither do I', ['Neither', 'do', 'I', 'So'], 'Negative: neither.', 'Negativa: neither.', 'neither', 'So'),
    piece('construir', 'No estoy tan seguro de eso.', 'I am not so sure about that', ['I am', 'not so sure', 'about that', 'of'], 'sure about.', 'sure about.', 'disagree', 'of'),
    piece('producir', 'Creo que las clases en línea ahorran tiempo.', 'I think that online classes save time.', null, 'I think that…', 'I think that…', 'opinion'),
    piece('producir', 'Depende del estudiante.', 'It depends on the student.', null, 'depend on.', 'depend on.', 'depend'),
  ] },
  practice: { title: 'Elige la expresión', rows: [
    ['“I love online classes.” “___.”', 'So do I', ['So am I', 'Neither do I'], 'love usa do.'], ['“I’m not convinced.” “___.”', 'Neither am I', ['So am I', 'Neither do I'], 'Negativa con be.'], ['I ___ with you.', 'agree', ['am agree', 'agreed am'], 'agree es verbo.'], ['___ my opinion, it works.', 'In', ['On', 'At'], 'In my opinion.'],
    ['It depends ___ the class.', 'on', ['of', 'from'], 'depend on.'], ['I see your ___, but I disagree.', 'point', ['reason you', 'side of'], 'I see your point.'], ['“I can’t focus.” “___.”', 'Neither can I', ['So can I', 'Neither do I'], 'can.'], ['That’s true, ___ it’s not the whole story.', 'but', ['because', 'so'], 'Contraste.'],
  ] },
  second: { title: 'El café del debate', titulo: 'Counter: Debate', mecanica: 'mostrador', mision: ['Someone disagrees. Answer politely.', 'Alguien opina distinto. Responde con cortesía.'], rows: [
    ['reconocer', 'Online classes are useless.', 'Las clases en línea no sirven.', 'I see your point, but I don’t agree.', ['You are wrong. Stop.'], 'Polite disagreement.', 'Discrepar con cortesía.', 'disagree'],
    ['reconocer', 'I hate waking up early.', 'Odio madrugar.', 'So do I!', ['So am I!'], 'hate uses do.', 'hate usa do.', 'so'],
    ['construir', 'I don’t like homework.', 'No me gustan las tareas.', 'Neither do I.', ['Neither I do.'], 'Neither + aux + I.', 'Neither + auxiliar + I.', 'neither'],
    ['construir', 'Phones should be banned.', 'Deberían prohibir celulares.', 'I agree up to a point.', ['I am agree up to a point.'], 'agree has no am.', 'agree sin am.', 'agree'],
    ['producir', 'Why do you think that?', '¿Por qué piensas eso?', 'I think so because students can review the class.', null, 'Reason with because.', 'Razón con because.', 'opinion', ['Give a reason.', 'Da una razón.']],
    ['producir', 'Can you give an example?', '¿Un ejemplo?', 'For example, they can watch the video again.', null, 'For example.', 'For example.', 'example', ['Start with "For example".', 'Empieza con «For example».']],
  ] },
  lines: [['I see your point, but…', 'Entiendo, pero…', 'Sube suave en «point».'], ['I’m not sure about that.', 'No estoy seguro.', 'sure: «shur».'], ['So do I.', 'Yo también.', 'Acento en «I».'], ['For example, my own class.', 'Por ejemplo, mi clase.', '«For example»: «ferigzámpol».'], ['I think it depends on the person.', 'Creo que depende.', 'think con /θ/.']],
  talk: 'Discutan sobre las clases en línea',
  mission: { title: 'Defiende tu opinión', intro: 'Un minuto: opinión, razón, ejemplo y respuesta a quien discrepa. Grábate.', steps: ['In my opinion…', 'because…', 'For example…', 'I see your point, but…'], checks: ['Di una razón y un ejemplo', 'Dije «I agree» sin am', 'Discrepé con cortesía', 'Se oyó la «th» de think'] },
})

export const CAUSATIVE = topicActivities(23, {
  card: { title: 'Mandar a hacer', blocks: [
    { title: 'have + cosa + participio', body: 'Otra persona lo hace por ti.', examples: ['I had my phone repaired.', 'She’s having her hair cut.'] },
    { title: 'Compara', table: [['Frase', 'Quién lo hace'], ['I cut my hair.', 'yo'], ['I had my hair cut.', 'otra persona']] },
    { title: 'get', body: 'get funciona igual y es más informal.', examples: ['I need to get the door fixed.'] },
  ] },
  listen: { title: '¿Quién lo hizo?', pairs: [
    ['I cut my hair.', 'I had my hair cut.', 'had … cut: otro me lo cortó.'], ['I’ve had it done.', 'I’ve done it.', 'had it done: lo mandé hacer.'], ['I got it fixed.', 'I got it mixed.', 'fixed /f/; mixed /m/.'],
    ['She had her car washed.', 'She had washed her car.', 'La posición cambia quién lava.'], ['Get it checked.', 'Get a cheque.', 'checked: revisado.'], ['We’re having it painted.', 'We’re having it printed.', 'pintado o impreso.'],
  ] },
  first: { title: 'Las puertas del arreglo', titulo: 'Doors: Fix my flat', mecanica: 'puertas', mision: ['Who does it? Open the right door.', '¿Quién lo hace? Abre la puerta.'], rows: [
    ['reconocer', 'I had my shoes ___.', 'Mandé arreglar mis zapatos.', 'repaired', ['repair', 'repairing'], 'had + thing + participle.', 'had + cosa + participio.', 'have-done'], ['reconocer', 'She’s ___ her hair cut.', 'Le están cortando el pelo.', 'having', ['have', 'had'], 'is having.', 'is having.', 'have-done'],
    ['reconocer', 'We need to get the pipe ___.', 'Hay que arreglar el tubo.', 'fixed', ['fix', 'to fix'], 'get + thing + participle.', 'get + cosa + participio.', 'get-done'], ['construir', 'I ___ my eyes tested yesterday.', 'Me revisaron la vista.', 'had', ['have', 'was'], 'Past: had.', 'Pasado: had.', 'have-done'],
    ['construir', 'They had their house ___.', 'Mandaron pintar la casa.', 'painted', ['paint', 'painting'], 'participle.', 'participio.', 'have-done'], ['producir', 'I repaired my phone at a shop. (someone did it)', 'Me arreglaron el celular.', 'I had my phone repaired at a shop.', null, 'had my phone repaired.', 'had my phone repaired.', 'have-done', ['Say someone did it for you.', 'Di que te lo hicieron.']],
    ['producir', 'something you prefer to do yourself', 'algo que haces tú', 'I prefer to cook my own food.', null, 'Active: you do it.', 'Activa: tú lo haces.', 'active', ['Say it.', 'Dilo.']],
  ] },
  practice: { title: 'Completa', rows: [
    ['I’m going to have my bike ___.', 'checked', ['check', 'checking'], 'participio.'], ['Where do you get your hair ___?', 'cut', ['cutted', 'to cut'], 'cut no cambia.'], ['We had a new lock ___.', 'put in', ['putting in', 'to put in'], 'participio.'], ['She ___ the photos printed last week.', 'had', ['has', 'was'], 'last week: had.'],
    ['I need to get my screen ___.', 'replaced', ['replace', 'replacing'], 'get + participio.'], ['___ you had the gas checked?', 'Have', ['Did', 'Are'], 'Have you had…?'], ['I don’t do it myself; I have it ___.', 'done', ['do', 'did'], 'have it done.'], ['He fixed it ___.', 'himself', ['hisself', 'by him'], 'Él mismo.'],
  ] },
  second: { title: 'El chat del apartamento', titulo: 'Chat: New flat problems', mecanica: 'chat', mision: ['Things are broken. Reply to your landlord.', 'Todo está dañado. Responde al arrendador.'], rows: [
    ['reconocer', 'Is the shower working?', '¿Funciona la ducha?', 'No, I need to have it repaired.', ['No, I need to have repair it.'], 'have it repaired.', 'have it repaired.', 'have-done'],
    ['reconocer', 'What about the door?', '¿Y la puerta?', 'I got it fixed yesterday.', ['I got fixed it yesterday.'], 'thing before participle.', 'La cosa antes del participio.', 'get-done'],
    ['construir', 'Did you paint the walls?', '¿Pintaste?', 'No, I had them painted.', ['No, I had painted them by a man.'], 'had them painted.', 'had them painted.', 'have-done'],
    ['construir', 'The windows are dirty.', 'Las ventanas están sucias.', 'I’ll have them cleaned on Monday.', ['I’ll have them clean on Monday.'], 'participle: cleaned.', 'participio: cleaned.', 'have-done'],
    ['producir', 'The internet is not installed.', 'No hay internet.', 'I’m having it installed tomorrow.', null, 'having it installed.', 'having it installed.', 'have-done', ['Say when.', 'Di cuándo.']],
    ['producir', 'Anything else?', '¿Algo más?', 'I need to get the light changed.', null, 'get … changed.', 'get … changed.', 'get-done', ['Ask for one repair.', 'Pide un arreglo.']],
  ] },
  lines: [['I had my phone repaired.', 'Me arreglaron el celular.', 'repaired termina en /d/.'], ['I need to get it fixed.', 'Necesito mandarlo arreglar.', '«get it» suena «gue-dit».'], ['We’re having the flat painted.', 'Nos están pintando el apartamento.', '«having the» se une.'], ['Where did you have it done?', '¿Dónde te lo hicieron?', '«have it done» en un solo grupo.'], ['I’ll have it checked soon.', 'Pronto lo mando revisar.', 'checked /kt/.']],
  talk: 'Te acabas de mudar y nada funciona',
  mission: { title: 'Reporta los daños', intro: 'Un minuto: qué hay que arreglar, qué mandaste hacer y qué haces tú. Grábate.', steps: ['I need to have…', 'I had… done', 'I’m getting…', 'I’ll do… myself'], checks: ['La cosa va antes del participio', 'Usé participio', 'Distinguí lo que hice yo', '«have it done» sonó junto'] },
})
