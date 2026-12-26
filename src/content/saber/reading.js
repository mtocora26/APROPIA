/**
 * Leer con plantilla: las mismas cuatro preguntas para cualquier texto, con una lectura modelo para comparar.
 * Elaboración propia. La modelo no es la única respuesta posible.
 */
export const READING_TEMPLATE = [
 {
  "id": "tema",
  "name": "¿De qué trata?",
  "help": "El tema, en una frase corta.",
  "starter": "Trata de "
 },
 {
  "id": "tesis",
  "name": "¿Qué defiende o muestra el autor?",
  "help": "Su idea principal. En un relato: qué te quiere hacer ver.",
  "starter": "El autor sostiene que "
 },
 {
  "id": "partes",
  "name": "¿Qué hace cada párrafo?",
  "help": "Un verbo por párrafo: presenta, da un ejemplo, contradice, concluye…",
  "starter": "Párrafo 1: "
 },
 {
  "id": "intencion",
  "name": "¿Qué busca en el lector?",
  "help": "Convencer, informar, criticar, conmover… y con qué recurso lo logra.",
  "starter": "Busca que el lector "
 }
]

/** Texto → lectura modelo. `level`: 1 corto, 2 intermedio, 3 exigente. */
export const READING_MODELS = {
 "GEN-LC-CTX-01": {
  "level": 1,
  "tema": "La peatonalización de los centros históricos y su efecto en el comercio.",
  "tesis": "Sacar los carros del centro no perjudica al comercio, aunque los críticos digan lo contrario.",
  "partes": "1: presenta lo que temen los críticos. 2: los contradice con datos de otras ciudades («sin embargo»). 3: acepta algunas objeciones sin abandonar su idea.",
  "intencion": "Convencer con datos y mostrarse justo al reconocer lo que tienen de razón los demás."
 },
 "GEN-LC-CTX-05": {
  "level": 1,
  "tema": "La queja de que los jóvenes ya no leen.",
  "tesis": "El problema no es cuánto leen, sino que no se les enseña a leer de forma crítica.",
  "partes": "Presenta la queja, la pone en duda con un dato de 1950 y cambia la pregunta por otra.",
  "intencion": "Que el lector deje de repetir la queja y mire el problema de fondo."
 },
 "GEN-LC-CTX-09": {
  "level": 1,
  "tema": "El mérito y las condiciones de partida.",
  "tesis": "Confundir el resultado con el mérito oculta la desigualdad con la que cada uno empezó.",
  "partes": "Usa la imagen de una carrera, la aplica a dos estudiantes con el mismo puntaje y saca la conclusión.",
  "intencion": "Que el lector dude antes de juzgar a alguien solo por su resultado. Usa una analogía."
 },
 "TYTLC-CTX-05": {
  "level": 1,
  "tema": "Un profesor que hace oler a sus alumnos un frasco de agua.",
  "tesis": "A veces hay que desconfiar de lo que afirma quien tiene autoridad.",
  "partes": "Presenta el experimento, muestra cómo todos creen oler el perfume y revela que solo era agua.",
  "intencion": "Que el lector se sorprenda y se pregunte cuántas cosas cree solo porque se las dijeron. Lo logra dejando la verdad para la última frase."
 },
 "TYTLC-CTX-07": {
  "level": 1,
  "tema": "Por qué la gente migra a las grandes ciudades.",
  "tesis": "Las ciudades grandes producen más innovación y oportunidades porque la gente interactúa más.",
  "partes": "Un solo párrafo: mala fama de las ciudades, pregunta, respuesta con investigaciones recientes y explicación.",
  "intencion": "Informar y cambiar la mala imagen de las ciudades, apoyándose en investigaciones."
 },
 "LC26-CTX-01": {
  "level": 1,
  "tema": "El uso de drones como arma de guerra.",
  "tesis": "Los drones convierten la guerra en un juego desigual que mata civiles, y Colombia debe debatir sus límites.",
  "partes": "1: compara la guerra con un videojuego y da cifras. 2: explica por qué el dron no distingue civiles y da un caso. Recuadro: lleva el problema a Colombia.",
  "intencion": "Convencer y alarmar. Usa una analogía (PlayStation), cifras y un caso."
 },
 "S11LC-CTX-02": {
  "level": 2,
  "tema": "La rutina de la avispa Sphex.",
  "tesis": "Su conducta parece inteligente, pero es instinto: repite sin pensar.",
  "partes": "1: describe la rutina, que parece lógica. 2: cuenta el experimento que demuestra que no lo es.",
  "intencion": "Informar y corregir una impresión. Primero te deja creerla y luego la desmonta con una prueba."
 },
 "S11LC-CTX-16": {
  "level": 2,
  "tema": "La belleza en los cuadros.",
  "tesis": "La hermosura de un cuadro no depende de que su tema sea bello.",
  "partes": "Un solo párrafo: reconoce nuestro gusto por lo bonito (Rubens), advierte del riesgo de rechazar lo demás (Durero) y concluye (Murillo).",
  "intencion": "Que el lector se abra a obras menos agradables. Lo hace con amabilidad: primero le da la razón y luego la matiza."
 },
 "S11LC-CTX-18": {
  "level": 2,
  "tema": "El matrimonio y su relación con el amor en la historia.",
  "tesis": "Casarse por amor es una idea reciente: antes era un acuerdo económico y político.",
  "partes": "1: presenta la creencia actual y la corrige. 2: explica la función económica. 3: da el ejemplo de China. 4: muestra que hoy todavía ocurre en otras culturas.",
  "intencion": "Informar y hacer ver que lo que creemos natural depende de la época y la cultura."
 },
 "S11LC-CTX-14": {
  "level": 2,
  "tema": "Cómo la ciencia trataba la mente de los animales.",
  "tesis": "Negarles personalidad y propósito a los animales era un prejuicio, no una verdad científica.",
  "partes": "1: muestra lo que prohibían los etólogos. 2: cuenta con ironía su propia «ingenuidad». 3: relata cómo peleó por los pronombres y ganó.",
  "intencion": "Convencer desde su experiencia. Usa la ironía: se llama ingenua para mostrar lo absurdo de la regla."
 },
 "LC26-CTX-03": {
  "level": 2,
  "tema": "El origen de las sociedades.",
  "tesis": "Las sociedades grandes y duraderas nacen del miedo mutuo, no de la buena voluntad.",
  "partes": "Un solo párrafo: admite que ayudarse conviene, objeta que dominar conviene más («sin embargo») y concluye («por lo tanto»).",
  "intencion": "Convencer con un razonamiento: premisas y conclusión, sin ejemplos ni datos."
 },
 "S11LC-CTX-09": {
  "level": 3,
  "tema": "La fotografía y el turismo.",
  "tesis": "Fotografiar sirve para certificar el viaje y, a la vez, para evitar vivirlo.",
  "partes": "1: la foto como prueba de que se viajó. 2: la foto como forma de rechazar la experiencia y calmar la ansiedad.",
  "intencion": "Criticar un hábito común y hacer que el lector se reconozca. Usa ironía («una simpática imitación del trabajo»)."
 },
 "S11LC-CTX-17": {
  "level": 3,
  "tema": "Por qué la gente es justa.",
  "tesis": "Nadie es justo por voluntad, sino porque la ley lo obliga.",
  "partes": "1: plantea la idea y propone un experimento mental. 2: cuenta el relato de Giges y el anillo que lo vuelve invisible. 3: aplica el relato a cualquiera y concluye.",
  "intencion": "Convencer con un caso imaginario: ¿qué harías tú si nadie pudiera verte?"
 },
 "LC26-CTX-02": {
  "level": 3,
  "tema": "Por qué los europeos empezaron a consumir chocolate.",
  "tesis": "Los compuestos del cacao no explican por sí solos ese gusto inicial.",
  "partes": "1: presenta la explicación química y le señala dos problemas. 2: la refuta con testimonios de europeos a quienes el chocolate les dio asco.",
  "intencion": "Refutar una teoría con razones y evidencia histórica, sin negar lo que tiene de cierto."
 },
 "LC26-CTX-05": {
  "level": 3,
  "tema": "Dostoievski y sus personajes.",
  "tesis": "Los personajes de Dostoievski son como él: atormentados, inacabados y en lucha.",
  "partes": "1: retrata al escritor. 2: muestra que sus personajes se le parecen. 3: explica por qué parecen perdidos.",
  "intencion": "Que el lector admire y comprenda al autor. Usa metáforas (volcán, árbol, rocas) y juicios propios."
 }
}
