/**
 * Comunicación Escrita por etapas.
 *  - Tiempos, aspectos y rangos de nivel: ICFES. Los descriptores por aspecto son una adaptación propia.
 *  - Estructura de 4 párrafos, conectores y lista rápida: curso de Comunicación Escrita de la UPC.
 *  - Ejercicios y ejemplos: propios. No son del ICFES.
 */
export const STAGES = [
 {
  "id": "responder",
  "n": 1,
  "name": "Responder la pregunta",
  "kind": "quiz+write",
  "sub": "Que tu primera línea conteste exactamente lo que te preguntan.",
  "teoria": [
   "El escrito no se califica si no desarrolla el tema propuesto. Es el error más caro y el más fácil de evitar.",
   "Responde en la primera línea con una de estas formas: «Estoy de acuerdo con que A, porque B», «No estoy de acuerdo con que A, porque B» o «Estoy de acuerdo solo en parte: A sí, pero B no, porque C».",
   "Copia las palabras clave de la pregunta en tu respuesta. Si preguntan por «menores de 14 años», no respondas sobre «los jóvenes».",
   "No hay posición correcta: se califica cómo la sostienes."
  ]
 },
 {
  "id": "planear",
  "n": 2,
  "name": "Planear en 10 minutos",
  "kind": "quiz+plan",
  "sub": "Dos razones, un ejemplo para cada una y una objeción.",
  "teoria": [
   "En el examen tienes 10 minutos para organizar ideas. Úsalos: un plan evita repetir la misma razón tres veces.",
   "Una razón contesta «¿por qué?». Si solo repite tu postura con otras palabras, no es una razón.",
   "Un ejemplo es concreto: un lugar, una persona, una situación, una consecuencia. No inventes cifras ni cites estudios que no conoces.",
   "Piensa en la mejor objeción de quien no está de acuerdo: responderla muestra otra perspectiva, algo propio del nivel 4."
  ]
 },
 {
  "id": "parrafos",
  "n": 3,
  "name": "Armar los párrafos",
  "kind": "paragraphs",
  "sub": "La plantilla de 4 párrafos, con los comienzos dados.",
  "teoria": [
   "Cuatro párrafos parecidos en tamaño: postura, razón principal, objeción y respuesta, cierre.",
   "Cada párrafo desarrolla una sola idea. Si aparece otra, va en otro párrafo.",
   "Los comienzos son un andamio: úsalos ahora y cámbialos por los tuyos cuando ya te salga la estructura."
  ]
 },
 {
  "id": "conectar",
  "n": 4,
  "name": "Conectar y corregir",
  "kind": "quiz",
  "sub": "Conectores, comas y tildes con ejercicios cortos.",
  "teoria": [
   "Elige el conector por la relación entre las ideas, no porque suene elegante.",
   "Si el conector va al comienzo, lleva coma después: «Sin embargo, …». Si va en medio, va entre comas: «Yo, sin embargo, …».",
   "Punto cuando termina la idea. Si una oración ocupa más de tres renglones, casi siempre se puede partir en dos.",
   "Lee una vez buscando solo tildes: también, además, así, más, él, sí, está."
  ]
 },
 {
  "id": "ensayo",
  "n": 5,
  "name": "Ensayo completo sin reloj",
  "kind": "essay",
  "sub": "Escribe todo con calma, con solo los nombres de los párrafos.",
  "teoria": [
   "Aquí ya no hay comienzos dados, solo el nombre de cada parte.",
   "Cuando termines, revisa primero con la lista y la rúbrica. Después, si quieres, pide el comentario de la IA.",
   "Reescribe UN párrafo con lo que aprendiste. Se aprende más reescribiendo que empezando otro ensayo."
  ]
 },
 {
  "id": "real",
  "n": 6,
  "name": "Ensayo como en el examen",
  "kind": "real",
  "sub": "10 minutos de planeación y 30 de escritura, a mano.",
  "teoria": [
   "El módulo da 10 minutos para organizar las ideas y 30 para escribir.",
   "Imprime la hoja o usa papel rayado y escribe a mano: así entrenas la letra, el espacio y el cansancio.",
   "Cuando termine el tiempo, pasa tu texto a la app tal como quedó, con sus errores, para revisarlo."
  ]
 }
]

/** La plantilla de 4 párrafos. */
export const PARAGRAPHS = [
 {
  "id": "p1",
  "name": "Postura",
  "help": "Responde la pregunta en la primera línea y anuncia tus dos razones.",
  "starter": "No estoy de acuerdo con que … porque … y porque …",
  "ejemplo": "No estoy de acuerdo con que el voto sea obligatorio en Colombia, porque obligar no crea ciudadanos informados y porque castiga más a quienes viven lejos de las urnas."
 },
 {
  "id": "p2",
  "name": "Razón principal",
  "help": "Una razón, un ejemplo concreto y lo que se concluye de él.",
  "starter": "En primer lugar, … Por ejemplo, … Por eso, …",
  "ejemplo": "En primer lugar, ir a votar no es lo mismo que decidir. Por ejemplo, quien va solo para evitar una multa puede marcar cualquier casilla sin conocer las propuestas. Por eso, habría más votos, pero no mejores decisiones."
 },
 {
  "id": "p3",
  "name": "Objeción y respuesta",
  "help": "Reconoce lo mejor que diría quien piensa distinto y respóndele. Aquí cabe tu segunda razón.",
  "starter": "Es cierto que … Sin embargo, …",
  "ejemplo": "Es cierto que con más votantes el resultado parecería más legítimo. Sin embargo, en muchas veredas llegar al puesto de votación toma horas, y una multa castigaría la distancia, no el desinterés."
 },
 {
  "id": "p4",
  "name": "Cierre",
  "help": "Vuelve a tu postura y agrega una condición o una consecuencia. No metas razones nuevas.",
  "starter": "En conclusión, … siempre que …",
  "ejemplo": "En conclusión, el voto debe seguir siendo libre, siempre que el Estado acerque las urnas y la información a quienes hoy no tienen ninguna de las dos."
 }
]

/** La pregunta que responden los ejemplos de la plantilla. */
export const EXAMPLE_QUESTION = "¿Está de acuerdo con que el voto sea obligatorio?"

export const PLAN = [
 {
  "id": "postura",
  "name": "Mi postura",
  "help": "De acuerdo, en desacuerdo o de acuerdo solo en parte, y con qué."
 },
 {
  "id": "r1",
  "name": "Razón 1",
  "help": "La más fuerte. Que responda «¿por qué?»."
 },
 {
  "id": "e1",
  "name": "Ejemplo de la razón 1",
  "help": "Algo concreto: un caso, un lugar, una consecuencia."
 },
 {
  "id": "r2",
  "name": "Razón 2",
  "help": "Distinta de la primera, no la misma con otras palabras."
 },
 {
  "id": "e2",
  "name": "Ejemplo de la razón 2",
  "help": "Otro caso concreto."
 },
 {
  "id": "obj",
  "name": "Lo que diría alguien en contra",
  "help": "Su mejor argumento, no el más débil."
 },
 {
  "id": "resp",
  "name": "Mi respuesta a esa objeción",
  "help": "Por qué, aun así, mantienes tu postura."
 }
]

/** Ejercicios cortos: `answer` es el índice de la opción correcta. */
export const EXERCISES = [
 {
  "id": "resp-1",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que el voto sea obligatorio?",
  "text": "La democracia nació en Grecia y desde entonces ha sido muy importante para la humanidad.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 1,
  "why": "Habla de la democracia en general. No dice si está de acuerdo con que el voto sea obligatorio."
 },
 {
  "id": "resp-2",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que el voto sea obligatorio?",
  "text": "No estoy de acuerdo con que el voto sea obligatorio, porque una persona obligada puede votar sin informarse.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 0,
  "why": "Repite las palabras clave («voto», «obligatorio»), toma postura y da una razón en la misma oración."
 },
 {
  "id": "resp-3",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que el voto sea obligatorio?",
  "text": "Creo que todos los políticos son corruptos y por eso el país está mal.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 1,
  "why": "Es una opinión sobre los políticos. La pregunta es sobre hacer obligatorio el voto."
 },
 {
  "id": "resp-4",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que el voto sea obligatorio?",
  "text": "Estoy de acuerdo solo en parte: sirve para subir la participación, pero no si se castiga con multas a quien vive lejos.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 0,
  "why": "Estar de acuerdo en parte es válido cuando dices con qué parte sí, con cuál no y por qué."
 },
 {
  "id": "resp-5",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que el voto sea obligatorio?",
  "text": "Votar es un derecho y un deber de todos los ciudadanos.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 1,
  "why": "Suena bien, pero no dice si se debe OBLIGAR. Falta la postura sobre la medida."
 },
 {
  "id": "resp-6",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que se prohíban los celulares en las aulas?",
  "text": "Hay opiniones divididas: unos dicen que sí y otros dicen que no.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 1,
  "why": "Describe el debate y no toma postura. Tu opinión debe aparecer en la primera línea."
 },
 {
  "id": "resp-7",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que se prohíban los celulares en las aulas?",
  "text": "Estoy de acuerdo con que se prohíban los celulares en las aulas, porque interrumpen la atención de todo el grupo.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 0,
  "why": "Postura, palabras de la pregunta y razón. Es un buen comienzo."
 },
 {
  "id": "resp-8",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que se prohíban los celulares en las aulas?",
  "text": "Los celulares deberían ser más baratos para que todos los estudiantes tengan uno.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 1,
  "why": "Cambió de pregunta: habla del precio, no de prohibirlos en las aulas."
 },
 {
  "id": "resp-9",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que se prohíban los celulares en las aulas?",
  "text": "Prohibir los celulares en las aulas me parece un error, ya que muchos estudiantes no tienen otro medio de consulta.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 0,
  "why": "No usa la fórmula «no estoy de acuerdo», pero la postura es clara y trae una razón."
 },
 {
  "id": "resp-10",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que se prohíban los celulares en las aulas?",
  "text": "La tecnología avanza muy rápido y cada día trae nuevos inventos.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 1,
  "why": "Es una frase de relleno: serviría para cualquier tema de tecnología. No responde nada."
 },
 {
  "id": "resp-11",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que se cobre un impuesto por cada bolsa plástica?",
  "text": "Estoy de acuerdo con el impuesto a las bolsas plásticas, pues hace que la gente lleve su propia bolsa.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 0,
  "why": "Responde sobre la medida exacta y explica por qué funciona."
 },
 {
  "id": "resp-12",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que se cobre un impuesto por cada bolsa plástica?",
  "text": "El plástico contamina los ríos y los mares de todo el mundo.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 1,
  "why": "Es cierto y podría ser una razón, pero todavía no dice si está de acuerdo con COBRAR el impuesto."
 },
 {
  "id": "resp-13",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que se cobre un impuesto por cada bolsa plástica?",
  "text": "No comparto que se cobre por cada bolsa: quien paga es el comprador y no quien las fabrica.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 0,
  "why": "«No comparto» también es una postura clara, y la razón apunta a la medida."
 },
 {
  "id": "resp-14",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que el transporte público sea gratuito para los estudiantes?",
  "text": "Estudiar es la mejor herencia que nos pueden dejar nuestros padres.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 1,
  "why": "Habla del valor de estudiar. La pregunta es sobre el transporte gratuito."
 },
 {
  "id": "resp-15",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que el transporte público sea gratuito para los estudiantes?",
  "text": "Estoy de acuerdo con que el transporte sea gratuito para los estudiantes, porque a muchos el pasaje les cuesta más que el almuerzo.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 0,
  "why": "Postura completa y una razón concreta que se puede desarrollar con un ejemplo."
 },
 {
  "id": "resp-16",
  "stage": "responder",
  "ask": "¿Este comienzo responde la pregunta?",
  "context": "¿Está de acuerdo con que el transporte público sea gratuito para los estudiantes?",
  "text": "Los conductores de bus deberían tratar mejor a los estudiantes.",
  "options": [
   "Sí responde",
   "No responde"
  ],
  "answer": 1,
  "why": "Es otro problema del transporte. La pregunta es si debe ser gratuito."
 },
 {
  "id": "plan-1",
  "stage": "planear",
  "ask": "¿Cuál es una RAZÓN y no una repetición de la postura?",
  "context": "Postura: no estoy de acuerdo con el voto obligatorio.",
  "options": [
   "Porque obligar a votar está mal.",
   "Porque quien vota obligado puede hacerlo sin conocer las propuestas.",
   "Porque el voto no debería ser obligatorio."
  ],
  "answer": 1,
  "why": "Las otras dos repiten la postura con otras palabras. Una razón agrega algo nuevo: qué pasaría si se obliga."
 },
 {
  "id": "plan-2",
  "stage": "planear",
  "ask": "¿Cuál es el mejor EJEMPLO?",
  "context": "Razón: el celular interrumpe la clase.",
  "options": [
   "En todas partes hay muchos celulares.",
   "Según un estudio, el 97,3 % de los alumnos se distrae.",
   "En una clase de 40 estudiantes, basta una notificación para que varios volteen a mirar."
  ],
  "answer": 2,
  "why": "Es concreto y cualquiera puede imaginarlo. La primera es muy general. La segunda parece inventada: no cites cifras si no conoces la fuente."
 },
 {
  "id": "plan-3",
  "stage": "planear",
  "ask": "¿Cuál es una razón DISTINTA?",
  "context": "Razón 1: el transporte gratuito reduce la deserción, porque el pasaje pesa en el bolsillo.",
  "options": [
   "Baja la congestión, porque menos familias usan moto para llevar a sus hijos.",
   "Ayuda a que los estudiantes no abandonen por falta de dinero.",
   "El pasaje es un gasto muy alto para las familias."
  ],
  "answer": 0,
  "why": "Las otras dos vuelven al mismo argumento, el dinero. La movilidad es una idea nueva."
 },
 {
  "id": "plan-4",
  "stage": "planear",
  "ask": "¿Cuál es la OBJECIÓN más fuerte, la que vale la pena responder?",
  "context": "Postura: de acuerdo con el impuesto a las bolsas.",
  "options": [
   "A algunas personas no les importa el planeta.",
   "Las bolsas de colores son más bonitas.",
   "El impuesto lo paga el comprador, incluso el más pobre."
  ],
  "answer": 2,
  "why": "Es la que haría dudar a un lector inteligente. Responder una objeción débil no demuestra nada."
 },
 {
  "id": "plan-5",
  "stage": "planear",
  "ask": "¿Cuál es la mejor RESPUESTA?",
  "context": "Objeción: «sin celular, algunos estudiantes no pueden consultar información».",
  "options": [
   "Eso es mentira.",
   "Es cierto, y por eso la norma puede permitir su uso cuando el docente lo indique.",
   "De todas formas, los celulares son malos."
  ],
  "answer": 1,
  "why": "Reconoce lo válido de la objeción y propone cómo resolverla sin abandonar la postura."
 },
 {
  "id": "plan-6",
  "stage": "planear",
  "ask": "¿Cuál plan está completo?",
  "context": "Pregunta: ¿está de acuerdo con la jornada laboral de cuatro días?",
  "options": [
   "Postura, tres frases sobre lo cansado que es trabajar y cierre.",
   "Historia del trabajo, definición de jornada y opinión al final.",
   "Postura, dos razones con ejemplo, una objeción respondida y cierre."
  ],
  "answer": 2,
  "why": "Tiene todo lo que el lector necesita. El primero repite una sola idea y el segundo deja la postura para el final."
 },
 {
  "id": "plan-7",
  "stage": "planear",
  "ask": "¿Qué frase la DESARROLLA mejor?",
  "context": "Razón: aprender a programar desarrolla la lógica.",
  "options": [
   "Por ejemplo, para que un programa funcione hay que ordenar los pasos y encontrar el error cuando falla.",
   "La lógica es muy importante en la vida.",
   "Programar es algo que muchos jóvenes hacen hoy."
  ],
  "answer": 0,
  "why": "Explica cómo se da esa relación. Las otras cambian de tema o se quedan en lo general."
 },
 {
  "id": "plan-8",
  "stage": "planear",
  "ask": "¿Qué le falta a este plan? Razón: «copiar no es aprender». Ejemplo: «un estudiante entrega un texto que no puede explicar». Cierre: «debe prohibirse siempre».",
  "context": "Postura: de acuerdo solo en parte con prohibir la inteligencia artificial en los trabajos universitarios.",
  "options": [
   "Más ejemplos del mismo tipo.",
   "Decir con qué parte NO está de acuerdo: el cierre contradice la postura.",
   "Una definición de inteligencia artificial."
  ],
  "answer": 1,
  "why": "Si estás de acuerdo solo en parte, debes explicar las dos partes. «Siempre» contradice esa postura."
 },
 {
  "id": "plan-9",
  "stage": "planear",
  "ask": "¿Cuál es el mejor CIERRE?",
  "context": "Cierre para un ensayo contra el voto obligatorio.",
  "options": [
   "En conclusión, no estoy de acuerdo.",
   "En conclusión, además habría que cambiar la edad para votar.",
   "En conclusión, el voto debe seguir siendo libre, siempre que haya puestos de votación más cercanos."
  ],
  "answer": 2,
  "why": "Retoma la postura y agrega una condición. El primero es pobre y el segundo mete un tema nuevo."
 },
 {
  "id": "plan-10",
  "stage": "planear",
  "ask": "¿Son dos razones?",
  "context": "Tienes dos ideas: «ahorra tiempo» y «permite hacer otras cosas porque ahorra tiempo».",
  "options": [
   "No: la segunda es la misma idea, un poco más larga.",
   "Sí, porque están escritas con palabras distintas.",
   "Sí, porque son dos oraciones."
  ],
  "answer": 0,
  "why": "Cuenta ideas, no oraciones. Si al quitar una no se pierde nada, era la misma."
 },
 {
  "id": "con-1",
  "stage": "conectar",
  "kind": "Conectores",
  "ask": "¿Qué conector va en el espacio?",
  "text": "El pasaje cuesta mucho para una familia; ____, algunos estudiantes faltan a clase.",
  "options": [
   "por eso",
   "sin embargo",
   "es decir"
  ],
  "answer": 0,
  "why": "La segunda idea es consecuencia de la primera."
 },
 {
  "id": "con-2",
  "stage": "conectar",
  "kind": "Conectores",
  "ask": "¿Qué conector va en el espacio?",
  "text": "La medida reduce la basura. ____, no resuelve el problema de fondo.",
  "options": [
   "Por lo tanto",
   "Sin embargo",
   "Por ejemplo"
  ],
  "answer": 1,
  "why": "La segunda idea limita a la primera: es un contraste."
 },
 {
  "id": "con-3",
  "stage": "conectar",
  "kind": "Conectores",
  "ask": "¿Qué conector va en el espacio?",
  "text": "Muchos pueblos no tienen buena señal. ____, en algunas veredas hay que subir a un cerro para llamar.",
  "options": [
   "Por ejemplo",
   "En cambio",
   "Por lo tanto"
  ],
  "answer": 0,
  "why": "La segunda oración da un caso concreto de la primera."
 },
 {
  "id": "con-4",
  "stage": "conectar",
  "kind": "Conectores",
  "ask": "¿Qué conector va en el espacio?",
  "text": "No estoy de acuerdo con la multa, ____ castiga a quien vive lejos.",
  "options": [
   "aunque",
   "por ende",
   "ya que"
  ],
  "answer": 2,
  "why": "Introduce la razón. Puedes cambiarlo por «porque»."
 },
 {
  "id": "con-5",
  "stage": "conectar",
  "kind": "Conectores",
  "ask": "¿Qué conector va en el espacio?",
  "text": "La norma ahorra dinero. ____, mejora el aire de la ciudad.",
  "options": [
   "Además",
   "No obstante",
   "Es decir"
  ],
  "answer": 0,
  "why": "Suma otra ventaja a la primera."
 },
 {
  "id": "con-6",
  "stage": "conectar",
  "kind": "Conectores",
  "ask": "¿Qué conector va en el espacio?",
  "text": "El proyecto es costoso; ____, exige una inversión que hoy no existe.",
  "options": [
   "en cambio",
   "es decir",
   "por el contrario"
  ],
  "answer": 1,
  "why": "Explica con otras palabras qué significa que sea costoso."
 },
 {
  "id": "con-7",
  "stage": "conectar",
  "kind": "Conectores",
  "ask": "¿Qué conector va en el espacio?",
  "text": "____ la idea es buena, falta explicar quién la pagaría.",
  "options": [
   "Ya que",
   "Por lo tanto",
   "Aunque"
  ],
  "answer": 2,
  "why": "Reconoce algo y luego le pone un límite."
 },
 {
  "id": "con-8",
  "stage": "conectar",
  "kind": "Conectores",
  "ask": "¿Qué conector va en el espacio?",
  "text": "Las ciudades grandes tienen metro. Los pueblos, ____, dependen de motos y buses viejos.",
  "options": [
   "en cambio",
   "por eso",
   "asimismo"
  ],
  "answer": 0,
  "why": "Compara dos realidades opuestas."
 },
 {
  "id": "con-9",
  "stage": "conectar",
  "kind": "Conectores",
  "ask": "¿Qué conector va en el espacio?",
  "text": "El aula quedó sin ventilación. ____, los estudiantes se quejaron del calor.",
  "options": [
   "En primer lugar",
   "En consecuencia",
   "Aun así"
  ],
  "answer": 1,
  "why": "El calor es resultado de la falta de ventilación."
 },
 {
  "id": "con-10",
  "stage": "conectar",
  "kind": "Conectores",
  "ask": "¿Qué conector va en el espacio?",
  "text": "____, la medida protege a los menores. En segundo lugar, les da tiempo a los padres.",
  "options": [
   "En conclusión",
   "En primer lugar",
   "Por el contrario"
  ],
  "answer": 1,
  "why": "Va con «en segundo lugar»: ordena dos razones."
 },
 {
  "id": "con-11",
  "stage": "conectar",
  "kind": "Conectores",
  "ask": "¿Qué conector va en el espacio?",
  "text": "Los estudios muestran una mejora. ____, conviene probarla antes en pocos colegios.",
  "options": [
   "Aun así",
   "Porque",
   "Por ejemplo"
  ],
  "answer": 0,
  "why": "Reconoce la mejora y mantiene la prudencia."
 },
 {
  "id": "con-12",
  "stage": "conectar",
  "kind": "Conectores",
  "ask": "¿Qué conector va en el espacio?",
  "text": "____, la educación virtual ayuda a quien trabaja, siempre que tenga buena conexión.",
  "options": [
   "Por ejemplo",
   "En cambio",
   "En conclusión"
  ],
  "answer": 2,
  "why": "Cierra el texto retomando la postura con una condición."
 },
 {
  "id": "con-13",
  "stage": "conectar",
  "kind": "Conectores",
  "ask": "¿Qué conector va en el espacio?",
  "text": "El uso del casco es obligatorio. ____, muchos no lo llevan.",
  "options": [
   "Por consiguiente",
   "No obstante",
   "Es decir"
  ],
  "answer": 1,
  "why": "Se esperaría que todos lo llevaran y no ocurre: es un contraste."
 },
 {
  "id": "con-14",
  "stage": "conectar",
  "kind": "Conectores",
  "ask": "¿Qué conector va en el espacio?",
  "text": "Faltan médicos en los pueblos ____ los contratos son cortos y mal pagos.",
  "options": [
   "por lo tanto",
   "sin embargo",
   "debido a que"
  ],
  "answer": 2,
  "why": "Introduce la causa de que falten médicos."
 },
 {
  "id": "esc-1",
  "stage": "conectar",
  "kind": "Comas",
  "ask": "¿Cuál está bien escrita?",
  "options": [
   "Sin embargo, la medida tiene un costo.",
   "Sin embargo la medida, tiene un costo.",
   "Sin, embargo la medida tiene un costo."
  ],
  "answer": 0,
  "why": "Conector al comienzo, coma después. Entre el sujeto («la medida») y el verbo («tiene») nunca va coma."
 },
 {
  "id": "esc-2",
  "stage": "conectar",
  "kind": "Comas",
  "ask": "¿Cuál está bien escrita?",
  "options": [
   "Los estudiantes de los pueblos más lejanos, necesitan transporte.",
   "Los estudiantes de los pueblos más lejanos necesitan transporte.",
   "Los estudiantes, de los pueblos más lejanos necesitan, transporte."
  ],
  "answer": 1,
  "why": "Aunque el sujeto sea largo, no se separa del verbo con coma."
 },
 {
  "id": "esc-3",
  "stage": "conectar",
  "kind": "Comas",
  "ask": "¿Cuál está bien escrita?",
  "options": [
   "El voto, por lo tanto debe ser libre.",
   "El voto por lo tanto, debe ser libre.",
   "El voto, por lo tanto, debe ser libre."
  ],
  "answer": 2,
  "why": "Conector en medio de la oración: va entre dos comas."
 },
 {
  "id": "esc-4",
  "stage": "conectar",
  "kind": "Comas",
  "ask": "¿Cuál está bien escrita?",
  "options": [
   "Se necesitan aulas, computadores, y docentes.",
   "Se necesitan aulas, computadores y docentes.",
   "Se necesitan, aulas, computadores y docentes."
  ],
  "answer": 1,
  "why": "En una lista, la «y» reemplaza la última coma."
 },
 {
  "id": "esc-5",
  "stage": "conectar",
  "kind": "Puntos",
  "ask": "¿Cuál está bien escrita?",
  "options": [
   "La medida es útil, reduce la basura, la gente se acostumbra, no cuesta nada, hay que apoyarla.",
   "La medida es útil: reduce la basura y no cuesta nada. La gente se acostumbra rápido, por eso hay que apoyarla.",
   "La medida es útil reduce la basura la gente se acostumbra no cuesta nada hay que apoyarla."
  ],
  "answer": 1,
  "why": "Separa las ideas con punto y las une con conectores. Encadenar oraciones solo con comas es un error muy común."
 },
 {
  "id": "esc-6",
  "stage": "conectar",
  "kind": "Puntos",
  "ask": "¿Cuál está bien escrita?",
  "options": [
   "Aunque la norma existe. Nadie la cumple.",
   "Aunque la norma existe nadie, la cumple.",
   "Aunque la norma existe, nadie la cumple."
  ],
  "answer": 2,
  "why": "«Aunque la norma existe» no es una oración completa: no puede terminar en punto."
 },
 {
  "id": "esc-7",
  "stage": "conectar",
  "kind": "Tildes",
  "ask": "¿Cuál está bien escrita?",
  "options": [
   "Tambien es verdad que el gobierno no tiene mas dinero.",
   "También es verdad que el Gobierno no tiene más dinero.",
   "También es verdad que el gobierno no tiene mas dinero."
  ],
  "answer": 1,
  "why": "«También» siempre lleva tilde, y «más» la lleva cuando indica cantidad. «Mas» sin tilde significa «pero»."
 },
 {
  "id": "esc-8",
  "stage": "conectar",
  "kind": "Tildes",
  "ask": "¿Cuál está bien escrita?",
  "options": [
   "Él decidió que si votaría.",
   "El decidió que sí votaría.",
   "Él decidió que sí votaría."
  ],
  "answer": 2,
  "why": "«Él» (persona) y «sí» (afirmación) llevan tilde. Sin tilde, «el» es artículo y «si» es condición."
 },
 {
  "id": "esc-9",
  "stage": "conectar",
  "kind": "Tildes",
  "ask": "¿Cuál está bien escrita?",
  "options": [
   "La educación pública está en crisis.",
   "La educacion pública esta en crisis.",
   "La educación publica está en crisis."
  ],
  "answer": 0,
  "why": "«Educación» termina en -ión, «pública» es esdrújula y «está» es del verbo estar."
 },
 {
  "id": "esc-10",
  "stage": "conectar",
  "kind": "Ortografía",
  "ask": "¿Cuál está bien escrita?",
  "options": [
   "Haber si el proyecto a funcionado.",
   "A ver si el proyecto ha funcionado.",
   "Haver si el proyecto ha funcionado."
  ],
  "answer": 1,
  "why": "«A ver» es mirar o comprobar; «haber» es el verbo. «Ha» del verbo haber lleva h: ha funcionado."
 },
 {
  "id": "esc-11",
  "stage": "conectar",
  "kind": "Ortografía",
  "ask": "¿Cuál está bien escrita?",
  "options": [
   "Los niños que hallan estudiado tendrán ventaja.",
   "Los niños que hayan estudiado tendrán ventaja.",
   "Los niños que haigan estudiado tendrán ventaja."
  ],
  "answer": 1,
  "why": "«Hayan» es del verbo haber; «hallan» es de hallar (encontrar). «Haigan» no se usa en la escritura formal."
 },
 {
  "id": "esc-12",
  "stage": "conectar",
  "kind": "Concordancia",
  "ask": "¿Cuál está bien escrita?",
  "options": [
   "La mayoría de los colegios no tienen internet, y eso las afecta.",
   "Hubieron muchas quejas por la medida.",
   "Hubo muchas quejas por la medida."
  ],
  "answer": 2,
  "why": "«Haber» para decir que algo existe va siempre en singular: hubo quejas, había problemas. En la primera, «las» no concuerda con «los colegios»."
 },
 {
  "id": "esc-13",
  "stage": "conectar",
  "kind": "Concordancia",
  "ask": "¿Cuál está bien escrita?",
  "options": [
   "El agua contaminada enferma a las personas.",
   "El agua contaminado enferma a las personas.",
   "La agua contaminada enferma a las personas."
  ],
  "answer": 0,
  "why": "«Agua» es femenina: usa «el» solo por sonido, pero el adjetivo va en femenino."
 },
 {
  "id": "esc-14",
  "stage": "conectar",
  "kind": "Registro",
  "ask": "¿Cuál está bien escrita?",
  "options": [
   "La cosa es que eso está re mal hecho.",
   "La medida tiene dos fallas: es costosa y llega tarde.",
   "Desde tiempos inmemoriales, el ser humano ha buscado la perfección de las medidas."
  ],
  "answer": 1,
  "why": "Es clara y formal. La primera es muy coloquial y la tercera es relleno."
 }
]

export const RUBRIC = [
 {
  "id": "planteamiento",
  "name": "Planteamiento",
  "ask": "¿Respondes y sostienes tu postura?",
  "niveles": [
   "Toca el tema, pero las ideas están sueltas y no se ve una postura.",
   "Hay una postura personal, pero las razones son pocas, se repiten o se contradicen.",
   "La postura está clara y las razones se desarrollan lo suficiente para apoyarla.",
   "Además, incluye otras perspectivas, como una objeción respondida, y eso hace más completo el planteamiento."
  ]
 },
 {
  "id": "organizacion",
  "name": "Organización",
  "ask": "¿Las partes se siguen con orden?",
  "niveles": [
   "No se distinguen partes. Una idea no lleva a la otra.",
   "Se intenta un orden, pero hay desvíos o repeticiones que rompen la unidad.",
   "Tiene inicio, desarrollo y cierre sobre un mismo tema, aunque sobre alguna información.",
   "Fluye: cada párrafo tiene su función y los conectores guían al lector."
  ]
 },
 {
  "id": "formaExpresion",
  "name": "Forma de la expresión",
  "ask": "¿Se lee bien y está bien escrito?",
  "niveles": [
   "Los errores impiden entender algunas ideas.",
   "Hay varios errores, pero se entiende.",
   "Buen uso del lenguaje, con algunos errores de puntuación o de conexión.",
   "Puntuación, conectores y vocabulario adecuados y con intención."
  ]
 }
]

export const OFFICIAL_LEVELS = [
 {
  "n": 1,
  "rango": "0 a 115"
 },
 {
  "n": 2,
  "rango": "116 a 149"
 },
 {
  "n": 3,
  "rango": "150 a 183"
 },
 {
  "n": 4,
  "rango": "184 a 300"
 }
]

/** `auto`: la comprueba la app; las demás las marca quien escribe. */
export const CHECKLIST = [
 {
  "id": "primera",
  "name": "Mi respuesta está en la primera línea",
  "auto": true
 },
 {
  "id": "cuatro",
  "name": "Hay cuatro párrafos separados",
  "auto": true
 },
 {
  "id": "equilibrio",
  "name": "Los párrafos tienen un tamaño parecido",
  "auto": true
 },
 {
  "id": "conectores",
  "name": "Usé conectores variados (al menos cuatro distintos)",
  "auto": true
 },
 {
  "id": "ortografia",
  "name": "Revisé la ortografía y las tildes"
 },
 {
  "id": "puntuacion",
  "name": "Revisé la puntuación y las mayúsculas"
 },
 {
  "id": "letra",
  "name": "Si lo escribí a mano, mi letra se entiende"
 }
]

export const CONNECTORS = {
 "Sumar ideas": [
  "además",
  "asimismo",
  "también",
  "por otra parte",
  "igualmente"
 ],
 "Contrastar": [
  "sin embargo",
  "no obstante",
  "en cambio",
  "por el contrario",
  "aunque",
  "a pesar de",
  "pero",
  "aun así"
 ],
 "Dar una razón": [
  "porque",
  "ya que",
  "puesto que",
  "debido a",
  "a causa de",
  "dado que",
  "pues"
 ],
 "Sacar una consecuencia": [
  "por lo tanto",
  "por eso",
  "por ende",
  "en consecuencia",
  "así pues",
  "de modo que",
  "por consiguiente"
 ],
 "Ordenar": [
  "en primer lugar",
  "en segundo lugar",
  "para comenzar",
  "después",
  "luego",
  "finalmente",
  "por último"
 ],
 "Aclarar": [
  "es decir",
  "o sea",
  "en otras palabras",
  "dicho de otro modo"
 ],
 "Ejemplificar": [
  "por ejemplo",
  "como ocurre",
  "es el caso de"
 ],
 "Cerrar": [
  "en conclusión",
  "en resumen",
  "en síntesis"
 ]
}
