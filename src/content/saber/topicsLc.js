// Mapa de temas de Lectura Crítica y fichas de repaso (elaboración propia).
export const TOPICS_LC = {
 "source": "Guía de orientación, módulos genéricos de Saber Pro (ICFES). Los porcentajes por área son los de esa guía.",
 "areas": [
  {
   "id": "locales",
   "name": "Entender lo que dice (contenidos locales)",
   "approxShare": 0.26
  },
  {
   "id": "global",
   "name": "Entender cómo está armado (sentido global)",
   "approxShare": 0.4
  },
  {
   "id": "reflexion",
   "name": "Juzgar el texto (reflexión y evaluación)",
   "approxShare": 0.34
  }
 ],
 "list": [
  {
   "id": "contexto",
   "area": "locales",
   "name": "Palabras y expresiones en contexto",
   "icfes": "Significado de los elementos locales del texto",
   "nivel": "Es la base: aparece desde las preguntas más fáciles.",
   "idea": "Una palabra puede significar varias cosas. En el examen vale la que tiene en ESA oración, no la primera que recuerdas ni la del diccionario.",
   "pasos": [
    "Vuelve a la oración completa y lee también la anterior y la siguiente.",
    "Tapa la palabra y di con tus palabras qué debería ir ahí.",
    "Cambia la palabra por cada opción: descarta las que cambian el sentido.",
    "Revisa si te piden lo mismo (sinónimo) o lo contrario (antónimo)."
   ],
   "ejemplo": {
    "enunciado": "«El alcalde capeó las preguntas de los periodistas y salió sin decir una fecha». ¿Qué significa «capeó»?",
    "solucion": [
     "Contexto: salió sin decir una fecha, o sea, no respondió.",
     "En su lugar pondría «evadió» o «esquivó».",
     "«Contestó» queda descartada, porque contradice el final. «Rechazó» sería negarse abiertamente, y el texto no dice eso.",
     "Respuesta: esquivó."
    ]
   },
   "trampa": "Elegir el significado más conocido de la palabra sin volver a la oración."
  },
  {
   "id": "explicito",
   "area": "locales",
   "name": "Datos explícitos e inferencias directas",
   "icfes": "Eventos, ideas y afirmaciones presentes en el texto",
   "nivel": "Son puntos seguros si vuelves al texto en lugar de responder de memoria.",
   "idea": "La respuesta está escrita, casi siempre con otras palabras. Una inferencia directa junta dos datos del texto; no necesita nada que tú sepas de antes.",
   "pasos": [
    "Subraya en la pregunta qué dato buscas: quién, cuándo, por qué, dónde.",
    "Encuentra la frase del texto donde está ese dato.",
    "Busca la opción que diga lo mismo con otras palabras.",
    "Si no puedes señalar la frase que la respalda, descarta la opción."
   ],
   "ejemplo": {
    "enunciado": "«La biblioteca abrió en 1998 y cerró doce años después por falta de presupuesto». ¿Cuándo y por qué cerró?",
    "solucion": [
     "Dato 1: abrió en 1998. Dato 2: cerró doce años después.",
     "1998 + 12 = 2010. Esa es una inferencia directa: sale de juntar los dos datos.",
     "La causa está escrita: falta de presupuesto.",
     "«Cerró porque ya nadie leía» puede sonar lógico, pero no está en el texto."
    ]
   },
   "trampa": "Escoger algo que es verdad en la vida real, pero que el texto no dice."
  },
  {
   "id": "tesis",
   "area": "global",
   "name": "Tesis, tema e ideas principales",
   "icfes": "Relación entre las partes para dar cuenta del sentido global",
   "nivel": "De las más preguntadas: título, resumen, idea principal, idea contraria.",
   "idea": "El tema es de qué habla el texto; la tesis es qué sostiene el autor sobre ese tema. Una buena respuesta cubre todo el texto, no un solo párrafo.",
   "pasos": [
    "Tema: dilo en tres o cuatro palabras.",
    "Tesis: completa «El autor sostiene que…».",
    "Mira el último párrafo y lo que viene después de «sin embargo» o «en realidad».",
    "Descarta las opciones que solo cubren un detalle o que exageran.",
    "Si te piden la idea contraria, escribe la tesis y dale la vuelta."
   ],
   "ejemplo": {
    "enunciado": "«Se cree que los jóvenes no leen. Pero pasan horas leyendo mensajes y noticias. El problema no es cuánto leen, sino que nadie les enseña a desconfiar de lo que leen». ¿Cuál es la tesis?",
    "solucion": [
     "Tema: la lectura de los jóvenes.",
     "«No es… sino…» marca la tesis: el problema es que no se les enseña a leer de forma crítica.",
     "«Los jóvenes no leen» es la creencia que el autor critica, no su tesis.",
     "«Los jóvenes leen mensajes» es un dato que usa como apoyo."
    ]
   },
   "trampa": "Confundir la opinión que el autor critica con la que defiende."
  },
  {
   "id": "funcion",
   "area": "global",
   "name": "Función de párrafos y conectores",
   "icfes": "Estructura del texto y relación entre sus partes",
   "nivel": "Muy frecuente. También te sirve para escribir el ensayo.",
   "idea": "La pregunta no es qué dice un párrafo, sino para qué está ahí: presentar, dar un ejemplo, contradecir, explicar una causa o cerrar. Los conectores son las señales.",
   "pasos": [
    "Lee el párrafo anterior y pregúntate qué cambia con el nuevo.",
    "Ponle un verbo: ejemplifica, contrasta, explica, concluye, matiza.",
    "Mira el conector: sin embargo (contraste), porque / ya que (razón), por lo tanto (consecuencia), es decir (aclaración), por ejemplo (ejemplo).",
    "Escoge la opción cuyo verbo coincida con el tuyo."
   ],
   "ejemplo": {
    "enunciado": "Párrafo 1: «Peatonalizar no arruina el comercio». Párrafo 2: «En Pontevedra, por ejemplo, abrieron más tiendas». ¿Qué función cumple el párrafo 2?",
    "solucion": [
     "El conector es «por ejemplo».",
     "El párrafo 1 afirma algo y el 2 trae un caso real.",
     "Función: dar un ejemplo que respalda la afirmación.",
     "«Informar sobre Pontevedra» cuenta qué dice, no para qué está."
    ]
   },
   "trampa": "Escoger la opción que resume el párrafo cuando te preguntan su función."
  },
  {
   "id": "voces",
   "area": "global",
   "name": "Voces del texto: quién habla y quién piensa",
   "icfes": "Voces o situaciones presentes en el texto",
   "nivel": "Típica de cuentos, crónicas y textos que citan a otros.",
   "idea": "En un texto hablan varios: el autor o narrador, los personajes y las personas citadas. No todo lo que aparece escrito es lo que piensa el autor.",
   "pasos": [
    "Marca quién dice cada cosa: comillas, rayas de diálogo, «según», «afirma», «se cree que».",
    "En un relato, mira si el narrador dice «yo» o «nosotros» (participa) o solo «él» y «ella» (observa).",
    "Separa lo que dice un personaje de lo que el texto demuestra.",
    "Antes de responder, contesta: ¿quién lo dice?"
   ],
   "ejemplo": {
    "enunciado": "«Los dueños de los locales aseguran que la obra los arruinará. Las cifras del Dane muestran que sus ventas subieron». ¿Quién cree que la obra es mala para el comercio?",
    "solucion": [
     "«Aseguran» introduce la voz de los dueños.",
     "La segunda frase es del autor, que se apoya en cifras y los contradice.",
     "Lo creen los dueños, no el autor."
    ]
   },
   "trampa": "Atribuirle al autor la opinión de alguien a quien solo está citando."
  },
  {
   "id": "discontinuo",
   "area": "global",
   "name": "Infografías, avisos, historietas y diagramas",
   "icfes": "Textos discontinuos",
   "nivel": "El ICFES los llama textos discontinuos: no se leen de corrido.",
   "idea": "Aquí el sentido sale de juntar imagen, tamaño, color, orden y palabras. Una flecha o un letrero pequeño también es información.",
   "pasos": [
    "Mira primero el título y el conjunto: ¿informa, vende, critica o enseña?",
    "Averigua en qué orden se lee: números, flechas, viñetas.",
    "Busca el recuadro o la parte exacta de la que habla la pregunta.",
    "Pregúntate qué agrega la imagen: ¿repite el texto, lo aclara o lo contradice?"
   ],
   "ejemplo": {
    "enunciado": "Un aviso dice en letra enorme «Crédito en 5 minutos» y, en letra diminuta, «Tasa: 28 % anual». ¿Qué indica el tamaño de las letras?",
    "solucion": [
     "Lo grande es lo que quieren que veas: la rapidez.",
     "Lo pequeño es lo que deben decir pero prefieren que no notes: el costo.",
     "El tamaño ordena la información según lo que le conviene a quien anuncia."
    ]
   },
   "trampa": "Responder con lo que sabes del tema en lugar de lo que muestra la imagen."
  },
  {
   "id": "validez",
   "area": "reflexion",
   "name": "Argumentos: qué apoya, qué contradice y qué supone",
   "icfes": "Validez e implicaciones de un enunciado",
   "nivel": "De las más exigentes. Es la que más separa a quien pasa de 200 puntos.",
   "idea": "Un argumento tiene una conclusión y razones. Aquí decides qué dato la hace más fuerte, cuál la debilita, qué da por hecho y qué se puede concluir sin exagerar.",
   "pasos": [
    "Escribe la conclusión: «El autor quiere que yo crea que…».",
    "Busca la razón: pregunta «¿por qué?».",
    "Supuesto: es lo que tiene que ser verdad para que la razón lleve a la conclusión, aunque no se diga.",
    "Apoyar es dar un dato que la hace más creíble. Contradecir es afirmar algo que no puede ser verdad al mismo tiempo.",
    "Descarta las opciones con «siempre», «todos» o «únicamente» si el texto no llega a tanto."
   ],
   "ejemplo": {
    "enunciado": "«Este puente es seguro: lo han cruzado miles de personas y no ha pasado nada». ¿Qué supone y qué lo debilitaría?",
    "solucion": [
     "Conclusión: el puente es seguro. Razón: nunca ha fallado.",
     "Supuesto: lo que no ha pasado hasta ahora no va a pasar.",
     "Lo debilitaría saber que tiene una grieta que crece cada año.",
     "Que sea bonito o antiguo no lo apoya ni lo debilita."
    ]
   },
   "trampa": "Elegir un dato verdadero del texto que no tiene que ver con la conclusión."
  },
  {
   "id": "estrategias",
   "area": "reflexion",
   "name": "Recursos del autor: ironía, metáfora, omisión",
   "icfes": "Estrategias discursivas",
   "nivel": "Muy común en textos literarios, columnas y caricaturas.",
   "idea": "El autor escoge cómo decir las cosas para lograr algo en ti. Reconoce el recurso y, sobre todo, su efecto.",
   "pasos": [
    "Ubica lo raro: una comparación, una exageración, algo que no te cuentan, algo que no puede ser literal.",
    "Ponle nombre: analogía o metáfora (compara), ironía (dice lo contrario de lo que piensa), hipérbole (exagera), pregunta retórica (no espera respuesta), omisión (calla algo).",
    "Pregunta qué logra: ¿burlarse, conmover, crear duda, acercar al lector?",
    "Escoge la opción que hable del efecto, no solo del nombre."
   ],
   "ejemplo": {
    "enunciado": "«Excelente idea la de la empresa: despedir a los técnicos para mejorar el servicio técnico». ¿Qué recurso usa y para qué?",
    "solucion": [
     "Despedir técnicos no puede mejorar el servicio técnico: no es literal.",
     "Llama «excelente» a lo que considera absurdo: es ironía.",
     "Efecto: dejar en ridículo la decisión sin decir directamente que es mala."
    ]
   },
   "trampa": "Leer al pie de la letra una frase irónica o una metáfora."
  },
  {
   "id": "relacion",
   "area": "reflexion",
   "name": "Relación entre dos textos o ideas",
   "icfes": "Relaciones entre diferentes tipos de textos e informaciones",
   "nivel": "Hay pocas en los cuadernillos, por eso aquí se refuerza con ejercicios propios.",
   "idea": "Te dan dos textos, o un texto y una idea de afuera, y preguntan cómo se conectan: ¿coinciden, se oponen, uno explica al otro, uno es un ejemplo del otro?",
   "pasos": [
    "Resume cada texto en una frase que empiece con «Sostiene que…».",
    "Compara el tema: ¿hablan de lo mismo?",
    "Compara la posición: ¿igual, contraria o igual solo en parte?",
    "Revisa que la opción sea cierta para LOS DOS textos."
   ],
   "ejemplo": {
    "enunciado": "Texto 1: «El teletrabajo aumentó la productividad». Texto 2: «Desde que trabajo en casa, no sé cuándo termina mi jornada». ¿Cómo se relacionan?",
    "solucion": [
     "Texto 1: sostiene que el teletrabajo rinde más.",
     "Texto 2: cuenta que borra el límite de la jornada.",
     "El tema es el mismo, pero miran cosas distintas: resultados y vida personal.",
     "El 2 no niega al 1: muestra un costo que el 1 no menciona. Lo complementa."
    ]
   },
   "trampa": "Escoger una opción que solo es cierta para uno de los dos textos."
  },
  {
   "id": "intencion",
   "area": "reflexion",
   "name": "Intención, valores y contexto",
   "icfes": "Contenidos valorativos y contexto del texto",
   "nivel": "Pregunta para qué se escribió, a quién le habla y qué prejuicios muestra.",
   "idea": "Todo texto quiere algo: informar, convencer, vender, criticar, divertir. También muestra valores, y a veces prejuicios, aunque no los diga.",
   "pasos": [
    "Mira de dónde sale: periódico, novela, aviso, ley.",
    "Pregunta qué quiere que el lector haga o piense al terminar.",
    "Separa los hechos (se pueden comprobar) de los juicios de valor (bueno, bello, bárbaro, injusto).",
    "Si te preguntan por un prejuicio, busca a quién se juzga por pertenecer a un grupo."
   ],
   "ejemplo": {
    "enunciado": "«Los turistas, como siempre, dejaron la playa hecha un basurero». ¿Qué es hecho y qué es juicio?",
    "solucion": [
     "Hecho comprobable: quedó basura en la playa.",
     "Juicio: «como siempre» le achaca esa conducta a todo el grupo.",
     "Eso es un prejuicio: juzga a cada turista por pertenecer al grupo."
    ]
   },
   "trampa": "Creer que el autor comparte el prejuicio de uno de sus personajes."
  }
 ]
}

/** Por qué falla una opción incorrecta. */
export const TRAPS = {
 "P": {
  "name": "Cierta, pero no responde",
  "tip": "Puede ser verdad o sonar bien, pero no contesta lo que te preguntaron."
 },
 "X": {
  "name": "Exagera",
  "tip": "Agranda lo que dice el texto (siempre, nunca, únicamente, todos)."
 },
 "C": {
  "name": "Contradice el texto",
  "tip": "Dice lo contrario de lo que está escrito."
 },
 "N": {
  "name": "No está en el texto",
  "tip": "Agrega algo que el texto no dice ni permite deducir."
 },
 "M": {
  "name": "Mezcla o confunde",
  "tip": "Usa palabras o datos del texto, pero los cambia de lugar, de dueño o de relación."
 }
}
