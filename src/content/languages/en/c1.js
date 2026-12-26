// Temas 31 a 37 (C1). Elaboración propia.
import { piece, topicActivities } from './build.js'

export const MIXED = topicActivities(31, {
  card: { title: 'Condicionales mixtos', blocks: [
    { title: 'Cruzan dos tiempos', table: [['Condición', 'Resultado', 'Ejemplo'], ['pasado', 'hoy', 'If I had studied, I would be a doctor now.'], ['siempre', 'pasado', 'If I were braver, I would have spoken.']] },
    { title: 'Cómo decidir', body: 'Pregunta cuándo ocurre cada parte: had + participio para antes, pasado simple para lo que es así hoy.' },
  ] },
  listen: { title: '¿Entonces o ahora?', pairs: [
    ['I’d be there now.', 'I’d have been there.', 'be: ahora. have been: antes.'], ['If I were shy…', 'If I’d been shy…', 'were: carácter. had been: un momento.'], ['I wouldn’t know.', 'I wouldn’t have known.', 'hoy o entonces.'],
    ['If he’d left…', 'If he left…', '’d left: hubiera salido.'], ['She’d speak it.', 'She’d spoken it.', 'speak: hablaría. spoken: había hablado.'], ['We’d be friends.', 'We’d been friends.', 'be: seríamos. been: habíamos sido.'],
  ] },
  first: { title: 'Las cestas del tiempo mixto', titulo: 'Baskets: Which time', mecanica: 'clasifica', mision: ['Is the result now or then?', '¿El resultado es hoy o antes?'], pregunta: ['Result now or then?', '¿Resultado hoy o entonces?'], rows: [
    ['reconocer', 'If I had slept, I wouldn’t be tired.', 'Si hubiera dormido, no estaría cansado.', 'result now', ['result then'], 'would be: now.', 'would be: hoy.', 'now'], ['reconocer', 'If I were organised, I wouldn’t have lost it.', 'Si fuera ordenado, no lo habría perdido.', 'result then', ['result now'], 'would have: then.', 'would have: entonces.', 'then'],
    ['construir', 'If she hadn’t moved, she’d work with us.', 'Si no se hubiera mudado, trabajaría aquí.', 'result now', ['result then'], '’d work: now.', '’d work: hoy.', 'now'], ['construir', 'If he spoke English, he’d have got the job.', 'Si hablara inglés, le habrían dado el puesto.', 'result then', ['result now'], 'have got: then.', 'have got: entonces.', 'then'],
    ['producir', 'I didn’t learn as a child. I’m not fluent.', 'No aprendí de niño.', 'If I had learnt as a child, I would be fluent now.', null, 'had + pp, would be.', 'had + pp, would be.', 'now', ['Join them.', 'Únelas.']], ['producir', 'I’m shy. I didn’t ask.', 'Soy tímido y no pregunté.', 'If I weren’t shy, I would have asked.', null, 'past, would have.', 'pasado, would have.', 'then', ['Join them.', 'Únelas.']],
  ] },
  practice: { title: 'Completa', rows: [
    ['If I had saved, I ___ rich now.', 'would be', ['would have been', 'will be'], 'now: would be.'], ['If I were taller, I ___ basketball at school.', 'would have played', ['would play had', 'played'], 'Entonces.'], ['If she ___ the bus, she’d be here.', 'had caught', ['catches', 'would catch'], 'Antes.'], ['If we ___ so busy, we’d have visited.', 'weren’t', ['aren’t', 'wouldn’t be'], 'Situación de siempre.'],
    ['I wouldn’t be a teacher if I ___ that course.', 'hadn’t taken', ['don’t take', 'wouldn’t take'], 'Antes.'], ['If he liked animals, he ___ the dog.', 'would have kept', ['will keep', 'kept had'], 'Entonces.'], ['Where ___ you be now if you had left?', 'would', ['will', 'did'], 'would.'], ['If I had listened, I ___ this problem.', 'wouldn’t have', ['didn’t have had', 'won’t have'], 'Problema hoy.'],
  ] },
  second: { title: 'La ruleta de las vidas', titulo: 'Wheel: Parallel lives', mecanica: 'ruleta', mision: ['Spin and imagine.', 'Gira e imagina.'], rows: [
    ['reconocer', 'If I hadn’t learnt English, I ___ this now.', 'Sin inglés no leería esto.', 'wouldn’t be reading', ['didn’t read', 'won’t have read'], 'Result now.', 'Resultado hoy.', 'now'],
    ['reconocer', 'If I were more patient, I ___ yesterday.', 'No habría gritado ayer.', 'wouldn’t have shouted', ['don’t shout', 'wouldn’t shout had'], 'Result then.', 'Resultado entonces.', 'then'],
    ['construir', 'My country would be different if that ___ .', 'Si eso no hubiera pasado.', 'hadn’t happened', ['doesn’t happen', 'wouldn’t happen'], 'had + pp.', 'had + pp.', 'if-had'],
    ['producir', 'your life without this job', 'tu vida sin este trabajo', 'If I hadn’t become a teacher, I would be doing something else.', null, 'had + pp, would be -ing.', 'had + pp, would be -ing.', 'now', ['Imagine it.', 'Imagínalo.']],
    ['producir', 'a trait that changed one day', 'un rasgo que cambió un día', 'If I were less shy, I would have joined the choir.', null, 'were, would have.', 'were, would have.', 'then', ['Say it.', 'Dilo.']],
  ] },
  lines: [['I’d be somewhere else if I hadn’t come.', 'Estaría en otro lugar.', 'Dos ’d seguidas: claras y cortas.'], ['If I weren’t so busy, I’d have gone.', 'Si no estuviera tan ocupado, habría ido.', '«I’d have» «áidav».'], ['We’d be friends if we’d met.', 'Seríamos amigos si nos hubiéramos conocido.', '«we’d met»: toque suave.'], ['It’s what made me who I am.', 'Eso me hizo quien soy.', 'Acento en «am».'], ['Things wouldn’t be the same.', 'Nada sería igual.', '«wouldn’t be» sin explotar la «t».']],
  talk: 'Escribe un artículo sobre pasado y presente',
  mission: { title: 'Tu vida alterna', intro: 'Un minuto: cómo sería tu presente si algo hubiera sido distinto. Grábate.', steps: ['If I had…, I would be…', 'If I were…, I would have…', 'That’s why…'], checks: ['Crucé los dos tiempos', 'Sin would tras if', 'Reduje las formas', 'Di una conclusión'] },
})

export const PARTICIPLES = topicActivities(32, {
  card: { title: 'Frases con participio', blocks: [
    { title: 'Acortar', table: [['Larga', 'Corta'], ['the people who work here', 'the people working here'], ['the app that was made in 2020', 'the app made in 2020'], ['Because I knew it, I…', 'Knowing it, I…']] },
    { title: 'Antes de otra acción', examples: ['Having finished the tests, we released it.'] },
    { title: 'Cuidado', body: 'El sujeto de las dos partes debe ser el mismo.' },
  ] },
  listen: { title: '¿-ing o participio?', pairs: [
    ['the man driving', 'the man driven', 'driving: que conduce. driven: llevado.'], ['Having seen it…', 'Heaven seen it…', 'having /æ/.'], ['the data sent', 'the data center', 'sent y center.'],
    ['people living there', 'people leaving there', 'living corta; leaving larga.'], ['built in May', 'build in May', 'built termina en /lt/.'], ['the team involved', 'the team evolved', 'involved: implicado.'],
  ] },
  first: { title: 'Arma la presentación', titulo: 'Build: Project talk', mecanica: 'ordena', mision: ['Present the project concisely.', 'Presenta el proyecto en corto.'], rows: [
    piece('reconocer', 'Los usuarios que viven lejos.', 'the users living far away', ['the users', 'living', 'far away', 'who living'], 'No "who" with -ing.', 'Sin who con -ing.', 'ing', 'who living'),
    piece('reconocer', 'El sistema usado por los profesores.', 'the system used by teachers', ['the system', 'used', 'by teachers', 'using'], 'used = that is used.', 'used = que es usado.', 'participle', 'using'),
    piece('construir', 'Terminadas las pruebas, lo lanzamos.', 'Having finished the tests we released it', ['Having', 'finished', 'the tests', 'we released it'], 'Having + participle.', 'Having + participio.', 'having'),
    piece('construir', 'Sabiendo el riesgo, hicimos copia.', 'Knowing the risk we made a copy', ['Knowing', 'the risk', 'we made', 'a copy', 'Known'], 'Knowing = because we knew.', 'Knowing = como sabíamos.', 'ing', 'Known'),
    piece('producir', 'Los problemas encontrados eran pequeños.', 'The problems found were small.', null, 'found = that were found.', 'found = que se hallaron.', 'participle'),
    piece('producir', 'La gente que trabaja aquí está contenta.', 'The people working here are happy.', null, 'working = who work.', 'working = que trabajan.', 'ing'),
  ] },
  practice: { title: 'Elige la forma', rows: [
    ['The boy ___ next to me is my cousin.', 'sitting', ['sat which', 'sits'], 'que está sentado.'], ['The photos ___ last year are online.', 'taken', ['taking', 'took'], 'que fueron tomadas.'], ['___ finished, he left.', 'Having', ['Had', 'Have'], 'Having + participio.'], ['___ by the news, she cried.', 'Moved', ['Moving', 'Move'], 'Fue conmovida.'],
    ['Anyone ___ to join can write to me.', 'wanting', ['wanted', 'wants'], 'quien quiera.'], ['The method ___ here is simple.', 'described', ['describing', 'describes'], 'descrito.'], ['Not ___ what to do, I called.', 'knowing', ['known', 'knew'], 'Negativo: not + -ing.'], ['The results, ___ in May, surprised us.', 'obtained', ['obtaining', 'obtain'], 'obtenidos.'],
  ] },
  second: { title: 'El resumen del proyecto', titulo: 'Signs: Project summary', mecanica: 'cartel', mision: ['Read the summary and answer.', 'Lee el resumen y responde.'], carteles: [
    ['project', 'Attendance app', 'Designed for small schools, the app records attendance. Teachers working in rural areas, having no stable internet, can use it offline.', 'Diseñada para colegios pequeños, registra asistencia. Los profes rurales, sin internet estable, la usan sin conexión.'],
  ], rows: [
    ['reconocer', 'Who was the app designed for?', '¿Para quién?', 'It was designed for small schools.', ['It was designing for small schools.'], 'designed.', 'designed.', 'participle', null, 'project'],
    ['reconocer', 'Which teachers are mentioned?', '¿Qué profesores?', 'Teachers working in rural areas.', ['Teachers worked in rural areas which.'], 'working = who work.', 'working = que trabajan.', 'ing', null, 'project'],
    ['construir', 'Why do they use it offline?', '¿Por qué sin conexión?', 'Having no stable internet, they need that.', ['Having not stable internet, they need that.'], 'Having no + noun.', 'Having no + sustantivo.', 'having', null, 'project'],
    ['producir', 'Summarise the problem in one sentence.', 'Resume el problema.', 'Lacking internet, rural teachers need an offline tool.', null, 'Lacking = because they lack.', 'Lacking = como les falta.', 'ing', ['Start with "Lacking".', 'Empieza con «Lacking».'], 'project'],
    ['producir', 'Present your own project.', 'Presenta tu proyecto.', 'Built for language learners, my platform tracks progress.', null, 'Built for…', 'Built for…', 'participle', ['Start with "Built for".', 'Empieza con «Built for».'], 'project'],
  ] },
  lines: [['Having finished the tests, we released it.', 'Terminadas las pruebas, lo lanzamos.', 'Pausa en la coma.'], ['The app, designed for schools, is free.', 'La app, pensada para colegios, es gratis.', 'Baja la voz en el inciso.'], ['Users living far away love it.', 'A los usuarios lejanos les encanta.', '«living» corta.'], ['The results obtained were excellent.', 'Los resultados fueron excelentes.', 'obtained termina en /nd/.'], ['Not knowing what to do, I asked.', 'Sin saber qué hacer, pregunté.', 'knowing: la «k» muda.']],
  talk: 'Presenta un proyecto a un equipo internacional',
  mission: { title: 'Presenta tu proyecto', intro: 'Un minuto con al menos tres frases de participio. Grábate.', steps: ['Designed to…', 'Having…', 'People using it…', 'The problems found…'], checks: ['Mismo sujeto en las dos partes', 'Tres participios', 'Pausas en los incisos', 'Frases claras'] },
})

export const EMPHASIS = topicActivities(33, {
  card: { title: 'Dar énfasis', blocks: [
    { title: 'Estructuras', table: [['Forma', 'Ejemplo'], ['What I need is…', 'What I need is time.'], ['It’s … that…', 'It’s practice that matters.'], ['Not only… but also…', 'Not only is it free, but it’s also fast.'], ['do para insistir', 'I do like it.']] },
    { title: 'Marcadores', examples: ['Above all, …', 'In fact, …', 'On top of that, …', 'All in all, …'] },
    { title: 'Inversión', body: 'Tras Not only, Never o Rarely al inicio, el auxiliar va antes del sujeto.', examples: ['Never have I seen that.'] },
  ] },
  listen: { title: '¿Dónde está el énfasis?', pairs: [
    ['I DO care.', 'I don’t care.', 'do insiste; don’t niega.'], ['What I want is sleep.', 'What I want is cheap.', 'sleep /sl/; cheap /tʃ/.'], ['In fact, yes.', 'In fashion, yes.', 'fact: de hecho.'],
    ['Above all', 'About all', 'above: sobre todo.'], ['It’s this that matters.', 'It’s this, then, matters.', 'that enfoca.'], ['not only', 'not lonely', 'only: solo.'],
  ] },
  first: { title: 'Las puertas de la charla', titulo: 'Doors: Make it strong', mecanica: 'puertas', mision: ['Choose the stronger structure.', 'Elige la estructura con fuerza.'], rows: [
    ['reconocer', '___ you need is practice.', 'Lo que necesitas es práctica.', 'What', ['That', 'Which'], 'What I need is…', 'What I need is…', 'cleft'], ['reconocer', 'It’s the habit ___ counts.', 'Lo que cuenta es el hábito.', 'that', ['what', 'it'], 'It’s … that.', 'It’s … that.', 'cleft'],
    ['reconocer', 'I ___ believe you.', 'Sí que te creo.', 'do', ['am', 'have'], 'do adds force.', 'do da fuerza.', 'do'], ['construir', 'Not only ___ it cheap, but it works.', 'No solo es barato.', 'is', ['it', 'does'], 'Inversion.', 'Inversión.', 'inversion'],
    ['construir', 'Never ___ I been so sure.', 'Nunca había estado tan seguro.', 'have', ['am', 'did'], 'Never have I…', 'Never have I…', 'inversion'], ['producir', 'People should remember one idea.', 'Que recuerden una idea.', 'What people should remember is one idea.', null, 'What … is …', 'What … is …', 'cleft', ['Start with "What".', 'Empieza con «What».']],
    ['producir', 'I rarely see such effort.', 'Rara vez veo tanto esfuerzo.', 'Rarely do I see such effort.', null, 'Rarely do I…', 'Rarely do I…', 'inversion', ['Start with "Rarely".', 'Empieza con «Rarely».']],
  ] },
  practice: { title: 'Marcadores', rows: [
    ['It’s cheap. ___, it’s easy to use.', 'On top of that', ['However', 'Instead'], 'Añade.'], ['People think it’s hard. ___, it isn’t.', 'In fact', ['Above all', 'Also'], 'Corrige.'], ['___, what matters is practice.', 'Above all', ['Although', 'Despite'], 'Sobre todo.'], ['___, it was a good year.', 'All in all', ['All by all', 'At all'], 'Cierre.'],
    ['It’s not money ___ makes me happy.', 'that', ['what', 'whose'], 'It’s … that.'], ['Only then ___ I understand.', 'did', ['I did', 'was'], 'Inversión.'], ['The thing ___ worries me is time.', 'that', ['what', 'who'], 'The thing that…'], ['He ___ call you, I saw him.', 'did', ['does did', 'has to'], 'Énfasis en pasado.'],
  ] },
  second: { title: 'El chat del público', titulo: 'Chat: After your talk', mecanica: 'chat', mision: ['The audience writes. Reply with force.', 'El público escribe.'], rows: [
    ['reconocer', 'So what’s the main idea?', '¿Cuál es la idea?', 'What matters most is consistency.', ['That matters most is consistency.'], 'What … is.', 'What … is.', 'cleft'],
    ['reconocer', 'You don’t really believe that!', '¡No lo crees!', 'I do believe it.', ['I do believes it.'], 'do + base.', 'do + base.', 'do'],
    ['construir', 'Isn’t talent more important?', '¿No importa más el talento?', 'In fact, it’s habit that wins.', ['In fact, it’s habit what wins.'], 'It’s … that.', 'It’s … that.', 'cleft'],
    ['construir', 'Anything else?', '¿Algo más?', 'Not only does it help, it’s also fun.', ['Not only it does help, it’s also fun.'], 'Inversion.', 'Inversión.', 'inversion'],
    ['producir', 'Close your talk in one line.', 'Cierra en una frase.', 'All in all, what you do daily is what counts.', null, 'All in all + What.', 'All in all + What.', 'cleft', ['Start with "All in all".', 'Empieza con «All in all».']],
  ] },
  lines: [['What I need is more time.', 'Lo que necesito es tiempo.', 'Sube en «need» y «time».'], ['It’s practice that makes the difference.', 'Es la práctica la que marca la diferencia.', 'Acento fuerte en «practice».'], ['I do appreciate your help.', 'De verdad agradezco tu ayuda.', '«do» acentuado.'], ['Never have I felt so ready.', 'Nunca me sentí tan listo.', 'Acento en «Never».'], ['Above all, don’t give up.', 'Sobre todo, no te rindas.', 'Pausa tras «all».']],
  talk: 'Da una charla corta',
  mission: { title: 'Charla de un minuto', intro: 'Una idea, un mito que corriges y un cierre fuerte. Grábate.', steps: ['What I want to share is…', 'People think…, but in fact…', 'Not only…', 'All in all…'], checks: ['Usé What… is', 'Acentué lo importante', 'Un marcador en cada parte', 'El cierre se sintió'] },
})

export const ARGUE = topicActivities(34, {
  card: { title: 'Argumentar con cautela', blocks: [
    { title: 'Suavizar', table: [['En vez de', 'Di'], ['It is true.', 'It seems to be true.'], ['This causes…', 'This may cause…'], ['Everyone thinks…', 'Many people tend to think…']] },
    { title: 'Conceder y responder', examples: ['Admittedly, …, but…', 'While I accept that…, …', 'That may be so; however, …'] },
    { title: 'Concluir', examples: ['On balance, …', 'I would argue that…'] },
  ] },
  listen: { title: '¿Seguro o con duda?', pairs: [
    ['It is true.', 'It may be true.', 'may suaviza.'], ['I would argue that…', 'I will argue that…', 'would: más cauto.'], ['It seems so.', 'It’s seen so.', 'seems /iː/ con /z/.'],
    ['That’s fair.', 'That’s far.', 'fair: justo.'], ['on balance', 'unbalanced', 'on balance: al final.'], ['tend to', 'ten to', 'tend: suele.'],
  ] },
  first: { title: 'El debate', titulo: 'Counter: Formal debate', mecanica: 'mostrador', mision: ['Answer your opponent with care.', 'Responde con cautela.'], rows: [
    ['reconocer', 'AI will replace teachers.', 'La IA reemplazará profesores.', 'It may change their role, I’d say.', ['No. That is totally stupid.'], 'Hedge and be polite.', 'Suaviza y sé cortés.', 'hedge'],
    ['reconocer', 'AI saves time.', 'La IA ahorra tiempo.', 'Admittedly, but it can also mislead.', ['Admittedly, so it can also mislead.'], 'Concede, then but.', 'Concede y luego but.', 'concede'],
    ['construir', 'Students will stop thinking.', 'Dejarán de pensar.', 'There is some risk, although it depends on the task.', ['There is some risk, despite it depends on the task.'], 'although + clause.', 'although + frase.', 'concede'],
    ['construir', 'Ban it completely!', '¡Prohíbanla!', 'I would argue that guidance works better.', ['I would argue that guidance work better.'], 'I would argue that.', 'I would argue that.', 'hedge'],
    ['producir', 'Give me your position.', 'Tu postura.', 'On balance, I believe it can help if teachers guide it.', null, 'On balance.', 'On balance.', 'conclude', ['Start with "On balance".', 'Empieza con «On balance».']],
    ['producir', 'My argument is stronger.', 'Mi argumento es mejor.', 'You make a fair point; however, there is another side.', null, 'Concede and counter.', 'Concede y rebate.', 'concede', ['Start with "You make a fair point".', 'Empieza con «You make a fair point».']],
  ] },
  practice: { title: 'Elige la expresión', rows: [
    ['It would ___ that the data is incomplete.', 'seem', ['seems', 'seeming'], 'It would seem.'], ['Students tend ___ copy.', 'to', ['of', 'for'], 'tend to.'], ['___ I accept your point, I disagree.', 'While', ['Despite', 'During'], 'Concesión.'], ['___ the cost, it is worth it.', 'Despite', ['Although', 'While'], 'Antes de sustantivo.'],
    ['This is ___ likely to happen.', 'quite', ['very much a', 'such'], 'quite likely.'], ['That may be so; ___, we lack evidence.', 'however', ['because', 'whereas of'], 'Contraste formal.'], ['To some ___, you are right.', 'extent', ['extend', 'point of'], 'to some extent.'], ['The results ___ to suggest a change.', 'appear', ['appears', 'are appear'], 'appear to.'],
  ] },
  second: { title: 'Las cestas del tono', titulo: 'Baskets: Blunt or careful', mecanica: 'clasifica', mision: ['Is it blunt or careful?', '¿Tajante o cauto?'], pregunta: ['Blunt or careful?', '¿Tajante o cauto?'], rows: [
    ['reconocer', 'You are wrong.', 'Estás equivocado.', 'blunt', ['careful'], 'Too direct.', 'Muy directo.', 'blunt'], ['reconocer', 'I’m not entirely convinced.', 'No estoy del todo convencido.', 'careful', ['blunt'], 'Softened.', 'Suavizado.', 'hedge'],
    ['construir', 'That’s nonsense.', 'Eso es absurdo.', 'blunt', ['careful'], 'Too strong.', 'Muy fuerte.', 'blunt'], ['construir', 'There may be another explanation.', 'Puede haber otra explicación.', 'careful', ['blunt'], 'may softens.', 'may suaviza.', 'hedge'],
    ['producir', 'This is a bad idea.', 'Es mala idea.', 'I’m not sure this is the best idea.', null, 'Softer version.', 'Versión suave.', 'hedge', ['Say it carefully.', 'Dilo con cautela.']], ['producir', 'Nobody reads.', 'Nadie lee.', 'Many people tend to read very little.', null, 'Avoid absolutes.', 'Evita absolutos.', 'hedge', ['Say it carefully.', 'Dilo con cautela.']],
  ] },
  lines: [['I would argue that it depends.', 'Yo diría que depende.', '«I would» suena «áiwud».'], ['That may well be true.', 'Puede que sea cierto.', 'Alarga «may»: duda.'], ['I take your point, however…', 'Acepto, sin embargo…', 'Pausa antes de «however».'], ['It’s certainly worth considering.', 'Sin duda vale la pena.', 'Acento en «certainly».'], ['To some extent, I agree.', 'En parte estoy de acuerdo.', '«extent» con /kst/.']],
  talk: 'Debate sobre la IA en el aula',
  mission: { title: 'Debate a solas', intro: 'Un minuto: postura, concesión, respuesta y conclusión. Grábate.', steps: ['I would argue that…', 'Admittedly…', 'However…', 'On balance…'], checks: ['Suavicé las afirmaciones', 'Concedí algo', 'Concluí', 'El tono mostró duda y certeza'] },
})

export const SUMMARY = topicActivities(35, {
  card: { title: 'Resumir y parafrasear', blocks: [
    { title: 'Entradas útiles', examples: ['The main point is that…', 'The author argues that…', 'In other words, …', 'To sum up, …'] },
    { title: 'Parafrasear', body: 'Cambia las palabras y la estructura, no la idea.', table: [['Original', 'Tus palabras'], ['Sleep improves memory.', 'You remember more if you rest.']] },
    { title: 'Separar', body: 'Distingue lo que dice el autor de lo que piensas tú.', examples: ['She claims that…', 'Personally, I think…'] },
  ] },
  listen: { title: '¿Del autor o tuyo?', pairs: [
    ['She argues that…', 'She agrees that…', 'argues: sostiene.'], ['To sum up', 'To some up', 'sum up: en resumen.'], ['The main point', 'The main paint', 'point /ɔɪ/.'],
    ['In other words', 'In other worlds', 'words /ɜːr/ sin «l».'], ['He states it.', 'He starts it.', 'states: afirma.'], ['I believe so.', 'I believed so.', 'hoy o antes.'],
  ] },
  first: { title: 'El artículo del día', titulo: 'Signs: Summarise it', mecanica: 'cartel', mision: ['Read and summarise.', 'Lee y resume.'], carteles: [
    ['sleep', 'Sleep and learning', 'A researcher argues that students who sleep well remember more than those who study all night. She suggests short sessions over several days.', 'Una investigadora sostiene que quien duerme bien recuerda más que quien trasnocha. Propone sesiones cortas en varios días.'],
    ['walk', 'Walking cities', 'The writer claims that cities designed for walking are healthier. However, he admits that changing old streets is expensive.', 'El autor afirma que las ciudades caminables son más sanas, aunque admite que cambiarlas cuesta.'],
  ], rows: [
    ['reconocer', 'What is the main idea of the first text?', '¿Idea principal?', 'Good sleep helps memory.', ['Students must study all night.'], 'Keep the idea.', 'Conserva la idea.', 'main', null, 'sleep'],
    ['reconocer', 'What does she suggest?', '¿Qué propone?', 'Studying a little over several days.', ['Sleeping instead of studying.'], 'Paraphrase faithfully.', 'Parafrasea fiel.', 'paraphrase', null, 'sleep'],
    ['construir', 'How does the second writer start?', '¿Qué afirma el segundo?', 'He claims walkable cities are healthier.', ['I think walkable cities are healthier.'], 'Attribute it to the writer.', 'Atribúyelo al autor.', 'attribute', null, 'walk'],
    ['construir', 'What does he admit?', '¿Qué admite?', 'That the change would be costly.', ['That the change would be free.'], 'costly = expensive.', 'costly = caro.', 'paraphrase', null, 'walk'],
    ['producir', 'Sum up the first text in one sentence.', 'Resume el primero.', 'In short, resting well and spacing study helps you remember.', null, 'One sentence.', 'Una frase.', 'main', ['Start with "In short".', 'Empieza con «In short».'], 'sleep'],
    ['producir', 'What do you think of the second?', '¿Qué opinas?', 'Personally, I agree, although cost matters.', null, 'Separate your view.', 'Separa tu opinión.', 'attribute', ['Start with "Personally".', 'Empieza con «Personally».'], 'walk'],
  ] },
  practice: { title: 'Elige', rows: [
    ['The author argues ___ sleep matters.', 'that', ['what', 'of'], 'argue that.'], ['___ other words, we need rest.', 'In', ['On', 'With'], 'In other words.'], ['To ___ up, practice works.', 'sum', ['some', 'count'], 'sum up.'], ['According ___ the writer, it is costly.', 'to', ['with', 'at'], 'according to.'],
    ['She points ___ that data is limited.', 'out', ['off', 'at'], 'point out.'], ['The talk deals ___ education.', 'with', ['of', 'on to'], 'deal with.'], ['He refers ___ a recent study.', 'to', ['at', 'on'], 'refer to.'], ['Overall, the text is ___ cities.', 'about', ['of', 'for'], 'about.'],
  ] },
  second: { title: 'Las puertas de la paráfrasis', titulo: 'Doors: Same idea', mecanica: 'puertas', mision: ['Which door says the same?', '¿Qué puerta dice lo mismo?'], rows: [
    ['reconocer', 'The app is free of charge.', 'La app no cuesta.', 'It costs nothing.', ['It charges a lot.'], 'Same idea.', 'Misma idea.', 'paraphrase'],
    ['reconocer', 'Few students attended.', 'Fueron pocos.', 'Not many came.', ['A few hundred came.'], 'few = not many.', 'few = pocos.', 'paraphrase'],
    ['construir', 'The rule was abolished.', 'Se eliminó la norma.', 'They got rid of the rule.', ['They introduced the rule.'], 'abolish = get rid of.', 'abolish = eliminar.', 'paraphrase'],
    ['construir', 'Prices have soared.', 'Los precios se dispararon.', 'Things cost much more now.', ['Prices have dropped sharply.'], 'soar = rise fast.', 'soar = subir mucho.', 'paraphrase'],
    ['producir', 'Exercise is beneficial to health.', 'El ejercicio es bueno.', 'Moving your body is good for you.', null, 'New words, same idea.', 'Otras palabras, misma idea.', 'paraphrase', ['Say it your way.', 'Dilo a tu manera.']],
    ['producir', 'It is essential to read widely.', 'Es clave leer variado.', 'You really need to read many kinds of things.', null, 'essential = really need.', 'essential = hace falta.', 'paraphrase', ['Say it your way.', 'Dilo a tu manera.']],
  ] },
  lines: [['The main point is that rest matters.', 'Lo principal es que descansar importa.', 'Agrupa: «the main point / is that / rest matters».'], ['In other words, sleep first.', 'O sea, primero duerme.', 'Pausa tras «words».'], ['According to the author, it works.', 'Según el autor, funciona.', '«According to» en bloque.'], ['Personally, I’m not so sure.', 'Personalmente, no estoy tan seguro.', 'Acento en «Personally».'], ['To sum up, it’s worth trying.', 'En resumen, vale la pena.', '«sum up» «sámap».']],
  talk: 'Cuéntale un artículo a alguien que no lo leyó',
  mission: { title: 'Resume algo real', intro: 'Toma un video o artículo corto, resúmelo en un minuto y da tu opinión. Grábate.', steps: ['It’s about…', 'The main point is…', 'For example…', 'Personally…'], checks: ['Usé mis palabras', 'Separé autor y opinión', 'Agrupé en bloques', 'Cabe en un minuto'] },
})

export const REPORTING = topicActivities(36, {
  card: { title: 'Se dice que…', blocks: [
    { title: 'Dos formas', table: [['Forma', 'Ejemplo'], ['It is said that…', 'It is said that he is rich.'], ['Sujeto + be said to', 'He is said to be rich.'], ['Sobre el pasado', 'He is believed to have left.']] },
    { title: 'Verbos frecuentes', examples: ['say, believe, think, report, expect, rumour, know'] },
    { title: 'Para qué', body: 'Da la información sin asegurarla.' },
  ] },
  listen: { title: '¿Qué oíste?', pairs: [
    ['He is said to be rich.', 'He said to be rich.', 'is said: dicen que.'], ['to leave', 'to have left', 'have left: ya se fue.'], ['It’s reported that…', 'It’s important that…', 'reported /pɔːr/.'],
    ['She is thought to know.', 'She thought she knew.', 'is thought: creen.'], ['rumoured', 'ruined', 'rumoured: se rumora.'], ['expected to win', 'expected to wing', 'win /n/.'],
  ] },
  first: { title: 'Arma el rumor', titulo: 'Build: Unconfirmed news', mecanica: 'ordena', mision: ['Report it without confirming.', 'Repórtalo sin asegurarlo.'], rows: [
    piece('reconocer', 'Se dice que la empresa cerrará.', 'It is said that the company will close', ['It is said', 'that', 'the company', 'will close'], 'It is said that.', 'It is said that.', 'it-is-said'),
    piece('reconocer', 'Se cree que él vive en Quito.', 'He is believed to live in Quito', ['He is', 'believed', 'to live', 'in Quito', 'that live'], 'is believed to.', 'is believed to.', 'subject', 'that live'),
    piece('construir', 'Se cree que ya se fue.', 'She is believed to have left', ['She is', 'believed', 'to have', 'left', 'leave'], 'to have + participle.', 'to have + participio.', 'past', 'leave'),
    piece('construir', 'Se espera que suban los precios.', 'Prices are expected to rise', ['Prices', 'are expected', 'to rise', 'is expected'], 'Plural: are.', 'Plural: are.', 'subject', 'is expected'),
    piece('producir', 'Se informa que no hay heridos.', 'It is reported that nobody was hurt.', null, 'It is reported that.', 'It is reported that.', 'it-is-said'),
    piece('producir', 'Se rumora que van a vender el edificio.', 'The building is rumoured to be on sale.', null, 'is rumoured to be.', 'is rumoured to be.', 'subject'),
  ] },
  practice: { title: 'Completa', rows: [
    ['He is said ___ very generous.', 'to be', ['that is', 'being'], 'said to be.'], ['It is believed ___ the system was attacked.', 'that', ['to', 'what'], 'It is believed that.'], ['They are thought to ___ escaped.', 'have', ['has', 'had'], 'to have.'], ['The show is expected ___ sell out.', 'to', ['that', 'for'], 'expected to.'],
    ['It ___ been reported that fees will rise.', 'has', ['is', 'have'], 'It has been reported.'], ['She is known ___ for that firm.', 'to work', ['working to', 'that works'], 'known to.'], ['The deal is reported to be ___ discussed.', 'being', ['been', 'be'], 'be being.'], ['There are said to ___ two options.', 'be', ['have', 'being'], 'There are said to be.'],
  ] },
  second: { title: 'La ruleta de los rumores', titulo: 'Wheel: Heard it?', mecanica: 'ruleta', mision: ['Spin and report the rumour.', 'Gira y cuenta el rumor.'], rows: [
    ['reconocer', 'People say the mayor is resigning.', 'Dicen que renuncia.', 'The mayor is said to be resigning.', ['The mayor says to be resigning.'], 'is said to be -ing.', 'is said to be -ing.', 'subject'],
    ['reconocer', 'Experts think the data was stolen.', 'Creen que robaron datos.', 'The data is thought to have been stolen.', ['The data is thought to be steal.'], 'to have been + pp.', 'to have been + pp.', 'past'],
    ['construir', 'They expect the law to pass.', 'Esperan que pase la ley.', 'The law is expected to pass.', ['The law expects to pass it.'], 'is expected to.', 'is expected to.', 'subject'],
    ['producir', 'People believe that school is closing.', 'Creen que cierra el colegio.', 'The school is believed to be closing.', null, 'is believed to be.', 'is believed to be.', 'subject', ['Start with "The school".', 'Empieza con «The school».']],
    ['producir', 'Someone says prices will fall.', 'Alguien dice que bajarán.', 'It is said that prices will fall, but I doubt it.', null, 'It is said that.', 'It is said that.', 'it-is-said', ['Report it and doubt it.', 'Cuéntalo con duda.']],
  ] },
  lines: [['It is said that the plan has changed.', 'Dicen que el plan cambió.', 'Agrupa: «it is said / that the plan / has changed».'], ['He’s believed to have left the country.', 'Se cree que salió del país.', '«to have» suena «tuv».'], ['The results are expected tomorrow.', 'Los resultados se esperan mañana.', 'expected /tɪd/.'], ['Nothing has been confirmed yet.', 'Nada está confirmado.', '«has been» «az-bin».'], ['It’s reportedly very expensive.', 'Según se informa, es muy caro.', 'reportedly: acento en «port».']],
  talk: 'Comenten noticias sin confirmar',
  mission: { title: 'Cuenta un rumor con cuidado', intro: 'Un minuto: qué se dice, qué se sabe y qué tan fiable es. Grábate.', steps: ['It is said that…', '…is believed to…', 'What we know is…', 'I doubt…'], checks: ['No afirmé lo no confirmado', 'Usé las dos formas', 'Ritmo sin frenos', 'Di mi juicio'] },
})

export const ELLIPSIS = topicActivities(37, {
  card: { title: 'No repetir', blocks: [
    { title: 'Sustitutos', table: [['', 'Reemplaza', 'Ejemplo'], ['one / ones', 'un sustantivo', 'I prefer the second one.'], ['so / not', 'una frase', 'I think so. I hope not.'], ['do / did', 'un verbo', 'She earns more than I do.'], ['neither / so', 'lo dicho', 'So would I.']] },
    { title: 'Omitir', examples: ['I’d love to. (sin repetir el verbo)', 'He can, but I can’t.'] },
  ] },
  listen: { title: '¿Qué se sobreentiende?', pairs: [
    ['I think so.', 'I think, so…', 'so: que sí.'], ['So would I.', 'So should I.', 'would o should.'], ['the red one', 'the red run', 'one /wʌ/.'],
    ['I hope not.', 'I hop a lot.', 'hope /oʊ/.'], ['Neither did she.', 'Neither does she.', 'pasado o presente.'], ['I’d love to.', 'I love two.', '’d love to: me encantaría.'],
  ] },
  first: { title: 'El chat de las ofertas', titulo: 'Chat: Two job offers', mecanica: 'chat', mision: ['Reply without repeating.', 'Responde sin repetir.'], rows: [
    ['reconocer', 'Which offer do you like?', '¿Cuál oferta te gusta?', 'The second one.', ['The second it.'], 'one replaces offer.', 'one reemplaza oferta.', 'one'],
    ['reconocer', 'Is it remote?', '¿Es remoto?', 'I think so.', ['I think it yes.'], 'I think so.', 'I think so.', 'so'],
    ['construir', 'It pays better than yours.', 'Paga mejor que el tuyo.', 'Yes, it really does.', ['Yes, it really is.'], 'does replaces pays.', 'does reemplaza pays.', 'do'],
    ['construir', 'I wouldn’t accept it.', 'Yo no la aceptaría.', 'Neither would I.', ['Neither wouldn’t I.'], 'Neither + aux.', 'Neither + auxiliar.', 'neither'],
    ['producir', 'Would you move for it?', '¿Te mudarías?', 'I’d love to, but I can’t yet.', null, 'Leave the verb out.', 'Omite el verbo.', 'ellipsis', ['Answer without repeating "move".', 'Responde sin repetir «move».']],
    ['producir', 'Will they raise the salary?', '¿Subirán el sueldo?', 'I hope so, but I doubt they will.', null, 'so / will.', 'so / will.', 'so', ['Use "so" and "will".', 'Usa «so» y «will».']],
  ] },
  practice: { title: 'Completa', rows: [
    ['I need a desk. There’s ___ in the shop.', 'one', ['it', 'some one'], 'one.'], ['“Is it far?” “I’m afraid ___.”', 'so', ['it', 'that yes'], 'I’m afraid so.'], ['She works harder than I ___.', 'do', ['am', 'work to'], 'do.'], ['“I’ve finished.” “So ___ I.”', 'have', ['did', 'am'], 'mismo auxiliar.'],
    ['“Will it rain?” “I hope ___.”', 'not', ['no', 'don’t'], 'I hope not.'], ['These shoes are old. I need new ___.', 'ones', ['one', 'them'], 'plural.'], ['He asked me to stay, but I didn’t want ___.', 'to', ['it to', 'so'], 'want to.'], ['“Would you do it?” “I might ___.”', 'do', ['it is', 'so to'], 'might do.'],
  ] },
  second: { title: 'El asesor de empleo', titulo: 'Counter: Compare offers', mecanica: 'mostrador', mision: ['Answer the adviser briefly.', 'Responde corto y claro.'], rows: [
    ['reconocer', 'Do you have both contracts?', '¿Tienes los contratos?', 'I have this one, but not that one.', ['I have this contract one, but not that.'], 'this one / that one.', 'this one / that one.', 'one'],
    ['reconocer', 'Has the first company called?', '¿Llamaron?', 'Yes, they have.', ['Yes, they have called they.'], 'Short answer.', 'Respuesta corta.', 'ellipsis'],
    ['construir', 'The first one offers training.', 'La primera capacita.', 'So does the second.', ['So is the second.'], 'So does…', 'So does…', 'so'],
    ['construir', 'Can you start in May?', '¿Empiezas en mayo?', 'I could, if they wanted me to.', ['I could, if they wanted me to it.'], 'want me to.', 'want me to.', 'to'],
    ['producir', 'Which would you choose, and why?', '¿Cuál y por qué?', 'The remote one, because it saves more time than the other does.', null, 'one … does.', 'one … does.', 'one', ['Use "one" and "does".', 'Usa «one» y «does».']],
    ['producir', 'Would your family agree?', '¿Tu familia?', 'I think so.', null, 'so.', 'so.', 'so', ['Answer in three words.', 'Responde en tres palabras.']],
  ] },
  lines: [['I’d prefer the second one.', 'Prefiero la segunda.', '«one» débil: «sécond-wan».'], ['I think so, but I’m not sure.', 'Creo que sí, pero no sé.', 'Acento en «think», «so» suave.'], ['So would I.', 'Yo también lo haría.', 'Acento en «I».'], ['You can if you want to.', 'Puedes si quieres.', '«want to» «wánna» al final: «wantu».'], ['It pays more than mine does.', 'Paga más que el mío.', 'Lo ya dicho va débil.']],
  talk: 'Comparen dos ofertas de trabajo',
  mission: { title: 'Compara sin repetir', intro: 'Un minuto comparando dos opciones sin repetir los sustantivos. Grábate.', steps: ['The first one…', 'The other one…', 'So does…', 'I think so…'], checks: ['Usé one/ones', 'Usé do/does', 'No repetí lo ya dicho', 'Quité acento a lo conocido'] },
})
