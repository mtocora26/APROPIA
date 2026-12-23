// At the shops (Elementary 1). Five games; every question has a `nivel`:
// 1 = more support (pictures, fewer options, hint phrases), 2 = less support.
// Game ids: envases, precios, some-any, ordena-peticion, tendero.

const id = (game, n) => `${game}-${String(n + 1).padStart(3, '0')}`

// ---- 1. ¿Qué es? (containers) ---------------------------------------------------------
const CONTAINERS = ['bottle', 'carton', 'can', 'packet', 'loaf', 'jar']

/** [Aplika icon, answer, explanation] */
const CONTAINER_PICTURES = [
  ['bottle', 'bottle', 'bottle: a bottle of water, a bottle of juice.'],
  ['milk', 'carton', 'carton: a carton of milk, a carton of juice.'],
  ['soda', 'can', 'can: a can of cola, a can of tuna.'],
  ['packet', 'packet', 'packet: a packet of biscuits, a packet of rice.'],
  ['bread', 'loaf', 'loaf: a loaf of bread.'],
  ['jar', 'jar', 'jar: a jar of jam, a jar of honey.'],
]

/** [sentence, answer, two wrong options, explanation] */
const CONTAINER_SENTENCES = [
  ['I’d like a ___ of bread, please.', 'loaf', ['can', 'bottle'], 'Bread comes in a loaf.'],
  ['We need a ___ of jam.', 'jar', ['loaf', 'carton'], 'Jam comes in a jar.'],
  ['She buys a ___ of biscuits.', 'packet', ['bottle', 'jar'], 'Biscuits come in a packet.'],
  ['He has a ___ of tuna for lunch.', 'can', ['loaf', 'carton'], 'Tuna comes in a can.'],
  ['Can I have a ___ of milk?', 'carton', ['jar', 'loaf'], 'Milk comes in a carton.'],
  ['I drink a ___ of water every day.', 'bottle', ['loaf', 'jar'], 'Water comes in a bottle.'],
  ['They buy a ___ of rice.', 'packet', ['can', 'bottle'], 'Rice comes in a packet.'],
  ['We eat a ___ of honey with bread.', 'jar', ['loaf', 'bottle'], 'Honey comes in a jar.'],
]

export const ENVASES = [
  ...CONTAINER_PICTURES.map(([picture, answer, explicacion], i) => ({
    id: id('g7-n1', i), juego: 'envases', nivel: 1, imagen: picture, enunciado: 'What is it?', opciones: CONTAINERS, respuesta: answer, etiqueta: 'envases', explicacion,
  })),
  ...CONTAINER_SENTENCES.map(([sentence, answer, wrong, explicacion], i) => ({
    id: id('g7-n2', i), juego: 'envases', nivel: 2, enunciado: sentence, opciones: [answer, ...wrong], respuesta: answer, etiqueta: 'envases', explicacion,
  })),
]

// ---- 2. Cuánto cuesta (prices) --------------------------------------------------------
/** [price, how it is said, three wrong forms] */
const PRICES_1 = [
  ['£1.20', 'one pound twenty', ['one twenty pounds', 'twelve pounds', 'one pound two']],
  ['£2.50', 'two pounds fifty', ['two fifty pounds', 'twenty-five pounds', 'two pound fifty pence']],
  ['£3.00', 'three pounds', ['thirty pounds', 'three pence', 'three pound zero']],
  ['£0.50', 'fifty pence', ['five pence', 'fifty pounds', 'point five pounds']],
  ['£4.30', 'four pounds thirty', ['forty-three pounds', 'four pounds three', 'four thirty pounds']],
  ['£0.20', 'twenty pence', ['two pence', 'twenty pounds', 'twelve pence']],
  ['£5.10', 'five pounds ten', ['fifty-one pounds', 'five pounds one', 'five ten pounds']],
  ['£1.00', 'one pound', ['ten pounds', 'one pence', 'one hundred pounds']],
]
const PRICES_2 = [
  ['£12.99', 'twelve pounds ninety-nine', ['twelve ninety-nine pounds', 'twenty-one pounds ninety-nine', 'twelve pounds nineteen']],
  ['£0.75', 'seventy-five pence', ['seventeen pence', 'seventy-five pounds', 'fifteen pence']],
  ['£8.45', 'eight pounds forty-five', ['eighty-four pounds five', 'eight pounds fifty-four', 'eight forty-five pounds']],
  ['£15.60', 'fifteen pounds sixty', ['fifty pounds sixteen', 'fifteen pounds sixteen', 'fifty-one pounds sixty']],
  ['£2.99', 'two pounds ninety-nine', ['twenty-nine pounds nine', 'two pounds nineteen', 'two ninety-nine pounds']],
  ['£0.15', 'fifteen pence', ['fifty pence', 'fifteen pounds', 'five pence']],
  ['£19.90', 'nineteen pounds ninety', ['ninety pounds nineteen', 'nineteen pounds nine', 'one hundred nine pounds']],
  ['£30.25', 'thirty pounds twenty-five', ['thirteen pounds twenty-five', 'thirty pounds fifteen', 'three pounds twenty-five']],
]

const priceQuestion = (nivel) => ([price, said, wrong], i) => ({
  id: id(`g8-n${nivel}`, i),
  juego: 'precios',
  nivel,
  imagen: 'pound',
  enunciado: price,
  opciones: [said, ...wrong],
  respuesta: said,
  etiqueta: 'precios',
  tambien: ['numeros'],
  explicacion: `${price} se dice «${said}»: £ son pounds y p son pence.`,
})

export const PRECIOS = [...PRICES_1.map(priceQuestion(1)), ...PRICES_2.map(priceQuestion(2))]

// ---- 3. Some, any, much o many --------------------------------------------------------
/** [sentence, answer, options, etiqueta, explanation] */
const QUANTIFIERS_1 = [
  ['I’d like ___ apples, please.', 'some', 'some-any', 'En peticiones y ofertas se usa some.'],
  ['Do you have ___ milk?', 'any', 'some-any', 'En preguntas se usa any.'],
  ['We don’t have ___ bread.', 'any', 'some-any', 'En negativas se usa any.'],
  ['There is ___ cheese in the fridge.', 'some', 'some-any', 'En afirmativas se usa some.'],
  ['Is there ___ juice?', 'any', 'some-any', 'En preguntas se usa any.'],
  ['Can I have ___ water, please?', 'some', 'some-any', 'En peticiones se usa some.'],
  ['I don’t want ___ sugar.', 'any', 'some-any', 'En negativas se usa any.'],
  ['She buys ___ eggs on Saturday.', 'some', 'some-any', 'En afirmativas se usa some.'],
]
const QUANTIFIERS_2 = [
  ['How ___ milk do you need?', 'much', 'much-many', 'Milk no se cuenta: much.'],
  ['How ___ eggs do you want?', 'many', 'much-many', 'Eggs se cuentan: many.'],
  ['We don’t have ___ rice.', 'much', 'much-many', 'Rice no se cuenta: much.'],
  ['There aren’t ___ apples.', 'many', 'much-many', 'Apples se cuentan: many.'],
  ['Is there ___ bread?', 'any', 'some-any', 'En preguntas se usa any.'],
  ['I’d like ___ oranges, please.', 'some', 'some-any', 'En peticiones se usa some.'],
  ['How ___ is it?', 'much', 'much-many', 'Para el precio: How much?'],
  ['She doesn’t buy ___ sweets.', 'many', 'much-many', 'Sweets se cuentan: many.'],
]

const quantifierQuestion = (nivel, options) => ([sentence, answer, etiqueta, explicacion], i) => ({
  id: id(`g9-n${nivel}`, i), juego: 'some-any', nivel, enunciado: sentence, opciones: options, respuesta: answer, etiqueta, explicacion,
})

export const SOME_ANY = [
  ...QUANTIFIERS_1.map(quantifierQuestion(1, ['some', 'any'])),
  ...QUANTIFIERS_2.map(quantifierQuestion(2, ['some', 'any', 'much', 'many'])),
]

// ---- 4. Ordena la petición ------------------------------------------------------------
/** [sentence, extra token that does not belong, explanation] */
const REQUESTS_1 = [
  ['Can I have a loaf of bread, please?', 'has', 'Después de Can I va el verbo sin s: have.'],
  ['Do you have any milk?', 'does', 'Con you se usa do.'],
  ['How much is the cheese?', 'many', 'El queso no se cuenta: much.'],
  ['Can I have some water, please?', 'any', 'En peticiones se usa some.'],
  ['Do you have a jar of jam?', 'does', 'Con you se usa do.'],
  ['How many eggs do you want?', 'much', 'Eggs se cuentan: many.'],
  ['I’d like a packet of rice, please', 'want', 'Para pedir de forma amable: I’d like.'],
  ['Is there a shop near here?', 'are', 'Con a shop (uno) se usa is there.'],
]
const REQUESTS_2 = [
  ['Could I have two cartons of orange juice, please?', 'any', 'En peticiones se usa some o un número, no any.'],
  ['Do you have any cans of tomatoes?', 'does', 'Con you se usa do.'],
  ['How much is a loaf of brown bread?', 'many', 'Para el precio: How much.'],
  ['Does the shop sell jars of honey?', 'sells', 'Después de does el verbo va sin s.'],
  ['How many bottles of water do you need?', 'much', 'Bottles se cuentan: many.'],
  ['Can I pay by card, please?', 'pays', 'Después de Can I va el verbo sin s.'],
  ['Would you like a bag?', 'do', 'La oferta amable usa Would you like.'],
  ['Excuse me, where is the bread?', 'are', 'Bread no se cuenta: is.'],
]

const requestQuestion = (nivel) => ([sentence, extra, explicacion], i) => ({
  id: id(`g10-n${nivel}`, i),
  juego: 'ordena-peticion',
  nivel,
  enunciado: 'Ordena las fichas. Sobra una.',
  opciones: [...sentence.split(' '), extra],
  respuesta: sentence,
  etiqueta: 'requests',
  tambien: ['orden'],
  explicacion,
})

export const ORDENA_PETICION = [...REQUESTS_1.map(requestQuestion(1)), ...REQUESTS_2.map(requestQuestion(2))]

// ---- 5. Pide en la tienda (the shopkeeper's answer) -----------------------------------
const HINT = 'Frases útiles: Here you are · Anything else? · Sorry, we don’t have any.'

/** [what you hear, right answer, wrong answers, etiquetas, explanation] */
const SHOP_1 = [
  ['Can I have a loaf of bread, please?', 'Here you are.', ['Yes, it is a loaf.', 'No, I don’t like.'], ['requests'], 'Al recibir una petición se entrega con Here you are.'],
  ['Do you have any milk?', 'Yes, we do.', ['Yes, we does.', 'Yes, you do.'], ['requests', 'do-does'], 'Con we se usa do.'],
  ['Do you have any jam?', 'Sorry, we don’t.', ['Sorry, we doesn’t.', 'Sorry, I don’t jam.'], ['requests', 'do-does'], 'Con we se usa don’t.'],
  ['How much is the bread?', 'It’s one pound twenty.', ['They’re one pound twenty.', 'I’m one pound twenty.'], ['requests'], 'Bread es singular: it’s.'],
  ['No, that’s all, thank you.', 'That’s three pounds, please.', ['That’s three pound please you.', 'You are three pounds.'], ['requests'], 'Para cobrar: That’s … , please.'],
  ['Do you want a bag?', 'Yes, please.', ['Yes, I does.', 'Yes, I want bag.'], ['requests', 'do-does'], 'Para aceptar con cortesía: Yes, please.'],
  ['Two cartons of milk, please.', 'Here you are. Anything else?', ['Yes, milk is two.', 'You are welcome two.'], ['requests'], 'El tendero entrega y pregunta: Anything else?'],
  ['Do you have any bread?', 'Yes, we do. How many do you want?', ['Yes, we does. How many you want?', 'Yes, I bread. How many?'], ['requests', 'do-does'], 'Con we se usa do; la pregunta lleva do you.'],
]
const SHOP_2 = [
  ['Do you have any change?', 'Sorry, I don’t.', ['Sorry, I doesn’t.', 'Sorry, no have.', 'Sorry, I not do.'], ['requests', 'do-does'], 'Con I se usa don’t.'],
  ['Can I pay by card?', 'Yes, of course.', ['Yes, you can to.', 'Yes, I pay.', 'Yes, card is OK you.'], ['requests'], 'Respuesta natural a un permiso: Yes, of course.'],
  ['How much are the apples?', 'They’re two pounds a kilo.', ['It’s two pounds a kilo apples.', 'They is two pounds.', 'I’m two pounds.'], ['requests'], 'Apples es plural: they’re.'],
  ['Does the bakery have any brown bread?', 'Yes, it does. It’s on the left.', ['Yes, it do.', 'Yes, it have.', 'Yes, brown bread does.'], ['requests', 'do-does'], 'Con it se usa does.'],
  ['Would you like a bag?', 'No, thanks. I have one.', ['No, I not like.', 'No, thanks. I having one.', 'Not, thank you.'], ['requests'], 'Rechazo amable: No, thanks.'],
  ['I’d like a jar of honey, please.', 'Large or small?', ['You large or small?', 'Is large or small?', 'Large or small you?'], ['requests'], 'El tendero pregunta el tamaño con una opción: Large or small?'],
  ['Do you sell stamps?', 'No, we don’t. Try the post office.', ['No, we doesn’t.', 'No, we not sell.', 'No, we don’t to sell.'], ['requests', 'do-does'], 'Con we se usa don’t.'],
  ['Excuse me, is there a bank near here?', 'Yes, there is. It’s next to the bakery.', ['Yes, there are.', 'Yes, it have.', 'Yes, there does.'], ['requests'], 'A is there se responde Yes, there is.'],
]

const shopQuestion = (nivel, hint) => ([heard, right, wrong, tags, explicacion], i) => ({
  id: id(`g11-n${nivel}`, i),
  juego: 'tendero',
  nivel,
  imagen: 'customer',
  enunciado: heard,
  ...(hint && { apoyo: hint }),
  opciones: [right, ...wrong],
  respuesta: right,
  etiqueta: tags[0],
  ...(tags.length > 1 && { tambien: tags.slice(1) }),
  explicacion,
})

export const TENDERO = [...SHOP_1.map(shopQuestion(1, HINT)), ...SHOP_2.map(shopQuestion(2, null))]

export const SHOPS_ETIQUETAS = {
  envases: 'Envases y cantidades',
  numeros: 'Números',
  precios: 'Leer precios',
  'some-any': 'Some y any',
  'much-many': 'Much y many',
  requests: 'Peticiones y respuestas en la tienda',
  orden: 'Orden de la frase',
  'do-does': 'Do y does',
}
