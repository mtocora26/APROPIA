// Mapa de temas y fichas de repaso (elaboración propia).
export const TOPICS = {
 "RC": {
  "source": "Temas: Marco de referencia RC y Guía de orientación 2026-2 (ICFES). Fichas: elaboración propia.",
  "areas": [
   {
    "id": "Estadística",
    "name": "Estadística",
    "approxShare": 0.49
   },
   {
    "id": "Álgebra y cálculo",
    "name": "Álgebra y cálculo",
    "approxShare": 0.4
   },
   {
    "id": "Geometría",
    "name": "Geometría",
    "approxShare": 0.11
   }
  ],
  "list": [
   {
    "id": "fracciones",
    "area": "Álgebra y cálculo",
    "name": "Fracciones, razones y proporciones",
    "icfes": "Fracciones, razones, números con decimales",
    "nivel": "Nivel 4: proporcionalidad y regla de tres en contextos con información implícita.",
    "idea": "Una razón compara dos cantidades dividiéndolas: «3 a 2», 3 : 2 o 3/2 quiere decir que por cada 3 de la primera hay 2 de la segunda. Dos magnitudes son directamente proporcionales si al multiplicar una por un número, la otra queda multiplicada por el mismo número; entonces su cociente es constante.",
    "pasos": [
     "Identifica las dos magnitudes que se relacionan (por ejemplo, mililitros y precio).",
     "Comprueba que el cociente sea constante en los datos (precio ÷ contenido da siempre lo mismo). Si lo es, la relación es proporcional.",
     "Regla de tres directa: si a corresponde a b, entonces x corresponde a x · b ÷ a.",
     "Repartos en proporción a : b : c: suma las partes (a + b + c), divide el total entre esa suma y multiplica por las partes de cada uno.",
     "Para simplificar una razón, divide los dos términos por el mismo número: 30 : 45 = 2 : 3."
    ],
    "ejemplo": {
     "enunciado": "Una mezcla lleva cemento, arena y grava en proporción 1 : 2 : 3. ¿Cuánta arena hay en 24 m³ de mezcla?",
     "solucion": [
      "Partes totales: 1 + 2 + 3 = 6.",
      "Cada parte vale 24 ÷ 6 = 4 m³.",
      "La arena son 2 partes: 2 × 4 = 8 m³."
     ]
    },
    "masEjemplos": [
     {
      "enunciado": "En un salón hay 12 mujeres y 18 hombres. ¿Cuál es la razón de mujeres a hombres? ¿Qué fracción del salón son mujeres?",
      "solucion": [
       "La razón compara un grupo con el otro: 12 : 18. Divides los dos entre 6 y queda 2 : 3 (por cada 2 mujeres hay 3 hombres).",
       "La fracción compara un grupo con el total: 12 + 18 = 30, así que las mujeres son 12/30 = 2/5 del salón.",
       "2/3 y 2/5 no son lo mismo: fíjate si preguntan «respecto a los hombres» o «respecto al total»."
      ]
     },
     {
      "enunciado": "3 cuadernos cuestan $12.000. ¿Cuánto cuestan 5 cuadernos iguales?",
      "solucion": [
       "El precio es proporcional a la cantidad.",
       "Un cuaderno cuesta 12.000 ÷ 3 = 4.000.",
       "5 cuadernos cuestan 5 × 4.000 = $20.000."
      ]
     }
    ],
    "trampa": "Confundir el orden de la razón (3 : 2 no es lo mismo que 2 : 3) o suponer proporcionalidad sin comprobar que el cociente sea constante."
   },
   {
    "id": "porcentajes",
    "area": "Álgebra y cálculo",
    "name": "Porcentajes",
    "icfes": "Porcentajes",
    "nivel": "Nivel 3: resolver problemas con cálculo de porcentajes en pocos pasos.",
    "idea": "Un porcentaje es una fracción con denominador 100: 25 % = 25/100 = 0,25. Siempre es «el tanto por ciento DE algo»: lo primero es saber cuál es el total.",
    "pasos": [
     "Parte de un total: multiplica el total por el porcentaje en decimal. 18 % de 1.200 = 0,18 × 1.200 = 216.",
     "Qué porcentaje es una parte: divide parte ÷ total y multiplica por 100. 60 de 200 = 60/200 = 0,30 = 30 %.",
     "Aumentar un p %: multiplica por (1 + p/100). Subir 10 % es × 1,10.",
     "Disminuir un p %: multiplica por (1 − p/100). Bajar 20 % es × 0,80.",
     "Aumentos seguidos se multiplican, no se suman: subir 10 % y luego 10 % es × 1,10 × 1,10 = × 1,21 (21 %, no 20 %)."
    ],
    "ejemplo": {
     "enunciado": "Un producto de $80.000 sube 10 % y luego baja 10 %. ¿Cuánto cuesta al final?",
     "solucion": [
      "Tras subir: 80.000 × 1,10 = 88.000.",
      "Tras bajar: 88.000 × 0,90 = 79.200.",
      "No vuelve a 80.000: el 10 % de bajada se calcula sobre un total más grande."
     ]
    },
    "trampa": "Tomar el porcentaje sobre el total equivocado, o leer una cantidad (60 personas) como si fuera un porcentaje (60 %)."
   },
   {
    "id": "ecuaciones",
    "area": "Álgebra y cálculo",
    "name": "Ecuaciones: plantear y despejar",
    "icfes": "Uso de las propiedades básicas de las operaciones aritméticas",
    "nivel": "Nivel 4: reconocer el significado de expresiones aritméticas dentro de la solución de un problema.",
    "idea": "Una ecuación es una balanza: lo que hagas a un lado tienes que hacerlo al otro. Despejar es dejar la incógnita sola deshaciendo las operaciones en orden inverso.",
    "pasos": [
     "Nombra la incógnita con una letra y escribe el enunciado como igualdad (\"el total pagado es 22.500\" → 4.500 + 1.200k = 22.500).",
     "Lo que suma pasa a restar y lo que resta pasa a sumar: 4.500 + 1.200k = 22.500 → 1.200k = 22.500 − 4.500 = 18.000.",
     "Lo que multiplica pasa a dividir y lo que divide pasa a multiplicar: 1.200k = 18.000 → k = 18.000 ÷ 1.200 = 15.",
     "Si hay paréntesis, primero aplica la propiedad distributiva: 3(x − 2) = 3x − 6.",
     "Comprueba: reemplaza el valor en la ecuación original y verifica que se cumpla."
    ],
    "ejemplo": {
     "enunciado": "Despeja x en 5x − 7 = 2x + 8.",
     "solucion": [
      "Pasa las x a un lado: 5x − 2x = 8 + 7.",
      "Simplifica: 3x = 15.",
      "Divide: x = 15 ÷ 3 = 5.",
      "Comprueba: 5·5 − 7 = 18 y 2·5 + 8 = 18. ✓"
     ]
    },
    "trampa": "Despejar en el orden equivocado (dividir antes de restar el término fijo) o cambiar de signo solo una parte de la expresión."
   },
   {
    "id": "lineales",
    "area": "Álgebra y cálculo",
    "name": "Relaciones lineales y afines (cargo fijo + variable)",
    "icfes": "Relaciones lineales y afines",
    "nivel": "Nivel 4: validar y comparar procedimientos y expresiones para un mismo problema.",
    "idea": "Una relación afín tiene la forma y = b + m·x: un valor fijo b que se paga una sola vez y un valor m que se cobra por cada unidad de x. Si b = 0 la relación es lineal (proporcional).",
    "pasos": [
     "Identifica qué se paga siempre (cargo fijo, banderazo): ese es b y va solo, sin multiplicar.",
     "Identifica qué se cobra por unidad (por km, por GB adicional): ese es m y va multiplicado por la cantidad.",
     "Si el cobro empieza después de cierta cantidad incluida, la variable es (x − incluido): 40.000 + 3.000(g − 10).",
     "Para comparar dos planes, iguala sus expresiones y despeja: ahí cambian de cuál es más barato.",
     "En una relación afín, duplicar x NO duplica y, porque el fijo no se duplica."
    ],
    "ejemplo": {
     "enunciado": "Un taxi cobra $4.500 de banderazo y $1.200 por km. ¿Cuánto cuesta un recorrido de 8 km?",
     "solucion": [
      "Expresión: costo = 4.500 + 1.200k.",
      "Reemplaza k = 8: 4.500 + 1.200 × 8 = 4.500 + 9.600 = 14.100."
     ]
    },
    "trampa": "Multiplicar también el cargo fijo por la cantidad, o asumir que la relación es proporcional cuando hay un cargo fijo."
   },
   {
    "id": "tasas",
    "area": "Álgebra y cálculo",
    "name": "Razones de cambio y valor unitario",
    "icfes": "Razones de cambio (tasas de interés, tasas cambiarias, velocidad, aceleración)",
    "nivel": "Nivel 4: resolver problemas que requieren múltiples operaciones o aproximaciones.",
    "idea": "Una razón de cambio dice cuánto cambia una cantidad por cada unidad de otra: km por hora, pesos por euro, pesos por sesión. El valor unitario permite comparar ofertas.",
    "pasos": [
     "Valor unitario = total ÷ número de unidades. Compara siempre por unidad, no por total.",
     "Tasa de cambio de moneda: si 1 € = 2.800 pesos, para pasar de euros a pesos multiplicas; de pesos a euros divides.",
     "Velocidad = distancia ÷ tiempo; distancia = velocidad × tiempo.",
     "Variación entre dos momentos: valor final − valor inicial. Variación porcentual: (final − inicial) ÷ inicial × 100.",
     "Energía eléctrica: potencia (W) × horas = Wh; divide entre 1.000 para kWh."
    ],
    "ejemplo": {
     "enunciado": "8 clases cuestan $280.000 y 16 clases $480.000. ¿Qué opción es más barata por clase?",
     "solucion": [
      "280.000 ÷ 8 = 35.000 por clase.",
      "480.000 ÷ 16 = 30.000 por clase.",
      "La de 16 clases es más barata por clase, aunque su total sea mayor."
     ]
    },
    "trampa": "Comparar totales cuando la pregunta pide el valor por unidad, o multiplicar cuando hay que dividir en una conversión de moneda."
   },
   {
    "id": "unidades",
    "area": "Álgebra y cálculo",
    "name": "Unidades, potencias y notación científica",
    "icfes": "Propiedades de las operaciones, potencias y notación científica",
    "nivel": "Nivel 3-4: conversión de unidades estándar y no estándar.",
    "idea": "Antes de operar dos magnitudes, deben estar en la misma unidad. La notación científica escribe números grandes o pequeños como a × 10ⁿ, con 1 ≤ a < 10.",
    "pasos": [
     "Conversión: multiplica por un factor que valga 1. 75.000 mL × (1 L / 1.000 mL) = 75 L.",
     "Equivalencias clave: 1 km = 1.000 m; 1 m = 100 cm; 1 m³ = 1.000 L; 1 L = 1.000 mL; 1 h = 60 min.",
     "Áreas y volúmenes se convierten al cuadrado y al cubo: 1 m² = 10.000 cm²; 1 m³ = 1.000.000 cm³.",
     "Potencias de 10: al multiplicar se suman exponentes (10³ × 10⁴ = 10⁷); al dividir se restan (10²¹ ÷ 10³ = 10¹⁸).",
     "Revisa las unidades del resultado: si la pregunta pide litros y te quedan mililitros, falta un paso."
    ],
    "ejemplo": {
     "enunciado": "¿Cuántos kilómetros son 10²¹ metros?",
     "solucion": [
      "1 km = 10³ m, así que se divide entre 10³.",
      "10²¹ ÷ 10³ = 10²¹⁻³ = 10¹⁸ km."
     ]
    },
    "trampa": "Dividir magnitudes en unidades distintas (metros entre kilómetros) o convertir áreas con el factor lineal."
   },
   {
    "id": "tablas",
    "area": "Estadística",
    "name": "Lectura de tablas y gráficas",
    "icfes": "Tipos de representación de datos (tablas y gráficas)",
    "nivel": "Nivel 2-3: extraer información explícita e implícita, incluso de gráficas no usuales (barras apiladas, circulares).",
    "idea": "Antes de responder, entiende qué representa cada fila, columna o eje y en qué unidad está. La mitad de los errores en RC son de lectura, no de cálculo.",
    "pasos": [
     "Lee el título, los encabezados y las unidades (¿miles?, ¿porcentaje?, ¿millones de euros?).",
     "Ubica exactamente qué celdas o barras pide la pregunta antes de hacer cualquier cuenta.",
     "Para tendencias, mira los valores, no solo la forma de la gráfica: un eje que no empieza en cero exagera los cambios.",
     "Para comparar, usa la misma base: porcentajes con porcentajes, totales con totales.",
     "Si la pregunta dice «excede en», «diferencia» o «cuántos más», es una resta."
    ],
    "ejemplo": {
     "enunciado": "Una tabla muestra ventas de $1,5 M en enero y $2,4 M en marzo. ¿En cuánto excede marzo a enero?",
     "solucion": [
      "«Excede en» pide una diferencia.",
      "2,4 − 1,5 = 0,9 → $900.000."
     ]
    },
    "trampa": "Tomar un valor de la fila o columna vecina, o responder con uno de los dos datos en vez de su diferencia."
   },
   {
    "id": "promedio",
    "area": "Estadística",
    "name": "Promedio, mediana, moda y rango",
    "icfes": "Promedio y rango estadístico",
    "nivel": "Nivel 3: promedios simples; nivel 4: interpretar qué dice cada medida.",
    "idea": "El promedio reparte el total en partes iguales; la mediana es el dato del centro; la moda el más repetido; el rango la distancia entre el mayor y el menor.",
    "pasos": [
     "Promedio = suma de los datos ÷ cantidad de datos.",
     "Mediana: ordena de menor a mayor. Si la cantidad es impar, es el del centro; si es par, el promedio de los dos centrales.",
     "Moda: el valor que más se repite (puede haber más de una).",
     "Rango = dato mayor − dato menor.",
     "La mediana parte el grupo en dos mitades: la mitad de los datos está por debajo o igual a ella."
    ],
    "ejemplo": {
     "enunciado": "Notas: 2, 3, 3, 4, 5, 5. Halla promedio, mediana, moda y rango.",
     "solucion": [
      "Promedio: (2+3+3+4+5+5) ÷ 6 = 22 ÷ 6 ≈ 3,67.",
      "Mediana: datos 3.º y 4.º son 3 y 4 → (3+4) ÷ 2 = 3,5.",
      "Moda: 3 y 5 (se repiten dos veces cada uno).",
      "Rango: 5 − 2 = 3."
     ]
    },
    "trampa": "Calcular la mediana sin ordenar los datos, o dar la suma como si fuera el promedio."
   },
   {
    "id": "conjuntos",
    "area": "Estadística",
    "name": "Conjuntos: unión, intersección y diagramas de Venn",
    "icfes": "Intersección, unión y contenencia de conjuntos",
    "nivel": "Nivel 3-4: organizar información de varias fuentes en una representación.",
    "idea": "Cuando dos grupos se solapan, quienes están en ambos se cuentan dos veces si sumas los grupos. Un diagrama de Venn evita contar doble.",
    "pasos": [
     "Dibuja dos círculos que se cruzan (A y B). El cruce es A ∩ B: los que están en ambos.",
     "Llena primero la intersección y luego los «solo A» = A − (A ∩ B) y «solo B» = B − (A ∩ B).",
     "Unión: |A ∪ B| = |A| + |B| − |A ∩ B|.",
     "Los que no están en ninguno = total − |A ∪ B|.",
     "«A o B» es la unión; «A y B» es la intersección; «solo A» excluye a los de B."
    ],
    "ejemplo": {
     "enunciado": "De 40 estudiantes, 25 juegan fútbol, 18 baloncesto y 8 ambos. ¿Cuántos no juegan ninguno?",
     "solucion": [
      "Unión: 25 + 18 − 8 = 35.",
      "Ninguno: 40 − 35 = 5."
     ]
    },
    "trampa": "Sumar los dos grupos sin restar la intersección (25 + 18 = 43 > 40, imposible)."
   },
   {
    "id": "conteo",
    "area": "Estadística",
    "name": "Conteo: principios de suma y multiplicación",
    "icfes": "Conteos que utilizan los principios de la suma y la multiplicación",
    "nivel": "Nivel 3: conteos con pocos pasos.",
    "idea": "Si una elección se hace en etapas independientes, las posibilidades se MULTIPLICAN. Si se elige una cosa u otra (excluyentes), se SUMAN.",
    "pasos": [
     "Divide la elección en etapas (camisa, pantalón, zapatos).",
     "Cuenta las opciones de cada etapa.",
     "Etapas que van juntas («y»): multiplica. 3 camisas × 2 pantalones = 6 combinaciones.",
     "Alternativas excluyentes («o»): suma. 4 rutas en bus o 3 en metro = 7 rutas.",
     "Si no se puede repetir, cada etapa tiene una opción menos que la anterior: 5 × 4 × 3."
    ],
    "ejemplo": {
     "enunciado": "Una placa tiene 2 letras (de 26) seguidas de 1 dígito (de 10), con repetición. ¿Cuántas placas hay?",
     "solucion": [
      "Etapas: letra, letra, dígito.",
      "26 × 26 × 10 = 6.760 placas."
     ]
    },
    "trampa": "Sumar cuando hay que multiplicar, o contar solo las filas de una tabla olvidando una característica que también varía."
   },
   {
    "id": "probabilidad",
    "area": "Estadística",
    "name": "Azar y probabilidad",
    "icfes": "Azar y probabilidad",
    "nivel": "Nivel 3: nociones básicas de probabilidad.",
    "idea": "Si todos los resultados son igual de posibles, probabilidad = casos favorables ÷ casos posibles. Siempre está entre 0 y 1 (0 % y 100 %).",
    "pasos": [
     "Cuenta los casos posibles (el total).",
     "Cuenta los casos favorables (los que cumplen lo pedido).",
     "Divide favorables ÷ posibles. Pásalo a porcentaje si las opciones están en %.",
     "«A o B» (excluyentes): suma los favorables de A y de B.",
     "Complemento: P(no A) = 1 − P(A). Útil cuando «no A» es más fácil de contar."
    ],
    "ejemplo": {
     "enunciado": "En una bolsa hay 3 bolas rojas, 5 azules y 2 verdes. ¿Probabilidad de sacar una que NO sea azul?",
     "solucion": [
      "Posibles: 3 + 5 + 2 = 10.",
      "Favorables (roja o verde): 3 + 2 = 5.",
      "P = 5/10 = 0,5 = 50 %."
     ]
    },
    "trampa": "Usar como total un subgrupo en vez del total de casos, o creer que lo ocurrido antes cambia la probabilidad de un evento independiente."
   },
   {
    "id": "muestreo",
    "area": "Estadística",
    "name": "Población, muestra y predicción",
    "icfes": "Población/muestra, nociones de inferencia muestral, error de estimación",
    "nivel": "Nivel 3: pronosticar un valor o intervalo a partir de tendencias.",
    "idea": "Una muestra permite estimar lo que pasa en la población, pero siempre con un margen de error. Con datos de azar se puede estimar un rango, nunca garantizar un valor exacto.",
    "pasos": [
     "Población: todo el grupo de interés. Muestra: la parte que se observó.",
     "Para extrapolar: proporción en la muestra × tamaño de la población.",
     "Una muestra sirve si representa a la población (elegida al azar, sin sesgo).",
     "Una estimación con error ± e da un intervalo: valor − e a valor + e.",
     "Desconfía de las opciones que dicen «seguro» o «exactamente» sobre un evento futuro aleatorio."
    ],
    "ejemplo": {
     "enunciado": "En una muestra de 200 votantes, 90 apoyan a un candidato. Si la ciudad tiene 50.000 votantes, ¿cuántos lo apoyarían aproximadamente?",
     "solucion": [
      "Proporción en la muestra: 90/200 = 0,45.",
      "Estimación: 0,45 × 50.000 = 22.500 votantes, aproximadamente."
     ]
    },
    "trampa": "Sacar conclusiones de una muestra sesgada (solo encuestar a un grupo) o afirmar con certeza un resultado aleatorio."
   },
   {
    "id": "areas",
    "area": "Geometría",
    "name": "Perímetros y áreas",
    "icfes": "Triángulos, círculos, paralelogramos y sus medidas",
    "nivel": "Nivel 3-4: resolver problemas con varias figuras y escalas.",
    "idea": "El perímetro es el borde (se mide en m); el área es la superficie (se mide en m²). Una figura compuesta se parte en figuras simples.",
    "pasos": [
     "Rectángulo: perímetro 2(b + h); área b × h.",
     "Triángulo: área (b × h) ÷ 2, con h perpendicular a la base.",
     "Círculo: perímetro 2πr; área πr² (r = diámetro ÷ 2).",
     "Figuras compuestas: suma las partes, o resta los huecos (pared − ventana).",
     "Escala 1:n: las longitudes se multiplican por n y las áreas por n²."
    ],
    "ejemplo": {
     "enunciado": "Una pared de 6 m × 2,5 m tiene una ventana de 1,5 m × 1 m. ¿Qué área se pinta?",
     "solucion": [
      "Pared: 6 × 2,5 = 15 m².",
      "Ventana: 1,5 × 1 = 1,5 m².",
      "A pintar: 15 − 1,5 = 13,5 m²."
     ]
    },
    "trampa": "Mezclar perímetro con área, usar el diámetro como radio, o aplicar la escala una sola vez a un área."
   },
   {
    "id": "volumenes",
    "area": "Geometría",
    "name": "Volúmenes y capacidad",
    "icfes": "Esferas, paralelepípedos rectos, cilindros y sus medidas",
    "nivel": "Nivel 4: reconocer qué datos son suficientes para calcular una medida.",
    "idea": "El volumen de un prisma o cilindro es área de la base × altura. 1 m³ equivale a 1.000 litros.",
    "pasos": [
     "Caja (paralelepípedo): largo × ancho × alto.",
     "Cilindro: π r² h.",
     "Esfera: (4/3) π r³.",
     "Si una medida lineal se multiplica por k, el volumen se multiplica por k³ (o por k² si solo cambia el radio del cilindro).",
     "Para preguntas de «¿son suficientes los datos?», revisa si falta alguna parte del objeto."
    ],
    "ejemplo": {
     "enunciado": "Un tanque cilíndrico tiene 2 m de diámetro y 3 m de altura. ¿Cuántos litros caben? (π ≈ 3,14)",
     "solucion": [
      "Radio: 2 ÷ 2 = 1 m.",
      "V = 3,14 × 1² × 3 = 9,42 m³.",
      "En litros: 9,42 × 1.000 = 9.420 L."
     ]
    },
    "trampa": "Usar el diámetro en vez del radio, o creer que duplicar el radio duplica el volumen (lo cuadruplica)."
   },
   {
    "id": "plano",
    "area": "Geometría",
    "name": "Plano cartesiano, ángulos y orientación",
    "icfes": "Sistema de coordenadas cartesianas; paralelismo y ortogonalidad entre rectas",
    "nivel": "Nivel 4: usar puntos de referencia en el plano con paralelismo y rotaciones.",
    "idea": "Un punto (x, y) se ubica avanzando x en horizontal y y en vertical. En rumbos, el norte es 0°, el este 90°, el sur 180° y el oeste 270°, medidos en sentido horario.",
    "pasos": [
     "Distancia horizontal entre dos puntos: diferencia de x. Vertical: diferencia de y.",
     "Distancia entre puntos: √((x₂ − x₁)² + (y₂ − y₁)²) (es Pitágoras).",
     "Rectas paralelas no se cruzan y tienen la misma inclinación; perpendiculares forman 90°.",
     "Dirección opuesta: suma o resta 180°.",
     "Girar a la derecha suma grados al rumbo; a la izquierda, los resta."
    ],
    "ejemplo": {
     "enunciado": "Un avión va con rumbo 240° y gira 90° a la izquierda. ¿Cuál es su nuevo rumbo y hacia dónde va?",
     "solucion": [
      "Izquierda resta: 240 − 90 = 150°.",
      "150° está entre el este (90°) y el sur (180°): va hacia el sureste."
     ]
    },
    "trampa": "Confundir el sentido de giro o el orden de las coordenadas (x primero, y después)."
   },
   {
    "id": "triangulos",
    "area": "Geometría",
    "name": "Triángulos: Pitágoras, desigualdad y semejanza",
    "icfes": "Triángulos y desigualdad triangular",
    "nivel": "Nivel 4: validar si un procedimiento o una medida es posible.",
    "idea": "En un triángulo rectángulo, c² = a² + b² (c es la hipotenusa). En cualquier triángulo, cada lado es menor que la suma de los otros dos.",
    "pasos": [
     "Pitágoras: hipotenusa = √(a² + b²); cateto = √(c² − b²).",
     "Desigualdad triangular: con lados a, b, c existe triángulo solo si a + b > c, a + c > b y b + c > a. Basta revisar que los dos menores sumen más que el mayor.",
     "Ternas útiles: 3-4-5, 6-8-10, 5-12-13.",
     "Triángulos semejantes tienen los lados proporcionales: sombra/altura es igual para objetos a la misma hora.",
     "La suma de los ángulos internos es 180°."
    ],
    "ejemplo": {
     "enunciado": "¿Se puede formar un triángulo con palos de 4 cm, 6 cm y 11 cm?",
     "solucion": [
      "Los dos menores: 4 + 6 = 10.",
      "10 no es mayor que 11, así que no se puede."
     ]
    },
    "trampa": "Aplicar Pitágoras a un triángulo que no es rectángulo, o sumar los cuadrados sin sacar la raíz."
   }
  ]
 }
}
