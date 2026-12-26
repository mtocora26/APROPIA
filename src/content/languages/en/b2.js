// Temas 24 a 30 (B2). Elaboración propia.
import { piece, topicActivities } from './build.js'

export const DEDUCTION = topicActivities(24, {
  card: { title: 'Deducir', blocks: [
    { title: 'Qué tan seguro estás', table: [['', 'Significa', 'Ejemplo'], ['must', 'casi seguro que sí', 'She must be a doctor.'], ['can’t', 'casi seguro que no', 'He can’t be at home.'], ['might / could / may', 'es posible', 'It might be a gift.']] },
    { title: 'Con -ing y en pasado', examples: ['They must be sleeping.', 'He must have left.', 'It can’t have been easy.'] },
    { title: 'Ojo', body: 'Para deducir en negativo se usa can’t, no mustn’t.' },
  ] },
  listen: { title: '¿Qué tan seguro?', pairs: [
    ['It must be true.', 'It might be true.', 'must: seguro. might: quizá.'], ['He can be there.', 'He can’t be there.', 'can’t cambia todo.'], ['She must be tired.', 'She must have tired.', 'must be: estar. must have: pasado.'],
    ['It could be Ana’s.', 'It should be Ana’s.', 'could: posible. should: debería.'], ['They must be working.', 'They must be walking.', 'working /ɜːr/; walking /ɔː/.'], ['He may know.', 'He may not.', 'know y not.'],
  ] },
  first: { title: 'La maleta misteriosa', titulo: 'Counter: Whose suitcase?', mecanica: 'mostrador', mision: ['Look at the clues and deduce.', 'Mira las pistas y deduce.'], rows: [
    ['reconocer', 'There’s a stethoscope inside.', 'Hay un estetoscopio.', 'The owner must be a doctor.', ['The owner can’t be a doctor.'], 'Strong clue: must.', 'Pista fuerte: must.', 'must'],
    ['reconocer', 'All the clothes are tiny.', 'La ropa es diminuta.', 'It can’t belong to an adult.', ['It mustn’t belong to an adult.'], 'Negative deduction: can’t.', 'Deducción negativa: can’t.', 'cant'],
    ['reconocer', 'There is a map of Peru.', 'Hay un mapa de Perú.', 'They might be going there.', ['They might to go there.'], 'might + be -ing.', 'might + be -ing.', 'might'],
    ['construir', 'The ticket is for today.', 'El tiquete es de hoy.', 'They must be looking for it.', ['They must to be looking for it.'], 'No "to" after must.', 'Sin to tras must.', 'must'],
    ['construir', 'The bag is soaking wet.', 'Está empapada.', 'It must have rained.', ['It must rained.'], 'Past: must have + participle.', 'Pasado: must have + participio.', 'past'],
    ['producir', 'You see a guitar pick.', 'Ves una pluma de guitarra.', 'The owner could be a musician.', null, 'could for possibility.', 'could: posibilidad.', 'might', ['Make a guess.', 'Haz una suposición.']],
    ['producir', 'The passport is from Japan, but the books are in Spanish.', 'Pasaporte japonés y libros en español.', 'The owner must speak some Spanish.', null, 'must + verb.', 'must + verbo.', 'must', ['Deduce something.', 'Deduce algo.']],
  ] },
  practice: { title: 'Elige el modal', rows: [
    ['He’s been working all night. He ___ be exhausted.', 'must', ['can’t', 'mustn’t'], 'Casi seguro.'], ['That ___ be Juan; he’s in Spain.', 'can’t', ['mustn’t', 'must'], 'Imposible.'], ['I’m not sure. It ___ be a camera.', 'might', ['must', 'can’t'], 'Posible.'], ['The lights are off. They must ___ gone.', 'have', ['has', 'be'], 'must have + participio.'],
    ['She can’t ___ seen us; it was dark.', 'have', ['has', 'had'], 'can’t have.'], ['Listen! Someone must be ___.', 'singing', ['sing', 'to sing'], 'must be + -ing.'], ['You ___ be hungry; you’ve just eaten.', 'can’t', ['must', 'should'], 'Lógico que no.'], ['It could ___ a mistake.', 'be', ['being', 'to be'], 'could + base.'],
  ] },
  second: { title: 'Arma la deducción', titulo: 'Build: Detective', mecanica: 'ordena', mision: ['Build your theory.', 'Arma tu teoría.'], rows: [
    piece('reconocer', 'Debe de ser un regalo.', 'It must be a present', ['It', 'must', 'be', 'a present'], 'must be.', 'must be.', 'must'),
    piece('reconocer', 'No puede ser suyo.', 'It cannot be hers', ['It', 'cannot', 'be', 'hers'], 'cannot be.', 'cannot be.', 'cant'),
    piece('construir', 'Quizá haya olvidado la cita.', 'He might have forgotten the date', ['He might', 'have', 'forgotten', 'the date', 'forgot'], 'might have + participle.', 'might have + participio.', 'past', 'forgot'),
    piece('construir', 'Deben de estar viajando.', 'They must be travelling', ['They', 'must', 'be', 'travelling', 'to'], 'No to.', 'Sin to.', 'must', 'to'),
    piece('producir', 'No puede haber sido fácil.', 'It can’t have been easy.', null, 'can’t have been.', 'can’t have been.', 'past'),
    piece('producir', 'Puede que viva cerca.', 'She might live nearby.', null, 'might + verb.', 'might + verbo.', 'might'),
  ] },
  lines: [['It must be someone’s birthday.', 'Debe de ser el cumpleaños de alguien.', '«must be»: la «t» desaparece, «másbi».'], ['That can’t be right.', 'Eso no puede estar bien.', '«can’t» largo y claro.'], ['She might be at work.', 'Quizá esté en el trabajo.', '«might be»: la «t» casi muda.'], ['He must have left early.', 'Debió de irse temprano.', '«must have» suena «mástav».'], ['It could be anything.', 'Podría ser cualquier cosa.', '«could be»: la «d» se frena.']],
  talk: 'Adivinen de quién es una maleta',
  mission: { title: 'Haz de detective', intro: 'Imagina una maleta con cinco objetos y deduce en voz alta quién es el dueño. Grábate.', steps: ['There is…, so…', 'The owner must…', 'They can’t…', 'They might have…'], checks: ['Usé tres grados de seguridad', 'Negué con can’t', 'Usé have + participio en pasado', 'must be sonó sin la t'] },
})

export const PAST_MODALS = topicActivities(25, {
  card: { title: 'Lo que pudo y debió ser', blocks: [
    { title: 'modal + have + participio', table: [['', 'Significa', 'Ejemplo'], ['should have', 'debí y no lo hice', 'I should have saved it.'], ['could have', 'pude y no pasó', 'We could have lost everything.'], ['might have', 'quizá pasó', 'He might have forgotten.']] },
    { title: 'Negativo', examples: ['I shouldn’t have sent it.', 'She couldn’t have known.'] },
    { title: 'Al hablar', body: 'have se reduce a /əv/. Nunca se escribe «should of».', examples: ['should’ve', 'could’ve', 'might’ve'] },
  ] },
  listen: { title: '¿Qué modal oíste?', pairs: [
    ['I should’ve gone.', 'I could’ve gone.', 'should: debí. could: pude.'], ['We might’ve won.', 'We must’ve won.', 'might: quizá. must: seguro.'], ['You should have called.', 'You shouldn’t have called.', 'debiste o no debiste.'],
    ['He would’ve helped.', 'He’ll have helped.', 'would’ve: habría.'], ['I could go.', 'I could’ve gone.', 'La /əv/ marca el pasado.'], ['She should have known.', 'She should have no one.', 'known /n/ final.'],
  ] },
  first: { title: 'La ruleta del proyecto', titulo: 'Wheel: What went wrong', mecanica: 'ruleta', mision: ['Spin and judge what happened.', 'Gira y juzga lo que pasó.'], rows: [
    ['reconocer', 'We lost the file. We ___ made a copy.', 'Debimos hacer copia.', 'should have', ['might to', 'must'], 'Regret: should have.', 'Arrepentimiento: should have.', 'should-have'],
    ['reconocer', 'He didn’t answer. He ___ been asleep.', 'Quizá estaba dormido.', 'might have', ['should have', 'can have'], 'Possibility.', 'Posibilidad.', 'might-have'],
    ['reconocer', 'You ran on the wet floor! You ___ fallen.', '¡Te pudiste caer!', 'could have', ['should have', 'must'], 'It did not happen.', 'No pasó.', 'could-have'],
    ['construir', 'I shouldn’t have ___ that email.', 'No debí enviar ese correo.', 'sent', ['send', 'sending'], 'participle.', 'participio.', 'participle'],
    ['construir', 'They could have ___ us.', 'Pudieron avisarnos.', 'told', ['tell', 'telled'], 'participle.', 'participio.', 'participle'],
    ['producir', 'You did not test the system.', 'No probaste el sistema.', 'I should have tested the system.', null, 'should have + participle.', 'should have + participio.', 'should-have', ['Regret it.', 'Laméntalo.']],
    ['producir', 'The server stopped. Why?', '¿Por qué se cayó?', 'It might have run out of memory.', null, 'might have.', 'might have.', 'might-have', ['Guess a cause.', 'Supón una causa.']],
  ] },
  practice: { title: 'Elige la forma', rows: [
    ['I’m so full. I ___ have eaten so much.', 'shouldn’t', ['couldn’t', 'mightn’t'], 'Me arrepiento.'], ['Why did you walk? I ___ have picked you up.', 'could', ['should to', 'must'], 'Era posible.'], ['The road is wet. It ___ have rained.', 'must', ['should', 'can’t'], 'Deducción segura.'], ['She ___ have seen me; I was behind her.', 'can’t', ['should', 'would to'], 'Imposible.'],
    ['We should have ___ earlier.', 'left', ['leave', 'leaved'], 'participio.'], ['You might have ___ right.', 'been', ['be', 'was'], 'have been.'], ['If only… I should ___ listened.', 'have', ['of', 'has'], 'Nunca «of».'], ['It could have been much ___.', 'worse', ['worst', 'bad'], 'comparativo.'],
  ] },
  second: { title: 'El informe del fallo', titulo: 'Signs: Incident report', mecanica: 'cartel', mision: ['Read the report and discuss it.', 'Lee el informe y coméntalo.'], carteles: [
    ['report', 'Incident, Friday', 'The update was installed at 5 p.m. on Friday without a test. Nobody made a backup. On Monday, two hundred records were missing.', 'La actualización se instaló el viernes a las 5 sin probarla. Nadie hizo copia. El lunes faltaban doscientos registros.'],
  ], rows: [
    ['reconocer', 'What should they have done first?', '¿Qué debieron hacer primero?', 'They should have tested it.', ['They should tested it.'], 'should have + participle.', 'should have + participio.', 'should-have', null, 'report'],
    ['reconocer', 'Was Friday a good day?', '¿Era buen día?', 'No, they shouldn’t have done it then.', ['No, they shouldn’t did it then.'], 'participle: done.', 'participio: done.', 'participle', null, 'report'],
    ['construir', 'What might have caused the loss?', '¿Qué pudo causarlo?', 'The update might have deleted them.', ['The update might deleted them.'], 'might have.', 'might have.', 'might-have', null, 'report'],
    ['construir', 'Could it have been avoided?', '¿Se pudo evitar?', 'Yes, it could have been avoided.', ['Yes, it could be avoid.'], 'could have been.', 'could have been.', 'could-have', null, 'report'],
    ['producir', 'What would you have done?', '¿Qué habrías hecho?', 'I would have made a backup first.', null, 'would have.', 'would have.', 'would-have', ['Answer about you.', 'Responde sobre ti.'], 'report'],
    ['producir', 'What could have been even worse?', '¿Qué pudo ser peor?', 'We could have lost all the data.', null, 'could have.', 'could have.', 'could-have', ['Answer out loud.', 'Responde en voz alta.'], 'report'],
  ] },
  lines: [['I should’ve saved a copy.', 'Debí guardar una copia.', '«should’ve» suena «shúdav».'], ['We could’ve asked for help.', 'Pudimos pedir ayuda.', '«could’ve» suena «cúdav».'], ['It might’ve been the cable.', 'Pudo ser el cable.', '«might’ve»: «máitav».'], ['You shouldn’t have worried.', 'No debiste preocuparte.', '«shouldn’t have» en un bloque.'], ['That would’ve helped a lot.', 'Eso habría ayudado mucho.', 'helped /pt/.']],
  talk: 'Analicen qué falló en un proyecto',
  mission: { title: 'Haz la autopsia de un error', intro: 'Un minuto sobre algo que salió mal: qué pudo causarlo y qué debiste hacer. Grábate.', steps: ['It might have been…', 'I should have…', 'I shouldn’t have…', 'It could have been worse…'], checks: ['have + participio', 'Reduje have', 'No escribí ni dije «of» a propósito', 'Distinguí should de could'] },
})

export const THIRD_CONDITIONAL = topicActivities(26, {
  card: { title: 'Si hubiera…', blocks: [
    { title: 'Forma', body: 'if + had + participio, would have + participio. Habla de un pasado que no ocurrió.', examples: ['If I had studied, I would have passed.'] },
    { title: 'Variantes', examples: ['I could have helped if you had asked.', 'If she hadn’t called, I might have slept.'] },
    { title: 'La ’d', body: '’d puede ser had o would: mira lo que sigue.', examples: ['If I’d known, I’d have come.'] },
  ] },
  listen: { title: '¿Qué oíste?', pairs: [
    ['If I’d known…', 'If I knew…', '’d known: si hubiera sabido.'], ['I’d have gone.', 'I’d gone.', 'I’d have: habría ido.'], ['It would’ve worked.', 'It wouldn’t have worked.', 'wouldn’t niega.'],
    ['If you had asked…', 'If you had a task…', 'asked frente a a task.'], ['We might have lost.', 'We might have left.', 'lost y left.'], ['She hadn’t seen it.', 'She hasn’t seen it.', 'hadn’t: pasado. hasn’t: hasta hoy.'],
  ] },
  first: { title: 'Arma la otra historia', titulo: 'Build: What if', mecanica: 'ordena', mision: ['Rewrite the past.', 'Cambia la historia.'], rows: [
    piece('reconocer', 'Si hubiera estudiado, habría pasado.', 'If I had studied I would have passed', ['If I', 'had studied', 'I would', 'have passed'], 'had + pp, would have + pp.', 'had + pp, would have + pp.', 'third'),
    piece('reconocer', 'Habría ido si me hubieras dicho.', 'I would have gone if you had told me', ['I would', 'have gone', 'if you', 'had told me'], 'No comma.', 'Sin coma.', 'third'),
    piece('construir', 'Si no hubiera llovido, habríamos salido.', 'If it had not rained we would have gone out', ['If it', 'had not rained', 'we would have', 'gone out', 'would not rain'], 'No would after if.', 'Sin would tras if.', 'if-had', 'would not rain'),
    piece('construir', 'Pude haberte ayudado.', 'I could have helped you', ['I', 'could', 'have', 'helped you', 'of'], 'have, not of.', 'have, no of.', 'could', 'of'),
    piece('producir', 'Si no hubiera estudiado inglés, no habría conseguido ese trabajo.', 'If I hadn’t studied English, I wouldn’t have got that job.', null, 'Third conditional.', 'Tercer condicional.', 'third'),
    piece('producir', 'Si hubiera salido antes, habría tomado el bus.', 'If I had left earlier, I would have caught the bus.', null, 'leave-left, catch-caught.', 'leave-left, catch-caught.', 'participle'),
  ] },
  practice: { title: 'Completa', rows: [
    ['If I ___ known, I would have come.', 'had', ['have', 'would'], 'if + had.'], ['We would ___ won if we had practised.', 'have', ['had', 'has'], 'would have.'], ['If she had ___ me, I’d have helped.', 'asked', ['ask', 'asking'], 'participio.'], ['I wouldn’t have ___ late if the bus had come.', 'been', ['be', 'was'], 'have been.'],
    ['If you ___ saved it, we wouldn’t have lost it.', 'had', ['would have', 'have'], 'Sin would tras if.'], ['He might have ___ the job if he had applied.', 'got', ['get', 'getting'], 'participio.'], ['What would you have ___?', 'done', ['did', 'do'], 'participio.'], ['If it hadn’t been ___ you, I’d have quit.', 'for', ['by', 'of'], 'if it hadn’t been for.'],
  ] },
  second: { title: 'El chat de las decisiones', titulo: 'Chat: Sliding doors', mecanica: 'chat', mision: ['Talk about decisions.', 'Hablen de decisiones.'], rows: [
    ['reconocer', 'Why didn’t you come to the party?', '¿Por qué no fuiste?', 'If I’d known, I’d have come.', ['If I would know, I came.'], 'had + pp, would have.', 'had + pp, would have.', 'third'],
    ['reconocer', 'You met your best friend at that course!', '¡La conociste en ese curso!', 'Yes! If I hadn’t gone, we wouldn’t have met.', ['Yes! If I didn’t go, we don’t met.'], 'Third conditional.', 'Tercer condicional.', 'third'],
    ['construir', 'The exam was hard.', 'El examen fue duro.', 'I might have passed if I had slept.', ['I might passed if I slept had.'], 'might have + pp.', 'might have + pp.', 'might'],
    ['construir', 'Did the backup help?', '¿Sirvió la copia?', 'Without it, we would have lost everything.', ['Without it, we would lost everything had.'], 'would have + pp.', 'would have + pp.', 'would-have'],
    ['producir', 'What if you had studied something else?', '¿Y si hubieras estudiado otra cosa?', 'If I had studied medicine, I would have moved away.', null, 'had + pp … would have + pp.', 'had + pp … would have + pp.', 'third', ['Answer about you.', 'Responde sobre ti.']],
    ['producir', 'Name a lucky moment.', 'Un golpe de suerte.', 'If I had arrived later, I would have missed it.', null, 'would have missed.', 'would have missed.', 'third', ['Tell it.', 'Cuéntalo.']],
  ] },
  lines: [['If I’d known, I’d have called.', 'Si hubiera sabido, habría llamado.', '«I’d have» suena «áidav».'], ['It would’ve been different.', 'Habría sido diferente.', '«would’ve been» en bloque.'], ['We wouldn’t have met.', 'No nos habríamos conocido.', '«wouldn’t have»: «wúdentav».'], ['If you hadn’t helped me…', 'Si no me hubieras ayudado…', '«hadn’t»: dos golpes.'], ['I could have missed it.', 'Pude habérmelo perdido.', 'missed /st/.']],
  talk: 'Hablen de decisiones que cambiaron la vida',
  mission: { title: 'Cuenta la decisión', intro: 'Un minuto: una decisión real y qué habría pasado si no. Grábate.', steps: ['I decided to…', 'If I hadn’t…, I wouldn’t have…', 'I might have…', 'I’m glad that…'], checks: ['Sin would tras if', 'would have + participio', 'Reduje have', 'La historia se entiende'] },
})

export const WISH = topicActivities(27, {
  card: { title: 'Wish, if only, hope', blocks: [
    { title: 'Cuál va', table: [['', 'Habla de', 'Ejemplo'], ['wish + pasado', 'algo que quisieras distinto hoy', 'I wish I had more time.'], ['wish + had + pp', 'arrepentimiento', 'I wish I had studied.'], ['wish + would', 'que otro cambie', 'I wish you would listen.'], ['hope + presente', 'algo posible', 'I hope you come.']] },
    { title: 'If only', body: 'Igual que wish, con más emoción.', examples: ['If only I could sing!'] },
  ] },
  listen: { title: '¿Deseo o arrepentimiento?', pairs: [
    ['I wish I knew.', 'I wish I’d known.', 'knew: hoy. I’d known: antes.'], ['I wish I could.', 'I wish I would.', 'could: poder.'], ['I hope so.', 'I hoped so.', 'hoped: antes.'],
    ['If only it were Friday.', 'If only it’s Friday.', 'were: irreal.'], ['I wish he’d stop.', 'I wish he stopped.', '’d: would, que pare.'], ['I wish you luck.', 'I wish you look.', 'luck /ʌ/; look /ʊ/.'],
  ] },
  first: { title: 'Las cestas del deseo', titulo: 'Baskets: Now, past or hope', mecanica: 'clasifica', mision: ['Is it about now, the past or the future?', '¿Habla de hoy, del pasado o del futuro?'], pregunta: ['Now, past or hope?', '¿Hoy, pasado o esperanza?'], rows: [
    ['reconocer', 'I wish I had a bigger room.', 'Ojalá tuviera un cuarto grande.', 'now', ['past', 'hope'], 'wish + past = now.', 'wish + pasado = hoy.', 'wish-now'], ['reconocer', 'I wish I had saved money.', 'Ojalá hubiera ahorrado.', 'past', ['now', 'hope'], 'had + pp: past.', 'had + pp: pasado.', 'wish-past'],
    ['reconocer', 'I hope you get the job.', 'Espero que te den el trabajo.', 'hope', ['now', 'past'], 'hope: possible.', 'hope: posible.', 'hope'], ['construir', 'If only I spoke French.', 'Si tan solo hablara francés.', 'now', ['past', 'hope'], 'If only + past.', 'If only + pasado.', 'wish-now'],
    ['construir', 'If only I hadn’t said that.', 'Ojalá no lo hubiera dicho.', 'past', ['now', 'hope'], 'hadn’t: past.', 'hadn’t: pasado.', 'wish-past'], ['construir', 'I hope it doesn’t rain.', 'Ojalá no llueva.', 'hope', ['now', 'past'], 'hope + present.', 'hope + presente.', 'hope'],
    ['producir', 'You don’t have a car.', 'No tienes carro.', 'I wish I had a car.', null, 'wish + past.', 'wish + pasado.', 'wish-now', ['Make a wish.', 'Pide el deseo.']], ['producir', 'You did not learn music.', 'No aprendiste música.', 'I wish I had learnt music.', null, 'wish + had + pp.', 'wish + had + pp.', 'wish-past', ['Regret it.', 'Laméntalo.']],
  ] },
  practice: { title: 'Completa', rows: [
    ['I wish I ___ taller.', 'were', ['am', 'would be'], 'wish + pasado.'], ['I wish I ___ harder last year.', 'had worked', ['worked had', 'would work'], 'Arrepentimiento.'], ['I wish it ___ stop raining.', 'would', ['will', 'did to'], 'Queja: would.'], ['I hope you ___ well.', 'are', ['were', 'would be'], 'hope + presente.'],
    ['If only I ___ swim.', 'could', ['can', 'will'], 'could.'], ['I wish I hadn’t ___ so late.', 'stayed', ['stay', 'staying'], 'participio.'], ['I ___ I could help, but I can’t.', 'wish', ['hope', 'want'], 'Irreal: wish.'], ['I ___ we can meet soon.', 'hope', ['wish', 'would'], 'Posible: hope.'],
  ] },
  second: { title: 'Charla de medianoche', titulo: 'Counter: Honest talk', mecanica: 'mostrador', mision: ['Answer honestly and kindly.', 'Responde con sinceridad.'], rows: [
    ['reconocer', 'I failed the interview.', 'Me fue mal.', 'I hope you get another chance.', ['I wish you get another chance.'], 'hope for possible things.', 'hope para lo posible.', 'hope'],
    ['reconocer', 'What would you change today?', '¿Qué cambiarías hoy?', 'I wish I had more free time.', ['I wish I have more free time.'], 'wish + past.', 'wish + pasado.', 'wish-now'],
    ['construir', 'Any regrets?', '¿Algún arrepentimiento?', 'I wish I had travelled earlier.', ['I wish I would travel earlier.'], 'had + pp.', 'had + pp.', 'wish-past'],
    ['construir', 'My neighbour is so loud.', 'Mi vecino hace ruido.', 'I bet you wish he would stop.', ['I bet you wish he will stop.'], 'wish + would.', 'wish + would.', 'wish-would'],
    ['producir', 'What do you hope for this year?', '¿Qué esperas este año?', 'I hope I can improve my English.', null, 'hope + present.', 'hope + presente.', 'hope', ['Answer about you.', 'Responde sobre ti.']],
    ['producir', 'Is there something you wish were different?', '¿Algo que quisieras distinto?', 'I wish my city had a library near me.', null, 'wish + past.', 'wish + pasado.', 'wish-now', ['Answer out loud.', 'Responde en voz alta.']],
  ] },
  lines: [['I wish I could stay longer.', 'Ojalá pudiera quedarme más.', 'Alarga «wish» con pesar.'], ['If only I’d listened.', 'Si hubiera hecho caso.', 'La voz cae al final.'], ['I hope everything goes well.', 'Espero que todo salga bien.', 'Tono que sube, con ánimo.'], ['I wish you were here.', 'Ojalá estuvieras aquí.', '«wish you» suena «wíshu».'], ['I wish it would stop.', 'Ojalá parara.', '«it would» se une.']],
  talk: 'Una charla sincera de noche',
  mission: { title: 'Tres deseos', intro: 'Di algo que quisieras hoy, algo que lamentas y algo que esperas. Grábate.', steps: ['I wish I…', 'I wish I had…', 'If only…', 'I hope…'], checks: ['Pasado para hoy', 'had + participio para antes', 'hope para lo posible', 'La entonación expresó la emoción'] },
})

export const ADVANCED_PASSIVE = topicActivities(28, {
  card: { title: 'Pasiva en todos los tiempos', blocks: [
    { title: 'be en el tiempo que toque', table: [['Tiempo', 'Ejemplo'], ['presente continuo', 'It is being built.'], ['presente perfecto', 'It has been promised.'], ['futuro', 'It will be opened.'], ['con modal', 'It must be done.']] },
    { title: 'Verbos de reporte', table: [['Verbo', 'Forma'], ['claim', 'claim that…'], ['deny', 'deny + -ing'], ['suggest', 'suggest + -ing']] },
  ] },
  listen: { title: '¿Been o being?', pairs: [
    ['It’s been painted.', 'It’s being painted.', 'been: ya está. being: ahora mismo.'], ['It was opened.', 'It was open.', 'opened: lo abrieron.'], ['It will be built.', 'It will be billed.', 'built /lt/.'],
    ['He denied it.', 'He defined it.', 'denied: negó.'], ['They claim that.', 'They climb that.', 'claim /eɪ/.'], ['It has to be done.', 'It has been done.', 'to be: falta. been: ya.'],
  ] },
  first: { title: 'El noticiero de la ciudad', titulo: 'Signs: City news', mecanica: 'cartel', mision: ['Read the news and report it.', 'Lee la noticia y repórtala.'], carteles: [
    ['bridge', 'New bridge', 'A new bridge is being built over the river. It has been promised for ten years. The mayor claims it will be opened in June.', 'Se está construyendo un puente. Lo prometen hace diez años. El alcalde afirma que se abrirá en junio.'],
    ['park', 'Park dispute', 'Several trees have been cut down. Neighbours have complained, but the company denies doing anything illegal.', 'Talaron varios árboles. Los vecinos protestan y la empresa niega haber hecho algo ilegal.'],
  ], rows: [
    ['reconocer', 'What is happening over the river?', '¿Qué pasa en el río?', 'A bridge is being built.', ['A bridge is building.'], 'is being + participle.', 'is being + participio.', 'continuous', null, 'bridge'],
    ['reconocer', 'What has happened to the trees?', '¿Qué les pasó?', 'They have been cut down.', ['They have cut down.'], 'have been + participle.', 'have been + participio.', 'perfect', null, 'park'],
    ['construir', 'What does the mayor claim?', '¿Qué afirma?', 'That it will be opened in June.', ['That it will opened in June.'], 'will be + participle.', 'will be + participio.', 'future', null, 'bridge'],
    ['construir', 'What does the company deny?', '¿Qué niega?', 'It denies doing anything illegal.', ['It denies to do anything illegal.'], 'deny + -ing.', 'deny + -ing.', 'deny', null, 'park'],
    ['producir', 'What has been promised?', '¿Qué se ha prometido?', 'A new bridge has been promised.', null, 'has been + participle.', 'has been + participio.', 'perfect', ['Answer in the passive.', 'Responde en pasiva.'], 'bridge'],
    ['producir', 'What should be done about the park?', '¿Qué debería hacerse?', 'More trees should be planted.', null, 'should be + participle.', 'should be + participio.', 'modal', ['Suggest something.', 'Propón algo.'], 'park'],
  ] },
  practice: { title: 'Completa', rows: [
    ['The road is ___ repaired now.', 'being', ['been', 'be'], 'En curso.'], ['The road has ___ repaired.', 'been', ['being', 'be'], 'Perfecto.'], ['The work must ___ finished today.', 'be', ['been', 'being'], 'modal + be.'], ['She suggested ___ a bus lane.', 'adding', ['to add', 'add'], 'suggest + -ing.'],
    ['He denied ___ the money.', 'taking', ['to take', 'take'], 'deny + -ing.'], ['They claim ___ the best prices.', 'to have', ['having to', 'have'], 'claim + to.'], ['The winner will be ___ tomorrow.', 'announced', ['announce', 'announcing'], 'participio.'], ['We were ___ to wait.', 'told', ['said', 'tell'], 'be told to.'],
  ] },
  second: { title: 'La ruleta del reportero', titulo: 'Wheel: Breaking news', mecanica: 'ruleta', mision: ['Spin and give the news.', 'Gira y da la noticia.'], rows: [
    ['reconocer', 'A hospital ___ in the south right now.', 'Están construyendo un hospital.', 'is being built', ['is building', 'has built'], 'In progress.', 'En curso.', 'continuous'],
    ['reconocer', 'The prices ___ since January.', 'Han subido los precios.', 'have been raised', ['have raising', 'are been raised'], 'perfect passive.', 'pasiva perfecta.', 'perfect'],
    ['construir', 'The school ___ next year.', 'El colegio se ampliará.', 'will be expanded', ['will expanded', 'will be expand'], 'will be + pp.', 'will be + pp.', 'future'],
    ['construir', 'The suspect ___ everything.', 'El sospechoso lo negó.', 'denied', ['was denying to', 'denied to'], 'deny + object.', 'deny + objeto.', 'deny'],
    ['producir', 'Somebody is cleaning the river.', 'Limpian el río.', 'The river is being cleaned.', null, 'is being cleaned.', 'is being cleaned.', 'continuous', ['Say it in the passive.', 'Dilo en pasiva.']],
    ['producir', 'They have cancelled the festival.', 'Cancelaron el festival.', 'The festival has been cancelled.', null, 'has been cancelled.', 'has been cancelled.', 'perfect', ['Say it in the passive.', 'Dilo en pasiva.']],
  ] },
  lines: [['A new bridge is being built.', 'Construyen un puente nuevo.', '«being built» en dos golpes.'], ['It has been promised for years.', 'Lo prometen hace años.', '«been» débil «bin».'], ['Several trees have been cut down.', 'Talaron varios árboles.', '«have been» suena «av-bin».'], ['The company denies everything.', 'La empresa niega todo.', 'denies: acento en «nies».'], ['It will be opened in June.', 'Se abrirá en junio.', '«will be»: «wil-bi».']],
  talk: 'Un reportero te cuenta noticias de su ciudad',
  mission: { title: 'Da el noticiero', intro: 'Un minuto de noticias de tu ciudad en pasiva. Grábate.', steps: ['…is being…', '…has been…', '…will be…', 'Neighbours claim…'], checks: ['Distinguí been y being', 'Usé tres tiempos', 'Usé un verbo de reporte', 'Sin errores de participio'] },
})

export const CAUSE_EFFECT = topicActivities(29, {
  card: { title: 'Causa y consecuencia', blocks: [
    { title: 'Qué va después', table: [['Expresión', 'Seguida de'], ['because', 'frase con verbo'], ['because of / due to', 'sustantivo'], ['so', 'frase (consecuencia)'], ['as a result / therefore', 'frase nueva']] },
    { title: 'Ejemplos', examples: ['It failed because the disk was full.', 'It failed due to a full disk.', 'The disk was full. As a result, it failed.'] },
    { title: 'Verbos', examples: ['cause', 'lead to', 'result in'] },
  ] },
  listen: { title: '¿Causa o efecto?', pairs: [
    ['because of rain', 'because it rained', 'sustantivo o frase.'], ['It led to errors.', 'It led two errors.', 'to: provocó.'], ['as a result', 'as a rule', 'result: consecuencia. rule: por regla.'],
    ['due to noise', 'due tonight', 'due to: debido a.'], ['so we stopped', 'so we shopped', 'stopped /st/; shopped /ʃ/.'], ['The effect was big.', 'The affect was big.', 'Suenan casi igual; effect es el sustantivo.'],
  ] },
  first: { title: 'Arma la explicación', titulo: 'Build: Explain the failure', mecanica: 'ordena', mision: ['Explain it to the client.', 'Explícaselo al cliente.'], rows: [
    piece('reconocer', 'Falló por un corte de luz.', 'It failed because of a power cut', ['It failed', 'because of', 'a power cut', 'because'], 'because of + noun.', 'because of + sustantivo.', 'because-of', 'because'),
    piece('reconocer', 'Falló porque se fue la luz.', 'It failed because the power went out', ['It failed', 'because', 'the power', 'went out', 'because of'], 'because + clause.', 'because + frase.', 'because', 'because of'),
    piece('construir', 'Como resultado, perdimos datos.', 'As a result we lost data', ['As a result', 'we', 'lost', 'data'], 'As a result.', 'As a result.', 'result'),
    piece('construir', 'Esto provocó retrasos.', 'This led to delays', ['This', 'led to', 'delays', 'led'], 'lead to.', 'lead to.', 'lead-to', 'led'),
    piece('producir', 'Debido a un error, los usuarios no podían entrar.', 'Due to an error, users couldn’t log in.', null, 'due to + noun.', 'due to + sustantivo.', 'due-to'),
    piece('producir', 'Por lo tanto, vamos a añadir copias.', 'Therefore, we are going to add backups.', null, 'Therefore.', 'Therefore.', 'therefore'),
  ] },
  practice: { title: 'Elige', rows: [
    ['The class was cancelled ___ the strike.', 'due to', ['because', 'so'], 'Antes de sustantivo.'], ['The server was full, ___ it stopped.', 'so', ['because', 'due to'], 'Consecuencia.'], ['___ the server was full, it stopped.', 'Because', ['Because of', 'So'], 'Antes de frase.'], ['The update resulted ___ errors.', 'in', ['to', 'of'], 'result in.'],
    ['Stress can lead ___ mistakes.', 'to', ['in', 'at'], 'lead to.'], ['We had no backup. ___, we lost the data.', 'Therefore', ['Because', 'Due to'], 'Frase nueva.'], ['The delay was caused ___ a bug.', 'by', ['for', 'of'], 'caused by.'], ['___ of the noise, we moved.', 'Because', ['Due', 'As'], 'Because of.'],
  ] },
  second: { title: 'Las puertas del cliente', titulo: 'Doors: Client questions', mecanica: 'puertas', mision: ['Answer the client clearly.', 'Responde claro al cliente.'], rows: [
    ['reconocer', 'Why couldn’t we log in?', '¿Por qué no entrábamos?', 'Because the server was down.', ['Because of the server was down.'], 'because + clause.', 'because + frase.', 'because'],
    ['reconocer', 'Was it our fault?', '¿Fue culpa nuestra?', 'No, it was due to a bug.', ['No, it was due a bug.'], 'due to.', 'due to.', 'due-to'],
    ['construir', 'What happened to the orders?', '¿Y los pedidos?', 'The bug led to duplicated orders.', ['The bug led in duplicated orders.'], 'lead to.', 'lead to.', 'lead-to'],
    ['construir', 'Did you lose information?', '¿Perdieron datos?', 'No, because of the daily backup.', ['No, because the daily backup.'], 'because of + noun.', 'because of + sustantivo.', 'because-of'],
    ['producir', 'What will you change?', '¿Qué cambiarán?', 'We will add alerts so that it doesn’t happen again.', null, 'so that.', 'so that.', 'so-that', ['Use "so that".', 'Usa «so that».']],
    ['producir', 'Summarise it for my boss.', 'Resúmelo.', 'The disk was full. As a result, the system stopped.', null, 'As a result.', 'As a result.', 'result', ['Use "as a result".', 'Usa «as a result».']],
  ] },
  lines: [['It was due to a small bug.', 'Fue por un fallo pequeño.', '«due to» suena «diú-tu».'], ['As a result, some data was lost.', 'Como resultado, se perdieron datos.', 'Pausa tras «result».'], ['Because of that, we were late.', 'Por eso llegamos tarde.', '«because of» unido.'], ['Therefore, we’ve added a backup.', 'Por eso añadimos una copia.', 'therefore con /ð/.'], ['This led to several complaints.', 'Esto generó quejas.', '«led to»: la «d» se frena.']],
  talk: 'Explícale a un cliente por qué falló el sistema',
  mission: { title: 'Explica un fallo', intro: 'Un minuto para alguien que no es técnico: qué falló, por qué y qué harás. Grábate.', steps: ['The problem was caused by…', 'As a result…', 'Because of…', 'So that…'], checks: ['because con frase', 'because of con sustantivo', 'Hice pausas', 'Sin tecnicismos'] },
})

export const IDIOMS = topicActivities(30, {
  card: { title: 'Phrasal verbs e idioms', blocks: [
    { title: 'Para ponerse al día', table: [['Expresión', 'Significa'], ['get along with', 'llevarse bien'], ['lose touch', 'perder el contacto'], ['catch up', 'ponerse al día'], ['be in over my head', 'estar desbordado'], ['once in a blue moon', 'muy de vez en cuando']] },
    { title: 'Cómo usarlos', body: 'Pocos y bien puestos. No se traducen palabra por palabra.', examples: ['We lost touch after school.', 'Work has been a piece of cake.'] },
  ] },
  listen: { title: '¿Cuál oíste?', pairs: [
    ['We lost touch.', 'We lost the match.', 'touch: contacto.'], ['Let’s catch up.', 'Let’s catch a cab.', 'catch up: ponernos al día.'], ['I get along with him.', 'I get a long one.', 'along with: me llevo con.'],
    ['a piece of cake', 'a piece of cable', 'cake: pan comido.'], ['I ran into Ana.', 'I ran to Ana.', 'ran into: me la encontré.'], ['It’s up to you.', 'It’s up too soon.', 'up to you: tú decides.'],
  ] },
  first: { title: 'El chat del reencuentro', titulo: 'Chat: Long time no see', mecanica: 'chat', mision: ['An old friend writes. Reply naturally.', 'Un viejo amigo escribe.'], rows: [
    ['reconocer', 'Long time no see!', '¡Tiempo sin verte!', 'I know! We should catch up.', ['I know! We should catch on.'], 'catch up.', 'catch up.', 'catch-up'],
    ['reconocer', 'Do you still see Carlos?', '¿Ves a Carlos?', 'No, we lost touch.', ['No, we lost the touch of.'], 'lose touch.', 'lose touch.', 'lose-touch'],
    ['construir', 'How’s the new job?', '¿Y el trabajo?', 'At first I was in over my head.', ['At first I was over in my head.'], 'in over my head.', 'in over my head.', 'idiom'],
    ['construir', 'And your boss?', '¿Y el jefe?', 'We get along really well.', ['We get along really good with.'], 'get along well.', 'get along well.', 'get-along'],
    ['producir', 'Guess who I saw!', '¡Adivina a quién vi!', 'Don’t tell me you ran into our teacher!', null, 'run into: meet by chance.', 'run into: encontrarse.', 'run-into', ['Guess with "run into".', 'Adivina con «run into».']],
    ['producir', 'Do you go out much?', '¿Sales mucho?', 'Only once in a blue moon.', null, 'very rarely.', 'muy rara vez.', 'idiom', ['Use the moon idiom.', 'Usa la frase de la luna.']],
  ] },
  practice: { title: 'Completa', rows: [
    ['We need to catch ___ soon.', 'up', ['on to', 'out'], 'catch up.'], ['I get ___ with my students.', 'along', ['away', 'over'], 'get along.'], ['I ran ___ an old friend.', 'into', ['onto', 'out of'], 'run into.'], ['The exam was a piece of ___.', 'cake', ['bread', 'pie crust'], 'Muy fácil.'],
    ['We lost ___ years ago.', 'touch', ['contacting', 'hand'], 'lose touch.'], ['She takes ___ her mother.', 'after', ['for', 'of'], 'take after: parecerse.'], ['It’s ___ to you.', 'up', ['on', 'off'], 'up to you.'], ['I’m looking forward ___ seeing you.', 'to', ['for', 'at'], 'look forward to + -ing.'],
  ] },
  second: { title: 'El café del pasado', titulo: 'Counter: Five years later', mecanica: 'mostrador', mision: ['Catch up over coffee.', 'Pónganse al día.'], rows: [
    ['reconocer', 'What have you been up to?', '¿En qué andas?', 'Working and studying, the usual.', ['I am up to the ceiling.'], 'be up to: doing.', 'be up to: andar en.', 'up-to'],
    ['reconocer', 'Is studying hard?', '¿Es duro estudiar?', 'Some subjects are a piece of cake.', ['Some subjects are a cake piece of.'], 'a piece of cake.', 'a piece of cake.', 'idiom'],
    ['construir', 'Did you give up football?', '¿Dejaste el fútbol?', 'Yes, I had to cut down on things.', ['Yes, I had to cut down things on.'], 'cut down on.', 'cut down on.', 'cut-down'],
    ['construir', 'Who do you look like now?', '¿A quién sales?', 'I take after my father.', ['I take my father after.'], 'take after stays together.', 'take after no se separa.', 'take-after'],
    ['producir', 'Are you still in touch with anyone?', '¿Hablas con alguien?', 'I keep in touch with two classmates.', null, 'keep in touch with.', 'keep in touch with.', 'keep-touch', ['Answer about you.', 'Responde sobre ti.']],
    ['producir', 'Shall we meet again?', '¿Repetimos?', 'Sure, I’m looking forward to it.', null, 'look forward to.', 'look forward to.', 'forward', ['Say you are keen.', 'Di que te anima.']],
  ] },
  lines: [['We should catch up sometime.', 'Deberíamos ponernos al día.', '«catch up»: «káchap».'], ['I ran into her at the station.', 'Me la encontré en la estación.', '«ran into»: «ránintu».'], ['It was a piece of cake.', 'Fue pan comido.', '«piece of» suena «písav».'], ['Let’s keep in touch.', 'Sigamos en contacto.', '«keep in» se une.'], ['I was in over my head.', 'Estaba desbordado.', 'Cuatro palabras en un bloque.']],
  talk: 'Reencuentro con un viejo amigo',
  mission: { title: 'Ponte al día', intro: 'Cuenta en un minuto cómo han sido estos años, con cinco expresiones. Grábate.', steps: ['I’ve been…', 'I ran into…', 'I get along with…', 'We lost touch…', 'Let’s…'], checks: ['Usé cinco expresiones', 'No forcé ninguna', 'Las dije de corrido', 'Se entendió la historia'] },
})
