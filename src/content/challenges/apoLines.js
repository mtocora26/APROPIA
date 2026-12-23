// Lo que dice Apo en el Reto, por técnica y por momento. Frases cortas (se leen
// de un vistazo), tono pícaro y directo, sin exclamaciones y sin prometer
// repasos que la plataforma no agenda.
export const APO_LINES = Object.freeze({
  intro: 'En cada pregunta te digo qué técnica de estudio usas. Tú pones el cerebro.',
  confidence: '¿Qué tan seguro estás? Sé honesto, yo no juzgo. Bueno, un poco.',
  hint: 'Pista sí, respuesta no. Primero tú.',
  hurry: 'Rápido, que se acaba. Confía en lo primero que piensas.',
  reading: 'Déjame leer lo que escribiste…',
  building: 'Estoy armando tus preguntas. Unos segundos.',
  // What Apo says on each answer lives in apoVoice.js: it depends on what happened.
  result: {
    all: 'Usaste las cinco técnicas y las manejaste todas. Así se estudia con Apropia.',
    some: 'Cinco técnicas en dos minutos. Mira cuáles te conviene practicar.',
  },
})
