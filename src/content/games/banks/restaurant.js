// Restaurant phrases: a dialogue with a waiter in three scenes. Game "restaurante".
// The bank keeps the scene order; the first option is NOT always the right one (it is shuffled when played).

const SCENES = [
  {
    line: 'Good evening. What would you like?',
    options: ['I’d like the chicken, please', 'I am chicken', 'I like to the chicken'],
    etiqueta: 'restaurante-pedir',
    explicacion: 'Para pedir: I’d like … , please.',
  },
  {
    line: 'Would you like a drink?',
    options: ['Yes, a juice, please', 'Yes, I drink juice always', 'Juice is me'],
    etiqueta: 'restaurante-bebida',
    explicacion: 'Respuesta natural: Yes, a … , please.',
  },
  {
    line: 'Anything else?',
    options: ['No, thanks. How much is it?', 'No, thanks. I am happy', 'Not, thank you very much'],
    etiqueta: 'restaurante-cuenta',
    explicacion: 'Para cerrar y pedir la cuenta: No, thanks. How much is it?',
  },
]

export const RESTAURANTE = SCENES.map((scene, index) => ({
  id: `g6-${String(index + 1).padStart(3, '0')}`,
  juego: 'restaurante',
  imagen: 'waiter',
  enunciado: scene.line,
  opciones: scene.options,
  respuesta: scene.options[0],
  etiqueta: scene.etiqueta,
  explicacion: scene.explicacion,
}))

export const RESTAURANT_ETIQUETAS = {
  'restaurante-pedir': 'Restaurante: pedir la comida',
  'restaurante-bebida': 'Restaurante: responder por la bebida',
  'restaurante-cuenta': 'Restaurante: cerrar y pedir la cuenta',
}
