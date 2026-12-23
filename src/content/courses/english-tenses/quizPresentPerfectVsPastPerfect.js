// Cuestionarios: Present Perfect vs Past Perfect, con el formato de su evaluación (4 opciones, cero
// escritura). Muchas preguntas van en PAREJAS: la misma situación una vez desde AHORA (have/has) y otra
// contada en el pasado (had), para ver que lo único que decide es el punto de vista.
// Cada pregunta tiene una pista que deja una sola respuesta; los distractores son el otro auxiliar,
// el presente y una forma mal escrita.
const PROMPT = 'Lee la situación y elige: ¿Present Perfect (ahora) o Past Perfect (antes de otro momento pasado)?'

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
  { type: 'text', text: 'Cómo decidir en 2 pasos: 1) ¿La situación se mira desde AHORA (is, can\'t, today, still, so far)? Entonces have/has. 2) ¿Es una historia en pasado (was, couldn\'t, when + pasado simple, by the time)? Lo que pasó antes va con had.' },
  { type: 'tip', text: 'Descarta primero lo que no encaja: el presente (loses) y las formas mal escritas (was lose). Después elige entre have/has y had.' },
]

const lesson = (id, title, exercises) => ({ id, title, theory: steps, exercises })

export const QUIZ_PRESENT_PERFECT_VS_PAST_PERFECT = {
  id: 'quiz-present-perfect-vs-past-perfect',
  title: 'Cuestionarios: Present Perfect vs Past Perfect',
  // Fuera de la cadena de módulos: siempre disponible y se abre desde «Cuestionarios» (ver courseMap.js).
  standalone: true,
  lessons: [
    lesson('qpv-l1-ahora-o-antes', 'Quiz 1 · ahora o antes (parejas)', [
      q('qpv-1-1', "Sofia can't enter the house because she ___ her keys.", 'has lost', ['had lost', 'loses', 'was lose'], "Can't enter (ahora): el resultado está en el presente → has lost."),
      q('qpv-1-2', "Sofia couldn't enter the house because she ___ her keys.", 'had lost', ['has lost', 'loses', 'was lose'], "Couldn't enter (pasado): perder las llaves fue antes → had lost."),
      q('qpv-1-3', 'I ___ never eaten sushi, so today I want to try it.', 'have', ['had', 'did', 'was'], 'Today I want (ahora): hablas desde el presente → have never eaten.'),
      q('qpv-1-4', 'Before that trip, I ___ never eaten sushi.', 'had', ['have', 'did', 'was'], 'Before that trip (momento pasado): hasta ese momento → had never eaten.'),
      q('qpv-1-5', 'The match ___ already started, and we are watching it now.', 'has', ['had', 'have', 'did'], 'We are watching it now: desde ahora → has already started.'),
      q('qpv-1-6', 'The match ___ already started when we got to the stadium.', 'had', ['has', 'have', 'did'], 'when we got (pasado simple): empezó antes de llegar → had already started.'),
      q('qpv-1-7', 'Carlos is tired because he ___ all day.', 'has worked', ['had worked', 'works', 'was work'], 'Is tired (ahora): hablas desde el presente → has worked.'),
      q('qpv-1-8', 'Carlos was tired because he ___ all day.', 'had worked', ['has worked', 'works', 'was work'], 'Was tired (pasado): trabajar fue antes de estar cansado → had worked.'),
    ]),
    lesson('qpv-l2-palabras-pista', 'Quiz 2 · palabras pista', [
      q('qpv-2-1', '___ you ever visited Cartagena?', 'Have', ['Had', 'Did', 'Has'], 'ever + you: experiencia de tu vida hasta hoy → Have you ever visited...?'),
      q('qpv-2-2', 'She said she ___ never visited Cartagena before.', 'had', ['has', 'have', 'did'], 'She said (pasado): hasta ese momento → had never visited.'),
      q('qpv-2-3', 'They ___ lived here since 2019, and they still love it.', 'have', ['had', 'has', 'did'], 'since 2019 y still love it: siguen viviendo aquí → have lived.'),
      q('qpv-2-4', 'They ___ lived there for two years when the company closed.', 'had', ['has', 'have', 'was'], 'when the company closed (pasado simple): los dos años vienen antes → had lived.'),
      q('qpv-2-5', "I ___ just finished my homework, so I'm free now.", 'have', ['had', 'did', 'was'], "So I'm free now: desde ahora → have just finished."),
      q('qpv-2-6', 'I ___ just finished my homework when my mom called me.', 'had', ['have', 'has', 'did'], 'when my mom called (pasado simple): terminé justo antes → had just finished.'),
      q('qpv-2-7', "He ___ not arrived yet. Let's wait a little.", 'has', ['had', 'have', 'did'], "Let's wait (ahora): desde el presente → has not arrived yet."),
      q('qpv-2-8', 'He ___ not arrived yet when the meeting started.', 'had', ['has', 'have', 'did'], 'when the meeting started (pasado simple): en ese momento aún no había llegado → had not arrived.'),
    ]),
    lesson('qpv-l3-situaciones', 'Quiz 3 · situaciones', [
      q('qpv-3-1', 'When Laura got to the office, her boss ___ already.', 'had left', ['has left', 'leaves', 'was leave'], 'When Laura got (pasado simple): él se fue antes → had left.'),
      q('qpv-3-2', 'Laura is looking for her boss. He ___ already.', 'has left', ['had left', 'leaves', 'was leave'], 'Is looking (ahora): el resultado vale ahora → has left.'),
      q('qpv-3-3', 'After the team ___ the project, they celebrated.', 'had finished', ['has finished', 'finishes', 'was finish'], 'After + celebrated (pasado simple): terminar fue antes → had finished.'),
      q('qpv-3-4', 'The team ___ the project this month, so now they can rest.', 'has finished', ['had finished', 'finishes', 'was finish'], 'This month y now: desde ahora → has finished.'),
      q('qpv-3-5', 'My grandmother ___ in this house all her life, and she still cooks here every day.', 'has lived', ['had lived', 'lives', 'was live'], 'Still cooks here every day: sigue siendo cierto hoy → has lived.'),
      q('qpv-3-6', 'The family ___ the house before the storm hit.', 'had left', ['has left', 'leaves', 'was leave'], 'before the storm hit (pasado simple): salieron antes → had left.'),
      q('qpv-3-7', 'So far, the students ___ five chapters.', 'have read', ['had read', 'reads', 'was read'], 'So far: hasta ahora → have read.'),
      q('qpv-3-8', 'By the time the teacher explained the topic, the students ___ it on their own.', 'had learned', ['have learned', 'learn', 'was learn'], 'By the time + explained (pasado simple): lo aprendieron antes → had learned.'),
    ]),
    lesson('qpv-l4-mezcla', 'Quiz 4 · mezcla y trampas', [
      q('qpv-4-1', 'I ___ to Japan twice, and I want to go again.', 'have been', ['had been', 'was been', 'am been'], 'I want (ahora): experiencia hasta hoy → have been.'),
      q('qpv-4-2', 'When I finally arrived in Tokyo, I realized I ___ there before.', 'had been', ['have been', 'was been', 'am been'], 'realized (pasado): estuve antes de ese momento → had been.'),
      q('qpv-4-3', 'Look! Someone ___ my bike!', 'has taken', ['had taken', 'takes', 'was take'], 'Look! (ahora): el resultado se ve ahora → has taken.'),
      q('qpv-4-4', 'When I came back, someone ___ my bike.', 'had taken', ['has taken', 'takes', 'was take'], 'When I came back (pasado simple): se la llevaron antes → had taken.'),
      q('qpv-4-5', "Ana ___ three coffees today, and it's only noon.", 'has drunk', ['had drunk', 'drinks', 'was drink'], "Today y it's only noon: el día no terminó → has drunk."),
      q('qpv-4-6', 'Ana felt sick because she ___ three coffees before noon.', 'had drunk', ['has drunk', 'drinks', 'was drink'], 'felt (pasado): tomarlos fue antes de sentirse mal → had drunk.'),
      q('qpv-4-7', 'Mark ___ his driving test, so he is very happy now.', 'has passed', ['had passed', 'passes', 'was pass'], 'Is very happy now: desde ahora → has passed.'),
      q('qpv-4-8', 'Mark was very happy because he ___ his driving test.', 'had passed', ['has passed', 'passes', 'was pass'], 'Was happy (pasado): aprobar fue antes → had passed.'),
    ]),
  ],
  // Repaso del módulo: preguntas distintas a las de los quizzes, también de elegir.
  reviewExercises: [
    { ...q('qpv-r1', "I ___ already eaten, thanks. I'm not hungry now.", 'have', ['had', 'did', 'was'], "I'm not hungry now: desde ahora → have already eaten."), from: 'qpv-l1-ahora-o-antes' },
    { ...q('qpv-r2', 'The bus ___ already left when we got to the stop.', 'had', ['has', 'have', 'did'], 'when we got (pasado simple): se fue antes → had already left.'), from: 'qpv-l2-palabras-pista' },
    { ...q('qpv-r3', 'The company ___ hired five new people this year.', 'has hired', ['had hired', 'hires', 'was hire'], 'This year (el año sigue): desde ahora → has hired.'), from: 'qpv-l3-situaciones' },
    { ...q('qpv-r4', "She ___ already seen the movie, so she didn't go with us.", 'had seen', ['has seen', 'sees', 'was see'], "didn't go (pasado): verla fue antes → had seen."), from: 'qpv-l4-mezcla' },
  ],
}
