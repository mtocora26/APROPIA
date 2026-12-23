// Cuestionarios: Past Simple vs Past Perfect, con el formato de la evaluación de la estudiante
// («Lee la situación y selecciona»): 4 opciones y cero escritura. Los quizzes 1 y 2 son las 10
// preguntas del modelo de evaluación; los demás son del mismo estilo para practicar.
// Cada pregunta tiene una pista (already, by the time, after + had en la otra acción) que deja una sola
// respuesta; los distractores son el otro tiempo, un auxiliar equivocado y una forma mal escrita.
const PROMPT = 'Lee la situación y elige: pasado simple o pasado perfecto.'

const q = (id, sentence, answer, others, explanation) => ({
  id,
  type: 'choice',
  prompt: PROMPT,
  sentence,
  options: [answer, ...others],
  answer,
  explanation,
})

const steps = [
  { type: 'text', text: 'Cómo decidir en 2 pasos: 1) Busca la otra acción del pasado. 2) ¿Cuál pasó PRIMERO? Esa lleva had + participio. La que pasó después, o la que está sola, va en pasado simple.' },
  { type: 'tip', text: 'Distractores típicos: has / have (presente perfecto), el presente (leaves) y formas mal escritas (was send, have clean). Descártalos primero.' },
]

const lesson = (id, title, exercises) => ({ id, title, theory: steps, exercises })

export const QUIZ_PAST_SIMPLE_VS_PERFECT = {
  id: 'quiz-past-simple-vs-perfect',
  // Fuera de la cadena de módulos: siempre disponible y se abre desde «Cuestionarios» (ver courseMap.js).
  standalone: true,
  title: 'Cuestionarios: Past Simple vs Past Perfect',
  lessons: [
    lesson('qpp-l1-modelo-1', 'Quiz 1 · modelo de la evaluación (1-5)', [
      q('qpp-1-1', "Laura couldn't open the door because she ___ her keys inside the house.", 'had left', ['left', 'leaves', 'has leave'], 'Primero dejó las llaves (had left); después no pudo abrir la puerta.'),
      q('qpp-1-2', 'After the scientist ___ the experiment, she published the results.', 'had completed', ['completed', 'has completed', 'completes'], 'Terminó el experimento primero (had completed) y después publicó (published).'),
      q('qpp-1-3', 'When Daniel checked his phone, he realized someone ___ him three messages.', 'had sent', ['sent', 'sends', 'was send'], 'Los mensajes llegaron antes de que revisara el teléfono: had sent.'),
      q('qpp-1-4', 'The football match ___ when we finally reached the stadium.', 'had already started', ['started', 'has started', 'was start'], 'already marca que empezó antes de que llegáramos: had already started.'),
      q('qpp-1-5', 'The students ___ the classroom before the principal arrived.', 'had cleaned', ['cleaned', 'have clean', 'cleaning'], 'Limpiaron primero (had cleaned); después llegó el director (arrived).'),
    ]),
    lesson('qpp-l2-modelo-2', 'Quiz 2 · modelo de la evaluación (6-10)', [
      q('qpp-2-1', 'Adriana ___ disappointed because her friends had forgotten her birthday.', 'felt', ['had felt', 'feels', 'has felt'], 'Los amigos se olvidaron primero (had forgotten). Lo que sintió Adriana fue después: felt.'),
      q('qpp-2-2', 'The environmental organization ___ hundreds of trees before the rainy season began.', 'had planted', ['plants', 'has planted', 'planting'], 'Plantó antes de que empezara la lluvia (began): had planted.'),
      q('qpp-2-3', 'By the time the firefighters arrived, the neighbors ___ everyone from the building.', 'had rescued', ['rescued', 'have rescued', 'rescue'], 'By the time = para cuando. Los vecinos rescataron primero: had rescued.'),
      q('qpp-2-4', 'After the engineer had repaired the machine, the workers ___ production.', 'resumed', ['had resumed', 'resume', 'have resumed'], 'Lo que pasó primero ya lleva had (had repaired). Lo siguiente va en pasado simple: resumed.'),
      q('qpp-2-5', 'I ___ the documentary last night, although my brother had recommended it weeks earlier.', 'watched', ['had watched', 'have watched', 'watch'], 'Ojo: lo que pasó primero es la recomendación (had recommended). Ver el documental fue después: watched.'),
    ]),
    lesson('qpp-l3-casa-escuela', 'Quiz 3 · casa y colegio', [
      q('qpp-3-1', 'By the time the bell rang, the students ___ the exam.', 'had finished', ['finished', 'has finished', 'finishing'], 'By the time + pasado simple (rang): lo anterior va en had finished.'),
      q('qpp-3-2', 'Maria ___ the cake after she had bought all the ingredients.', 'made', ['had made', 'makes', 'has made'], 'Comprar fue primero (had bought). Hacer el pastel fue después: made.'),
      q('qpp-3-3', 'The dog ___ all the food by the time we got home.', 'had eaten', ['ate', 'has eaten', 'eating'], 'By the time we got home: el perro comió antes, así que had eaten.'),
      q('qpp-3-4', 'Yesterday my sister ___ her homework in the library.', 'did', ['had done', 'does', 'has did'], 'Yesterday y una sola acción: pasado simple, did.'),
      q('qpp-3-5', 'Tom ___ the movie because he had seen it twice before.', "didn't watch", ["hadn't watched", "doesn't watch", "hasn't watched"], 'Ya la había visto dos veces (had seen). Lo que pasó después, no verla: didn\'t watch.'),
      q('qpp-3-6', 'The teacher ___ the test after she had collected all the papers.', 'graded', ['had graded', 'grades', 'has graded'], 'Recoger los papeles fue primero (had collected). Calificar fue después: graded.'),
      q('qpp-3-7', 'I looked for my notebook, but someone ___ it from my desk before I arrived.', 'had taken', ['took', 'takes', 'has took'], 'Se lo llevaron antes de que yo llegara (arrived): had taken.'),
      q('qpp-3-8', 'Last Friday, we ___ a surprise party for our teacher.', 'organized', ['had organized', 'organize', 'have organized'], 'Last Friday: un momento puntual del pasado, pasado simple.'),
    ]),
    lesson('qpp-l4-trabajo-viajes', 'Quiz 4 · trabajo y viajes', [
      q('qpp-4-1', 'The employees ___ the report already when the manager arrived.', 'had finished', ['finished', 'finish', 'has finished'], 'already + when arrived: terminaron antes, por eso had finished.'),
      q('qpp-4-2', 'After the plane had landed, the passengers ___ their phones.', 'turned on', ['had turned on', 'turn on', 'has turned on'], 'Aterrizar fue primero (had landed). Encender los teléfonos fue después: turned on.'),
      q('qpp-4-3', 'We ___ the museum yesterday afternoon.', 'visited', ['had visited', 'visit', 'have visit'], 'Yesterday afternoon: pasado simple.'),
      q('qpp-4-4', 'By the time we reached the hotel, the receptionist ___ our room to someone else.', 'had given', ['gave', 'gives', 'has given'], 'By the time we reached: darle el cuarto a otro fue antes, had given.'),
      q('qpp-4-5', 'Carlos ___ nervous at the interview because he had never spoken English with a stranger.', 'felt', ['had felt', 'feels', 'has felt'], 'Nunca había hablado antes (had never spoken). Sentirse nervioso fue después: felt.'),
      q('qpp-4-6', 'She ___ all her bags already when the taxi came.', 'had packed', ['packed', 'packs', 'has packed'], 'already + when the taxi came: empacó antes, had packed.'),
      q('qpp-4-7', 'The company ___ a new office last month.', 'opened', ['had opened', 'opens', 'has opened'], 'Last month: pasado simple, opened.'),
      q('qpp-4-8', 'The train ___ before I got to the platform, so I took the next one.', 'had left', ['left', 'leaves', 'has left'], 'Se fue antes de que yo llegara al andén: had left.'),
    ]),
    lesson('qpp-l5-mezcla', 'Quiz 5 · mezcla', [
      q('qpp-5-1', 'Last night I ___ a strange noise in the kitchen.', 'heard', ['had heard', 'hear', 'have heard'], 'Last night: pasado simple, heard.'),
      q('qpp-5-2', 'When I opened the fridge, I saw that someone ___ the milk.', 'had drunk', ['drank', 'drinks', 'has drunk'], 'Se la tomaron antes de que yo abriera la nevera: had drunk.'),
      q('qpp-5-3', 'After she had finished dinner, Ana ___ a walk.', 'took', ['had taken', 'takes', 'has taken'], 'Terminar la cena fue primero (had finished). Caminar fue después: took.'),
      q('qpp-5-4', 'Before that day, I ___ never seen the sea.', 'had', ['have', 'did', 'was'], 'Before that day (en el pasado) + never seen: had never seen.'),
      q('qpp-5-5', 'The concert ___ already finished when we arrived.', 'had', ['has', 'did', 'was'], 'already + when we arrived: had already finished.'),
      q('qpp-5-6', 'My grandfather ___ a small shop in 1990.', 'opened', ['had opened', 'opens', 'has opened'], 'in 1990: una fecha concreta del pasado, pasado simple.'),
      q('qpp-5-7', 'She ___ angry because her brother had broken her phone.', 'was', ['had been', 'is', 'has been'], 'El hermano rompió el celular primero (had broken). Ella se enojó después: was.'),
      q('qpp-5-8', 'Tim ___ the door, and then he walked in.', 'opened', ['had opened', 'opens', 'has opened'], 'and then = una acción detrás de otra, en orden: pasado simple.'),
    ]),
    lesson('qpp-l6-ciudad-salud', 'Quiz 6 · ciudad y salud', [
      q('qpp-6-1', 'The doctor ___ the patient after she had read the test results.', 'examined', ['had examined', 'examines', 'has examined'], 'Leer los resultados fue primero (had read). Examinar al paciente fue después: examined.'),
      q('qpp-6-2', 'When I arrived at the pharmacy, it ___ already closed.', 'had', ['has', 'did', 'is'], 'already + when I arrived: cerró antes, had already closed.'),
      q('qpp-6-3', 'Yesterday the nurse ___ three patients.', 'helped', ['had helped', 'helps', 'has helped'], 'Yesterday y una sola acción: pasado simple, helped.'),
      q('qpp-6-4', 'By the time the ambulance came, the man ___ consciousness.', 'had lost', ['lost', 'loses', 'has lost'], 'By the time the ambulance came: perdió el conocimiento antes, had lost.'),
      q('qpp-6-5', 'Julia ___ a headache because she had slept only two hours.', 'had', ['had had', 'have', 'having'], 'Dormir poco fue primero (had slept). Tener dolor de cabeza fue después: had (pasado simple de have).'),
      q('qpp-6-6', 'After the mayor ___ the speech, everyone clapped.', 'had given', ['gave', 'gives', 'has given'], 'Dar el discurso pasó primero, y después aplaudieron (clapped): had given.'),
      q('qpp-6-7', 'The bakery ___ already run out of bread when we got there.', 'had', ['has', 'did', 'was'], 'already + when we got there: el pan se acabó antes, had already run out.'),
      q('qpp-6-8', 'Last Sunday my parents ___ a walk in the park.', 'took', ['had taken', 'take', 'have took'], 'Last Sunday: pasado simple, took.'),
    ]),
    lesson('qpp-l7-deporte-tecnologia', 'Quiz 7 · deporte y tecnología', [
      q('qpp-7-1', 'The referee ___ the match after the storm had started.', 'stopped', ['had stopped', 'stops', 'has stopped'], 'La tormenta empezó primero (had started). Parar el partido fue después: stopped.'),
      q('qpp-7-2', 'By the time I downloaded the file, the website ___ the link.', 'had removed', ['removed', 'removes', 'has removed'], 'By the time I downloaded: quitaron el enlace antes, had removed.'),
      q('qpp-7-3', 'Yesterday our team ___ the final.', 'won', ['had won', 'wins', 'has win'], 'Yesterday: pasado simple, won.'),
      q('qpp-7-4', "My phone ___ off when I tried to call you, because I hadn't charged it.", 'turned', ['had turned', 'turns', 'has turned'], 'No lo cargué primero (hadn\'t charged). Apagarse fue después: turned off.'),
      q('qpp-7-5', 'After Leo had installed the app, he ___ his account.', 'created', ['had created', 'creates', 'has created'], 'Instalar fue primero (had installed). Crear la cuenta fue después: created.'),
      q('qpp-7-6', 'The players ___ already left the field when the fans came in.', 'had', ['has', 'did', 'were'], 'already + when the fans came in: se fueron antes, had already left.'),
      q('qpp-7-7', 'Before the final, the team ___ never lost a game.', 'had', ['have', 'did', 'was'], 'Before the final (pasado) + never lost: had never lost.'),
      q('qpp-7-8', 'Last night I ___ a video about robots.', 'watched', ['had watched', 'watch', 'have watched'], 'Last night: pasado simple, watched.'),
    ]),
    lesson('qpp-l8-historias', 'Quiz 8 · historias', [
      q('qpp-8-1', 'When the police arrived, the thief ___ already escaped.', 'had', ['has', 'did', 'was'], 'already + when the police arrived: escapó antes, had already escaped.'),
      q('qpp-8-2', 'We ___ at the café at six, and then we went to the cinema.', 'met', ['had met', 'meet', 'have met'], 'and then: una acción detrás de otra, en orden. Pasado simple: met.'),
      q('qpp-8-3', 'Rosa ___ tired because she had worked all night.', 'felt', ['had felt', 'feels', 'has felt'], 'Trabajar toda la noche fue primero (had worked). Sentirse cansada fue después: felt.'),
      q('qpp-8-4', 'By the time the movie ended, half of the audience ___ asleep.', 'had fallen', ['fell', 'falls', 'has fallen'], 'By the time the movie ended: se durmieron antes del final, had fallen.'),
      q('qpp-8-5', 'The kids ___ the cookies after their mom had gone out.', 'ate', ['had eaten', 'eat', 'have eaten'], 'La mamá salió primero (had gone out). Comerse las galletas fue después: ate.'),
      q('qpp-8-6', 'Yesterday I ___ my old friend at the supermarket.', 'saw', ['had seen', 'see', 'have saw'], 'Yesterday: pasado simple, saw.'),
      q('qpp-8-7', 'My uncle ___ never traveled by plane before that trip.', 'had', ['has', 'did', 'was'], 'before that trip (pasado) + never traveled: had never traveled.'),
      q('qpp-8-8', 'The waiter ___ the table after the guests had left.', 'cleaned', ['had cleaned', 'cleans', 'has cleaned'], 'Los invitados se fueron primero (had left). Limpiar fue después: cleaned.'),
    ]),
  ],
  // Repaso del módulo: preguntas distintas a las de los quizzes, también de elegir.
  reviewExercises: [
    { ...q('qpp-r1', 'The bus ___ already left when I got to the stop.', 'had', ['has', 'did', 'was'], 'already + when I got: el bus se fue antes, had already left.'), from: 'qpp-l1-modelo-1' },
    { ...q('qpp-r2', 'Last summer we ___ to Cartagena.', 'went', ['had gone', 'go', 'have went'], 'Last summer: pasado simple, went.'), from: 'qpp-l2-modelo-2' },
    { ...q('qpp-r3', 'After the kids had washed their hands, they ___ lunch.', 'ate', ['had eaten', 'eat', 'has eaten'], 'Lavarse las manos fue primero (had washed). Almorzar fue después: ate.'), from: 'qpp-l3-casa-escuela' },
    { ...q('qpp-r4', 'By the time I called, she ___ the airport.', 'had left', ['left', 'leaves', 'has left'], 'By the time I called: ella salió antes, had left.'), from: 'qpp-l4-trabajo-viajes' },
    { ...q('qpp-r5', 'Yesterday Lucia ___ a letter to her friend.', 'wrote', ['had written', 'writes', 'has wrote'], 'Yesterday: pasado simple, wrote.'), from: 'qpp-l5-mezcla' },
    { ...q('qpp-r6', 'The patient ___ better after he had taken the medicine.', 'felt', ['had felt', 'feels', 'has felt'], 'Tomar la medicina fue primero (had taken). Sentirse mejor fue después: felt.'), from: 'qpp-l6-ciudad-salud' },
    { ...q('qpp-r7', 'By the time the game started, the fans ___ the stadium.', 'had filled', ['filled', 'fill', 'has filled'], 'By the time the game started: llenaron el estadio antes, had filled.'), from: 'qpp-l7-deporte-tecnologia' },
    { ...q('qpp-r8', 'Last night the wind ___ the window.', 'broke', ['had broken', 'breaks', 'has broke'], 'Last night: pasado simple, broke.'), from: 'qpp-l8-historias' },
  ],
}
