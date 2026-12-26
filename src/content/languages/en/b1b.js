// Temas 12 a 17. Elaboración propia.
import { piece, topicActivities } from './build.js'

export const PHRASALS = topicActivities(12, {
  card: { title: 'Phrasal verbs', blocks: [
    { title: 'Verbo más partícula', body: 'La partícula cambia el sentido: look es mirar y look for es buscar.', table: [['Phrasal', 'Significa', 'Ejemplo'], ['get up', 'levantarse', 'I get up at six.'], ['turn off', 'apagar', 'Turn off the light.'], ['look for', 'buscar', 'I’m looking for my keys.'], ['give up', 'rendirse, dejar', 'I gave up soda.'], ['find out', 'enterarse', 'I found out yesterday.']] },
    { title: 'Separables', body: 'Con un pronombre, va en medio.', examples: ['Turn it off.', 'Pick me up.'] },
    { title: 'Inseparables', body: 'look for y look after no se separan.', examples: ['I’m looking for it.'] },
  ] },
  listen: { title: '¿Qué phrasal oíste?', pairs: [
    ['Turn it on.', 'Turn it off.', 'on: encender. off: apagar.'], ['I’m looking for it.', 'I’m looking after it.', 'look for: buscar. look after: cuidar.'], ['Put it on.', 'Put it down.', 'on: ponérselo. down: dejarlo.'],
    ['He gave up.', 'He got up.', 'gave up: se rindió. got up: se levantó.'], ['Take it off.', 'Take it out.', 'off: quitar. out: sacar.'], ['Fill it in.', 'Fill it up.', 'in: llenar un formulario. up: llenar un recipiente.'],
  ] },
  first: { title: 'La cafetería de la mañana', titulo: 'Counter: Roommate mornings', mecanica: 'mostrador', mision: ['Your roommate talks. Answer with the right phrasal.', 'Tu compañero de casa habla. Responde con el phrasal correcto.'], rows: [
    ['reconocer', 'It’s seven o’clock!', '¡Son las siete!', 'OK, I’m getting up.', ['OK, I’m getting on.'], 'get up: leave the bed.', 'get up: levantarse.', 'get-up'],
    ['reconocer', 'The light is still on.', 'La luz sigue prendida.', 'I’ll turn it off.', ['I’ll turn off it.'], 'Pronoun goes in the middle.', 'El pronombre va en medio.', 'separable'],
    ['reconocer', 'What’s the matter?', '¿Qué pasa?', 'I’m looking for my keys.', ['I’m looking my keys for.'], 'look for stays together.', 'look for no se separa.', 'inseparable'],
    ['construir', 'You don’t drink coffee now?', '¿Ya no tomas café?', 'No, I gave it up.', ['No, I gave up it.'], 'gave it up.', 'gave it up.', 'separable'],
    ['construir', 'Is the meeting today?', '¿La reunión es hoy?', 'I don’t know. I’ll find out.', ['I don’t know. I’ll find up.'], 'find out: discover.', 'find out: averiguar.', 'find-out'],
    ['producir', 'What time do you wake up?', '¿A qué hora te despiertas?', 'I wake up at six and get up at half past.', null, 'wake up, then get up.', 'wake up y luego get up.', 'get-up', ['Answer about you.', 'Responde sobre ti.']],
    ['producir', 'It’s cold outside.', 'Hace frío afuera.', 'I’ll put my jacket on.', null, 'put … on.', 'put … on.', 'separable', ['Say what you will do.', 'Di qué harás.']],
  ] },
  practice: { title: 'Elige la partícula', rows: [
    ['Please turn ___ your phone in class.', 'off', ['out', 'away'], 'Apagar: turn off.'], ['I have to look ___ my little brother.', 'after', ['for', 'at'], 'Cuidar: look after.'], ['Don’t give ___ now!', 'up', ['out', 'off'], 'No te rindas.'], ['Can you pick me ___ at five?', 'up', ['on', 'out'], 'Recoger: pick up.'],
    ['We ran ___ of coffee.', 'out', ['off', 'away'], 'run out of: quedarse sin.'], ['Fill ___ this form, please.', 'in', ['on', 'at'], 'Diligenciar: fill in.'], ['I get ___ well with my boss.', 'on', ['in', 'up'], 'get on with: llevarse bien.'], ['The plane takes ___ at nine.', 'off', ['up', 'out'], 'Despegar: take off.'],
  ] },
  second: { title: 'Arma tu rutina', titulo: 'Build: My morning', mecanica: 'ordena', mision: ['Put your morning in order.', 'Ordena tu mañana.'], rows: [
    piece('reconocer', 'Me levanto temprano.', 'I get up early', ['I', 'get up', 'early'], 'get up.', 'get up.', 'get-up'),
    piece('reconocer', 'Apaga la luz.', 'Turn off the light', ['Turn off', 'the', 'light'], 'turn off.', 'turn off.', 'separable'),
    piece('reconocer', 'Estoy buscando mis llaves.', 'I am looking for my keys', ['I am', 'looking for', 'my keys'], 'look for.', 'look for.', 'inseparable'),
    piece('construir', 'Póntelo.', 'Put it on', ['Put', 'it', 'on'], 'Pronoun in the middle.', 'El pronombre va en medio.', 'separable'),
    piece('construir', 'Nos quedamos sin leche.', 'We have run out of milk', ['We have', 'run out', 'of milk', 'off milk'], 'run out of.', 'run out of.', 'run-out', 'off milk'),
    piece('producir', 'Nunca me rindo.', 'I never give up.', null, 'give up.', 'give up.', 'give-up'),
    piece('producir', 'Me enteré ayer.', 'I found out yesterday.', null, 'find out, past: found out.', 'find out en pasado: found out.', 'find-out'),
  ] },
  lines: [['I get up at a quarter to six.', 'Me levanto a las seis menos cuarto.', '«get up» se une: «guetáp», acento en up.'], ['Could you turn it off?', '¿Puedes apagarlo?', 'Acento en «off».'], ['I’m looking for my glasses.', 'Busco mis gafas.', 'Con look for el acento va en «look».'], ['Don’t give up on it.', 'No lo dejes.', '«give up on» se dice de corrido.'], ['We’ve run out of time.', 'Se nos acabó el tiempo.', '«out of» suena «áu-dov».']],
  talk: 'Cuéntale tu mañana a tu compañero de casa',
  mission: { title: 'Narra tu mañana', intro: 'Un minuto contando tu mañana con al menos cinco phrasal verbs. Grábate.', steps: ['I wake up…', 'I turn off…', 'I put on…', 'I look for…', 'I never give up…'], checks: ['Usé cinco phrasal verbs', 'Puse el pronombre en medio', 'Acentué la partícula', 'No dudé entre look for y look after'] },
})

export const GERUND = topicActivities(13, {
  card: { title: '-ing o to', blocks: [
    { title: 'Depende del primer verbo', table: [['Con -ing', 'Con to + verbo'], ['enjoy, avoid, finish', 'want, hope, decide'], ['mind, suggest, practise', 'need, plan, learn'], ['keep, give up', 'would like, promise']] },
    { title: 'Después de preposición', body: 'Siempre -ing.', examples: ['I’m good at cooking.', 'I’m interested in learning.'] },
    { title: 'Gustos', body: 'like, love y hate aceptan las dos formas. would like pide to.', examples: ['I like reading.', 'I’d like to read it.'] },
  ] },
  listen: { title: '¿Cuál oíste?', pairs: [
    ['I like to cook.', 'I’d like to cook.', 'I’d like: quisiera.'], ['I stopped smoking.', 'I stopped to smoke.', '-ing: dejé de fumar. to: paré para fumar.'], ['I enjoy singing.', 'I enjoy sinking.', 'singing /ŋ/; sinking /ŋk/.'],
    ['We want to go.', 'We went to go.', 'want: queremos. went: fuimos.'], ['She’s good at drawing.', 'She’s good at driving.', 'dibujar o conducir.'], ['I need two books.', 'I need to book.', 'two books: dos libros. to book: reservar.'],
  ] },
  first: { title: 'Las cestas del hobby', titulo: 'Baskets: -ing or to', mecanica: 'clasifica', mision: ['Which form comes next: -ing or to?', '¿Qué va después: -ing o to?'], pregunta: ['-ing or to + verb?', '¿-ing o to + verbo?'], rows: [
    ['reconocer', 'I enjoy…', 'Disfruto…', '-ing', ['to + verb'], 'enjoy + -ing.', 'enjoy + -ing.', 'ing'], ['reconocer', 'I want…', 'Quiero…', 'to + verb', ['-ing'], 'want + to.', 'want + to.', 'to'],
    ['reconocer', 'I’m good at…', 'Soy bueno para…', '-ing', ['to + verb'], 'After a preposition: -ing.', 'Tras preposición: -ing.', 'preposition'], ['construir', 'I decided…', 'Decidí…', 'to + verb', ['-ing'], 'decide + to.', 'decide + to.', 'to'],
    ['construir', 'She avoids…', 'Ella evita…', '-ing', ['to + verb'], 'avoid + -ing.', 'avoid + -ing.', 'ing'], ['construir', 'We hope…', 'Esperamos…', 'to + verb', ['-ing'], 'hope + to.', 'hope + to.', 'to'],
    ['producir', 'something you enjoy', 'algo que disfrutas', 'I enjoy playing the guitar.', null, 'enjoy + -ing.', 'enjoy + -ing.', 'ing', ['Say it with "enjoy".', 'Dilo con «enjoy».']],
    ['producir', 'something you want to learn', 'algo que quieres aprender', 'I want to learn to swim.', null, 'want to.', 'want to.', 'to', ['Say it with "want".', 'Dilo con «want».']],
  ] },
  practice: { title: 'Elige la forma', rows: [
    ['I don’t mind ___ early.', 'getting up', ['to get up', 'get up'], 'mind + -ing.'], ['He promised ___ me.', 'to call', ['calling', 'call'], 'promise + to.'], ['Have you finished ___ the report?', 'writing', ['to write', 'write'], 'finish + -ing.'], ['We need ___ more.', 'to practise', ['practising', 'practise'], 'need + to.'],
    ['I’m interested in ___ abroad.', 'studying', ['study', 'to study'], 'Tras preposición: -ing.'], ['She suggested ___ a taxi.', 'taking', ['to take', 'take'], 'suggest + -ing.'], ['I’d like ___ a question.', 'to ask', ['asking', 'ask'], 'would like + to.'], ['Keep ___, you’re doing well.', 'trying', ['to try', 'try'], 'keep + -ing.'],
  ] },
  second: { title: 'Las puertas del nuevo hobby', titulo: 'Doors: A new hobby', mecanica: 'puertas', mision: ['Help your friend choose a hobby.', 'Ayuda a tu amigo a elegir un pasatiempo.'], rows: [
    ['reconocer', 'I’m bored on weekends. ___ is fun.', 'Me aburro los fines. Cocinar es divertido.', 'Cooking', ['Cook', 'To cooking'], 'As a subject: -ing.', 'Como sujeto: -ing.', 'ing'],
    ['reconocer', 'Do you fancy ___ tennis?', '¿Te provoca jugar tenis?', 'playing', ['to play', 'play'], 'fancy + -ing.', 'fancy + -ing.', 'ing'],
    ['construir', 'I can’t afford ___ a camera.', 'No me alcanza para una cámara.', 'to buy', ['buying', 'buy'], 'afford + to.', 'afford + to.', 'to'],
    ['construir', 'You should try ___ to music.', 'Deberías probar escuchando música.', 'listening', ['listen', 'listens'], 'try + -ing: experiment.', 'try + -ing: probar.', 'ing'],
    ['producir', 'I look forward to hear from you.', 'Quedo atento a tu respuesta.', 'I look forward to hearing from you.', null, 'Here "to" is a preposition.', 'Aquí to es preposición.', 'preposition', ['Fix it and say it.', 'Corrígela y dila.']],
    ['producir', 'I want that you come.', 'Quiero que vengas.', 'I want you to come.', null, 'want + person + to.', 'want + persona + to.', 'to', ['Fix it and say it.', 'Corrígela y dila.']],
  ] },
  lines: [['I enjoy reading at night.', 'Disfruto leer de noche.', '-ing termina en /ŋ/, sin «g».'], ['I want to learn to cook.', 'Quiero aprender a cocinar.', '«want to» suena «wánna».'], ['She’s interested in singing.', 'Le interesa cantar.', 'interested: tres sílabas, «íntrestid».'], ['We decided to stay.', 'Decidimos quedarnos.', 'decided termina en /ɪd/.'], ['Would you like to try it?', '¿Quieres probarlo?', '«to» débil /tə/.']],
  talk: 'Ayuda a alguien a elegir un pasatiempo',
  mission: { title: 'Habla de tus gustos', intro: 'Un minuto: lo que disfrutas, evitas, quieres aprender y se te da bien. Grábate.', steps: ['I enjoy…', 'I avoid…', 'I want to…', 'I’m good at…', 'I’d like to…'], checks: ['-ing después de enjoy y avoid', 'to después de want', '-ing después de preposición', 'La -ing sonó sin «g»'] },
})

export const SECOND_CONDITIONAL = topicActivities(14, {
  card: { title: 'Si pudiera…', blocks: [
    { title: 'Imaginar', body: 'if + pasado, would + verbo. Habla de algo irreal o poco probable ahora.', examples: ['If I had money, I would travel.', 'If I were a principal, I’d change the schedule.'] },
    { title: 'Compara', table: [['Primero', 'Segundo'], ['If I have time, I’ll go.', 'If I had time, I’d go.'], ['puede pasar', 'es imaginado']] },
    { title: 'Consejos', body: 'Con I y he se prefiere were.', examples: ['If I were you, I’d talk to her.'] },
    { title: 'Sin would tras if', examples: ['If I knew, I’d tell you. (no «If I would know»)'] },
  ] },
  listen: { title: '¿Real o imaginado?', pairs: [
    ['If I have time, I’ll go.', 'If I had time, I’d go.', 'Lo primero puede pasar; lo segundo es imaginado.'], ['I’d travel.', 'I’ll travel.', '’d: viajaría. ’ll: viajaré.'], ['I’d help you.', 'I help you.', 'La «d» es un toque corto.'],
    ['If I were you…', 'If I was with you…', 'were you: yo en tu lugar.'], ['What would you do?', 'What did you do?', 'would: harías. did: hiciste.'], ['I wouldn’t stay.', 'I would stay.', 'wouldn’t tiene dos sílabas.'],
  ] },
  first: { title: 'El chat de los sueños', titulo: 'Chat: Imagine that', mecanica: 'chat', mision: ['Your friend imagines. Pick the good reply.', 'Tu amigo imagina. Elige la buena respuesta.'], rows: [
    ['reconocer', 'What if you had a year off?', '¿Y si tuvieras un año libre?', 'I’d travel around South America.', ['I’ll travelled around South America.'], 'would + verb.', 'would + verbo.', 'would'],
    ['reconocer', 'I hate my job!', '¡Odio mi trabajo!', 'If I were you, I’d look for another one.', ['If I were you, I’ll looked for another one.'], 'If I were you, I’d…', 'If I were you, I’d…', 'advice'],
    ['construir', 'Would you live abroad?', '¿Vivirías en otro país?', 'Yes, if I spoke better English.', ['Yes, if I would speak better English.'], 'Past after if.', 'Pasado tras if.', 'if-past'],
    ['construir', 'Imagine you are the principal.', 'Imagina que eres el rector.', 'If I were, I’d start classes later.', ['If I were, I start classes later.'], 'would in the result.', 'would en el resultado.', 'would'],
    ['construir', 'He never studies.', 'Él nunca estudia.', 'If he studied, he would pass.', ['If he would study, he passed.'], 'if + past, would.', 'if + pasado, would.', 'if-past'],
    ['producir', 'You find a million pesos.', 'Encuentras un millón.', 'If I found it, I would return it.', null, 'find, past: found.', 'find en pasado: found.', 'if-past', ['Say what you would do.', 'Di qué harías.']],
    ['producir', 'I’m so tired lately.', 'Últimamente estoy agotado.', 'If I were you, I’d sleep more.', null, 'Advice form.', 'Forma de consejo.', 'advice', ['Give advice.', 'Da un consejo.']],
  ] },
  practice: { title: 'Completa la hipótesis', rows: [
    ['If I ___ more time, I would read more.', 'had', ['have', 'would have'], 'Pasado tras if.'], ['I ___ buy a house if I were rich.', 'would', ['will', 'did'], 'would en el resultado.'], ['If she ___ here, she’d help us.', 'were', ['is', 'would be'], 'were para lo irreal.'], ['What would you ___ if you lost your job?', 'do', ['did', 'done'], 'would + verbo base.'],
    ['If we lived closer, we ___ walk.', 'could', ['can', 'will'], 'could: podríamos.'], ['I wouldn’t do that if I ___ you.', 'were', ['am', 'be'], 'If I were you.'], ['If he ___ English, he’d get that job.', 'spoke', ['speaks', 'would speak'], 'Pasado tras if.'], ['If it rains tomorrow, I ___ stay in.', '’ll', ['’d', 'had'], 'Posible: primer condicional.'],
  ] },
  second: { title: 'Otra educación', titulo: 'Signs: If schools were different', mecanica: 'cartel', mision: ['Read the idea. Then answer.', 'Lee la propuesta. Luego responde.'], carteles: [
    ['school', 'A different school', 'If I ran a school, classes would start at nine. Students would choose one project each term, and there would be no homework on Fridays.', 'Si yo dirigiera un colegio, las clases empezarían a las nueve. Cada estudiante elegiría un proyecto y no habría tareas los viernes.'],
    ['year', 'A year off', 'If I had a free year, I would spend six months volunteering. Then I would learn a new language and visit my relatives.', 'Si tuviera un año libre, haría seis meses de voluntariado. Luego aprendería otro idioma y visitaría a mi familia.'],
  ], rows: [
    ['reconocer', 'When would classes start?', '¿Cuándo empezarían las clases?', 'They would start at nine.', ['They will started at nine.'], 'would + base verb.', 'would + verbo base.', 'would', null, 'school'],
    ['reconocer', 'What would students choose?', '¿Qué elegirían?', 'They would choose a project.', ['They would chose a project.'], 'would choose.', 'would choose.', 'would', null, 'school'],
    ['construir', 'What would the writer do first?', '¿Qué haría primero?', 'The writer would volunteer.', ['The writer would volunteering.'], 'would + base verb.', 'would + verbo base.', 'would', null, 'year'],
    ['producir', 'Would you change anything in this school?', '¿Cambiarías algo?', 'If I could, I would add more speaking time.', null, 'If I could, I would…', 'If I could, I would…', 'if-past', ['Give your idea.', 'Da tu idea.'], 'school'],
    ['producir', 'What would you do with a free year?', '¿Qué harías con un año libre?', 'If I had a free year, I would travel.', null, 'had … would.', 'had … would.', 'if-past', ['Answer about you.', 'Responde sobre ti.'], 'year'],
    ['producir', 'And if you had no money?', '¿Y sin plata?', 'If I had no money, I would work online.', null, 'had … would.', 'had … would.', 'if-past', ['Answer out loud.', 'Responde en voz alta.'], 'year'],
  ] },
  lines: [['If I had a year off, I’d travel.', 'Si tuviera un año libre, viajaría.', '«I’d»: /aɪd/.'], ['If I were you, I’d say yes.', 'Yo en tu lugar diría que sí.', '«were you» se une.'], ['I wouldn’t change a thing.', 'No cambiaría nada.', '«wouldn’t a» se enlaza.'], ['What would you do?', '¿Qué harías?', '«would you» suena «wuyu».'], ['We could learn together.', 'Podríamos aprender juntos.', 'could: la «l» muda.']],
  talk: 'Imaginen vidas muy distintas',
  mission: { title: 'Imagina un año libre', intro: 'Un minuto: qué harías, qué cambiarías y un consejo. Grábate.', steps: ['If I had…', 'I would…', 'I wouldn’t…', 'If I were you…', 'I could…'], checks: ['No dije would después de if', 'Usé were en el consejo', 'Se oyó la ’d', 'Di razones'] },
})

export const RELATIVES = topicActivities(15, {
  card: { title: 'Who, which, that, where, whose', blocks: [
    { title: 'Cuál usar', table: [['', 'Para', 'Ejemplo'], ['who', 'personas', 'the man who helped me'], ['which', 'cosas', 'the app which I use'], ['that', 'personas o cosas', 'the book that I read'], ['where', 'lugares', 'the park where I run'], ['whose', 'posesión', 'the girl whose phone rang']] },
    { title: 'Se puede omitir', body: 'Cuando después viene otro sujeto.', examples: ['the book (that) I read'] },
    { title: 'Información extra', body: 'Entre comas no se usa that ni se omite.', examples: ['My mother, who is a nurse, works nights.'] },
  ] },
  listen: { title: '¿Qué oíste?', pairs: [
    ['the man who called', 'the man who’s called', 'who’s called: que se llama.'], ['the boy whose dog ran', 'the boy who’s running', 'whose: cuyo. who’s: quien está.'], ['the place where I work', 'the place I wear', 'where: donde. wear: me pongo.'],
    ['the car that I want', 'the cat that I want', 'car con «r» larga; cat corta.'], ['people who live here', 'people who leave here', 'live corta: viven. leave larga: se van.'], ['the one which I saw', 'the one with a saw', 'which y with suenan distinto al final.'],
  ] },
  first: { title: 'Arma la descripción', titulo: 'Build: Describe it', mecanica: 'ordena', mision: ['Build the description.', 'Arma la descripción.'], rows: [
    piece('reconocer', 'Es la persona que me ayudó.', 'She is the person who helped me', ['She is', 'the person', 'who', 'helped me'], 'who for people.', 'who para personas.', 'who'),
    piece('reconocer', 'Es el lugar donde descanso.', 'It is the place where I rest', ['It is', 'the place', 'where', 'I rest'], 'where for places.', 'where para lugares.', 'where'),
    piece('reconocer', 'Es algo que uso a diario.', 'It is something that I use daily', ['It is', 'something', 'that', 'I use daily'], 'that for things.', 'that para cosas.', 'that'),
    piece('construir', 'Tengo un amigo cuyo papá es piloto.', 'I have a friend whose dad is a pilot', ['I have a friend', 'whose', 'dad is', 'a pilot', 'who'], 'whose shows possession.', 'whose indica posesión.', 'whose', 'who'),
    piece('construir', 'La app que hice funciona.', 'The app that I made works', ['The app', 'that I made', 'works', 'it'], 'Do not repeat "it".', 'No se repite el sujeto.', 'that', 'it'),
    piece('producir', 'Es alguien que enseña.', 'It is someone who teaches.', null, 'who + verb with s.', 'who + verbo con s.', 'who'),
    piece('producir', 'Es una cosa que sirve para escribir.', 'It is a thing that you use to write.', null, 'that you use to…', 'that you use to…', 'that'),
  ] },
  practice: { title: 'Elige el relativo', rows: [
    ['The teacher ___ taught me was patient.', 'who', ['which', 'where'], 'Persona: who.'], ['This is the phone ___ I bought.', 'which', ['who', 'where'], 'Cosa: which.'], ['That’s the school ___ I studied.', 'where', ['which', 'who'], 'Lugar: where.'], ['I met a man ___ car was stolen.', 'whose', ['who', 'which'], 'Posesión: whose.'],
    ['My city, ___ is very green, is calm.', 'which', ['that', 'where'], 'Entre comas no va that.'], ['The friend ___ called me is from Pasto.', 'that', ['which', 'whose'], 'that sirve para personas.'], ['The reason ___ I study is travel.', 'why', ['which', 'where'], 'the reason why.'], ['She’s the one ___ helps everybody.', 'who', ['which', 'whose'], 'Persona: who.'],
  ] },
  second: { title: 'Las puertas de la adivinanza', titulo: 'Doors: Guess it', mecanica: 'puertas', mision: ['Listen to the clue. Open the right door.', 'Lee la pista. Abre la puerta correcta.'], rows: [
    ['reconocer', 'It’s a person who fixes teeth.', 'Persona que arregla dientes.', 'a dentist', ['a baker', 'a pilot'], 'who + verb.', 'who + verbo.', 'who'],
    ['reconocer', 'It’s a place where you borrow books.', 'Lugar donde prestan libros.', 'a library', ['a bakery', 'a bank'], 'where.', 'where.', 'where'],
    ['construir', 'It’s a thing that opens doors.', 'Cosa que abre puertas.', 'a key', ['a map', 'a pen'], 'that.', 'that.', 'that'],
    ['construir', 'It’s someone whose job is to fly planes.', 'Alguien cuyo trabajo es volar.', 'a pilot', ['a nurse', 'a chef'], 'whose.', 'whose.', 'whose'],
    ['producir', 'your phone (do not say its name)', 'tu celular, sin nombrarlo', 'It’s a thing that I use to call people.', null, 'a thing that…', 'a thing that…', 'that', ['Describe it.', 'Descríbelo.']],
    ['producir', 'a person who changed your life', 'alguien que te cambió', 'She is the person who taught me to read.', null, 'who + past.', 'who + pasado.', 'who', ['Describe the person.', 'Describe a esa persona.']],
  ] },
  lines: [['The man who lives next door is a chef.', 'El vecino de al lado es chef.', '«who» con /h/ suave.'], ['It’s the park where I go running.', 'Es el parque donde troto.', 'where: «wer».'], ['That’s the app that I use.', 'Esa es la app que uso.', 'El segundo «that» va débil /ðət/.'], ['I have a friend whose name is Sol.', 'Tengo una amiga que se llama Sol.', 'whose /huːz/.'], ['My city, which is small, is quiet.', 'Mi ciudad, que es pequeña, es tranquila.', 'Pausa en las dos comas.']],
  talk: 'Jueguen a adivinar sin decir el nombre',
  mission: { title: 'Describe sin nombrar', intro: 'Describe una persona, un lugar y un objeto sin decir qué son. Grábate.', steps: ['It’s a person who…', 'It’s a place where…', 'It’s a thing that…', 'It’s someone whose…'], checks: ['who para personas', 'where para lugares', 'No repetí el sujeto', '«that» sonó débil'] },
})

export const PASSIVE = topicActivities(16, {
  card: { title: 'La pasiva', blocks: [
    { title: 'Cuándo', body: 'Cuando importa lo que pasa y no quién lo hace.', examples: ['Coffee is grown in Huila.'] },
    { title: 'Forma: be + participio', table: [['Tiempo', 'Activa', 'Pasiva'], ['Presente', 'They grow coffee.', 'Coffee is grown.'], ['Pasado', 'They built it in 1900.', 'It was built in 1900.']] },
    { title: 'Quién lo hizo', body: 'Si importa, va con by.', examples: ['It was designed by a local architect.'] },
  ] },
  listen: { title: '¿Activa o pasiva?', pairs: [
    ['He called.', 'He was called.', 'was called: lo llamaron.'], ['They’re paid weekly.', 'They pay weekly.', 'paid: les pagan. pay: pagan.'], ['It is made here.', 'It was made here.', 'is: hoy. was: antes.'],
    ['It was built.', 'It was billed.', 'built /lt/; billed /ld/.'], ['The cake was eaten.', 'The cake was eating.', 'eaten: se lo comieron.'], ['They were invited.', 'They’re invited.', 'were: fueron. ’re: están.'],
  ] },
  first: { title: 'Las cestas de la voz', titulo: 'Baskets: Active or passive', mecanica: 'clasifica', mision: ['Who does the action? Active or passive?', '¿Activa o pasiva?'], pregunta: ['Active or passive?', '¿Activa o pasiva?'], rows: [
    ['reconocer', 'Farmers pick the coffee.', 'Los campesinos recogen el café.', 'active', ['passive'], 'The subject does it.', 'El sujeto lo hace.', 'active'], ['reconocer', 'The beans are dried in the sun.', 'Los granos se secan al sol.', 'passive', ['active'], 'are + participle.', 'are + participio.', 'present'],
    ['reconocer', 'The church was built in 1850.', 'La iglesia se construyó en 1850.', 'passive', ['active'], 'was + participle.', 'was + participio.', 'past'], ['construir', 'My aunt was cooking.', 'Mi tía estaba cocinando.', 'active', ['passive'], 'was + -ing is not passive.', 'was + -ing no es pasiva.', 'active'],
    ['construir', 'The tamales are wrapped in leaves.', 'Los tamales se envuelven en hojas.', 'passive', ['active'], 'are wrapped.', 'are wrapped.', 'present'], ['construir', 'Someone has a new idea.', 'Alguien tiene una idea nueva.', 'active', ['passive'], 'has is the main verb.', 'has es el verbo principal.', 'active'],
    ['producir', 'They speak Spanish here.', 'Aquí hablan español.', 'Spanish is spoken here.', null, 'speak, spoken.', 'speak, spoken.', 'present', ['Say it in the passive.', 'Dilo en pasiva.']], ['producir', 'Somebody took my bike.', 'Alguien se llevó mi bici.', 'My bike was taken.', null, 'was taken.', 'was taken.', 'past', ['Say it in the passive.', 'Dilo en pasiva.']],
  ] },
  practice: { title: 'Forma la pasiva', rows: [
    ['Coffee ___ in the mountains.', 'is grown', ['grows it', 'is grow'], 'is + participio.'], ['This house ___ by my grandfather.', 'was built', ['built', 'was build'], 'Pasado: was built.'], ['Many photos ___ here every day.', 'are taken', ['is taken', 'are took'], 'Plural: are.'], ['The letters ___ yesterday.', 'were sent', ['was sent', 'are send'], 'were + participio.'],
    ['The song was written ___ a local singer.', 'by', ['for', 'from'], 'El autor va con by.'], ['How ___ this dish made?', 'is', ['does', 'has'], 'How is it made?'], ['When ___ the bridge opened?', 'was', ['did', 'were'], 'Pregunta en pasiva pasada.'], ['The room hasn’t ___ cleaned.', 'been', ['being', 'be'], 'has been + participio.'],
  ] },
  second: { title: 'La guía turística', titulo: 'Signs: Tourist guide', mecanica: 'cartel', mision: ['You are the guide. Read and answer.', 'Eres el guía. Lee y responde.'], carteles: [
    ['coffee', 'From plant to cup', 'The coffee cherries are picked by hand. The beans are washed, dried and then roasted. Most of the coffee is sold to other countries.', 'Las cerezas se recogen a mano. Los granos se lavan, se secan y se tuestan. Casi todo se vende a otros países.'],
    ['house', 'The old station', 'This station was built in 1920. It was closed for many years. Today it is used as a museum and it is visited by students.', 'Esta estación se construyó en 1920. Estuvo cerrada muchos años. Hoy es un museo que visitan estudiantes.'],
  ], rows: [
    ['reconocer', 'How are the cherries picked?', '¿Cómo se recogen?', 'They are picked by hand.', ['They pick by hand them.'], 'are picked.', 'are picked.', 'present', null, 'coffee'],
    ['reconocer', 'What happens after washing?', '¿Qué pasa tras lavarlos?', 'The beans are dried.', ['The beans are drying them.'], 'are dried.', 'are dried.', 'present', null, 'coffee'],
    ['construir', 'When was the station built?', '¿Cuándo se construyó?', 'It was built in 1920.', ['It built in 1920.'], 'was built.', 'was built.', 'past', null, 'house'],
    ['construir', 'What is it used as today?', '¿Para qué se usa hoy?', 'It is used as a museum.', ['It is use as a museum.'], 'is used.', 'is used.', 'present', null, 'house'],
    ['producir', 'Who visits it?', '¿Quién la visita?', 'It is visited by students.', null, 'passive with by.', 'pasiva con by.', 'present', ['Answer in the passive.', 'Responde en pasiva.'], 'house'],
    ['producir', 'Name a typical dish. How is it made?', 'Di un plato típico.', 'Arepas are made with corn.', null, 'are made with.', 'are made with.', 'present', ['Say it in the passive.', 'Dilo en pasiva.'], 'coffee'],
  ] },
  lines: [['Coffee is grown in the mountains.', 'El café se cultiva en las montañas.', '«is grown» de corrido.'], ['This church was built long ago.', 'Esta iglesia se construyó hace mucho.', '«was» débil /wəz/.'], ['The beans are dried in the sun.', 'Los granos se secan al sol.', 'dried termina en /d/.'], ['It’s made by hand.', 'Está hecho a mano.', '«made by»: la «d» casi no explota.'], ['They were picked this morning.', 'Se recogieron esta mañana.', 'picked termina en /kt/.']],
  talk: 'Sé el guía de un turista en Colombia',
  mission: { title: 'Haz de guía', intro: 'Explica en un minuto cómo se hace un plato o el café, y habla de un edificio. Grábate.', steps: ['It is made…', 'First the… are…', 'Then it is…', 'It was built…', 'Today it is used…'], checks: ['Usé be + participio', 'No olvidé el verbo be', 'was y were sonaron débiles', 'Las -ed se oyeron bien'] },
})

export const REPORTED = topicActivities(17, {
  card: { title: 'Contar lo que otros dijeron', blocks: [
    { title: 'El tiempo retrocede', table: [['Dijo', 'Cuentas'], ['“I am busy.”', 'She said she was busy.'], ['“I will come.”', 'He said he would come.'], ['“I finished.”', 'He said he had finished.'], ['“I can help.”', 'She said she could help.']] },
    { title: 'say y tell', body: 'tell lleva persona; say no.', examples: ['He said that it was late.', 'He told me that it was late.'] },
    { title: 'Pedidos y preguntas', examples: ['She asked me to wait.', 'He asked where I lived.', 'They told us not to run.'] },
  ] },
  listen: { title: '¿Qué oíste?', pairs: [
    ['He said he is tired.', 'He said he was tired.', 'was: el tiempo retrocede.'], ['She told me.', 'She called me.', 'told: me dijo.'], ['He said he’d go.', 'He said he’ll go.', '’d: would. ’ll: will.'],
    ['They asked me to stay.', 'They asked me to say.', 'stay: quedarme. say: decir.'], ['I told her not to go.', 'I told her now to go.', 'not corta; now /aʊ/.'], ['We said yes.', 'We say yes.', 'said suena «sed».'],
  ] },
  first: { title: 'El grupo de la reunión', titulo: 'Chat: What did they say?', mecanica: 'chat', mision: ['A colleague missed the meeting. Tell them.', 'Un colega faltó. Cuéntale.'], rows: [
    ['reconocer', 'What did the boss say?', '¿Qué dijo el jefe?', 'He said the schedule was changing.', ['He told the schedule was changing.'], 'say has no person.', 'say no lleva persona.', 'say-tell'],
    ['reconocer', 'Did she say anything to you?', '¿Te dijo algo?', 'She told me to send the report.', ['She said me to send the report.'], 'tell + person.', 'tell + persona.', 'say-tell'],
    ['construir', 'What did Ana ask?', '¿Qué preguntó Ana?', 'She asked when we could start.', ['She asked when could we start.'], 'No question order.', 'Sin orden de pregunta.', 'questions'],
    ['construir', 'Is Luis coming?', '¿Viene Luis?', 'He said he would be late.', ['He said he will was late.'], 'will becomes would.', 'will pasa a would.', 'backshift'],
    ['construir', 'Any rules?', '¿Alguna regla?', 'They told us not to use phones.', ['They told us to not used phones.'], 'not to + verb.', 'not to + verbo.', 'commands'],
    ['producir', 'Boss: “I am very happy with the team.”', 'El jefe está contento.', 'He said he was very happy with the team.', null, 'am becomes was.', 'am pasa a was.', 'backshift', ['Report it.', 'Cuéntalo.']],
    ['producir', 'Ana: “Can you help me?”', 'Ana pidió ayuda.', 'Ana asked me to help her.', null, 'asked me to.', 'asked me to.', 'commands', ['Report it.', 'Cuéntalo.']],
  ] },
  practice: { title: 'Pasa a estilo indirecto', rows: [
    ['She ___ me that she was fine.', 'told', ['said', 'spoke'], 'Con persona: told.'], ['He ___ that the class was over.', 'said', ['told', 'asked'], 'Sin persona: said.'], ['“I will call.” He said he ___ call.', 'would', ['will', 'was'], 'will → would.'], ['“I’m working.” She said she ___ working.', 'was', ['is', 'has'], 'am → was.'],
    ['They asked me where ___.', 'I lived', ['did I live', 'do I live'], 'Orden de afirmación.'], ['He asked me ___ I liked it.', 'if', ['that', 'what'], 'Pregunta de sí o no: if.'], ['The teacher told us ___ quiet.', 'to be', ['be', 'being'], 'told + persona + to.'], ['“I can swim.” She said she ___ swim.', 'could', ['can', 'may'], 'can → could.'],
  ] },
  second: { title: 'El buzón de recados', titulo: 'Counter: Messages', mecanica: 'mostrador', mision: ['Someone asks for news. Report it.', 'Preguntan por noticias. Cuéntalas.'], rows: [
    ['reconocer', 'Did the client call?', '¿Llamó el cliente?', 'Yes, he said he was waiting.', ['Yes, he said me he was waiting.'], 'said without person.', 'said sin persona.', 'say-tell'],
    ['reconocer', 'What did your mum tell you?', '¿Qué te dijo tu mamá?', 'She told me to come early.', ['She told to me come early.'], 'told me to.', 'told me to.', 'commands'],
    ['construir', 'What did they ask?', '¿Qué preguntaron?', 'They asked if we were free.', ['They asked were we free.'], 'if + statement order.', 'if + orden normal.', 'questions'],
    ['construir', 'Why didn’t Juan come?', '¿Por qué no vino Juan?', 'He said he had a fever.', ['He said he has had a fever yesterday.'], 'had: backshift.', 'had: retrocede.', 'backshift'],
    ['producir', 'Teacher: “Don’t be late.”', 'El profesor pidió puntualidad.', 'The teacher told us not to be late.', null, 'told us not to.', 'told us not to.', 'commands', ['Report it.', 'Cuéntalo.']],
    ['producir', 'Friend: “I have finished.”', 'Tu amigo terminó.', 'My friend said he had finished.', null, 'have becomes had.', 'have pasa a had.', 'backshift', ['Report it.', 'Cuéntalo.']],
  ] },
  lines: [['He said he was too busy.', 'Dijo que estaba muy ocupado.', '«said» suena «sed».'], ['She told us to wait outside.', 'Nos dijo que esperáramos afuera.', '«told us»: se une la «d».'], ['They asked if I could come.', 'Preguntaron si podía ir.', '«asked if»: «ásktif».'], ['I told him not to worry.', 'Le dije que no se preocupara.', '«told him»: la «h» casi se pierde.'], ['She said she’d call back.', 'Dijo que volvería a llamar.', '«she’d»: toque de «d».']],
  talk: 'Cuéntale a alguien lo que se dijo en una reunión',
  mission: { title: 'Cuenta una reunión', intro: 'Un minuto contando qué dijo, preguntó y pidió cada persona. Grábate.', steps: ['The boss said…', 'She told me to…', 'He asked if…', 'We agreed to…'], checks: ['tell con persona y say sin ella', 'Moví el tiempo al pasado', 'Sin orden de pregunta', 'said sonó «sed»'] },
})
