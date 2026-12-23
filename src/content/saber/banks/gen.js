// Banco GEN (portado de SepsLab). Generado por tools/saber/convertir-sepslab.
export const QUESTIONS = [
 {
  "id": "GEN-RC-Q01",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-01",
  "competencia": "Interpretación y representación",
  "contentArea": "Estadística",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "¿Cuál de los aparatos consume más energía en un día?",
  "options": [
   {
    "key": "A",
    "text": "La lavadora, porque es la de mayor potencia."
   },
   {
    "key": "B",
    "text": "El televisor."
   },
   {
    "key": "C",
    "text": "El computador."
   },
   {
    "key": "D",
    "text": "La nevera."
   }
  ],
  "correctOption": "D",
  "explanation": "La energía diaria es potencia × horas, no solo potencia. Nevera: 150 × 24 = 3.600 Wh. Computador: 200 × 6 = 1.200 Wh. Televisor: 100 × 5 = 500 Wh. Lavadora: 500 × 1 = 500 Wh. La nevera gana por lejos aunque no sea la de mayor potencia: la trampa de la opción A es quedarse mirando solo la columna de vatios.",
  "tags": [
   "energia",
   "producto-de-magnitudes",
   "lectura-de-tabla"
  ]
 },
 {
  "id": "GEN-RC-Q02",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-01",
  "competencia": "Formulación y ejecución",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "Si el kilovatio-hora (kWh) cuesta $ 800, ¿cuánto paga la familia al mes (30 días) solo por el computador?",
  "options": [
   {
    "key": "A",
    "text": "$ 14.400"
   },
   {
    "key": "B",
    "text": "$ 24.000"
   },
   {
    "key": "C",
    "text": "$ 28.800"
   },
   {
    "key": "D",
    "text": "$ 36.000"
   }
  ],
  "correctOption": "C",
  "explanation": "El computador gasta 200 W × 6 h = 1.200 Wh al día, que son 1,2 kWh (se divide entre 1.000 para pasar de Wh a kWh). En 30 días: 1,2 × 30 = 36 kWh. El costo es 36 × 800 = $ 28.800. El error típico es olvidar convertir a kWh y quedarse con un número 1.000 veces mayor, o multiplicar 36 × 1.000 y responder $ 36.000.",
  "tags": [
   "conversion-de-unidades",
   "costo",
   "kwh"
  ]
 },
 {
  "id": "GEN-RC-Q03",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-01",
  "competencia": "Argumentación",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "La familia discute cómo ahorrar energía. ¿Cuál de las siguientes afirmaciones está respaldada por los datos de la tabla?",
  "options": [
   {
    "key": "A",
    "text": "Reducir a la mitad el uso del computador ahorra más energía que apagar por completo el televisor."
   },
   {
    "key": "B",
    "text": "Apagar por completo el televisor ahorra más energía que reducir a la mitad el uso del computador."
   },
   {
    "key": "C",
    "text": "Dejar de usar la lavadora es la medida que más energía ahorra."
   },
   {
    "key": "D",
    "text": "Desconectar el televisor y la lavadora baja el consumo del hogar a menos de la mitad."
   }
  ],
  "correctOption": "A",
  "explanation": "Apagar el televisor ahorra sus 500 Wh diarios. Reducir el computador a la mitad ahorra la mitad de 1.200 Wh, es decir 600 Wh. Como 600 > 500, gana la segunda medida. C es falsa porque la lavadora solo aporta 500 Wh, igual que el televisor y menos que el computador. D es falsa: el total diario es 3.600 + 1.200 + 500 + 500 = 5.800 Wh, y apagar el televisor y la lavadora deja 4.800 Wh, que es más de la mitad (2.900 Wh). Para bajar de la mitad hay que desconectar la nevera, que por sí sola consume 3.600 Wh.",
  "tags": [
   "comparacion-de-escenarios",
   "ahorro-energetico",
   "validez-de-conclusiones"
  ]
 },
 {
  "id": "GEN-RC-Q04",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-02",
  "competencia": "Interpretación y representación",
  "contentArea": "Estadística",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "¿Cuántos estudiantes se transportan principalmente en bicicleta?",
  "options": [
   {
    "key": "A",
    "text": "20"
   },
   {
    "key": "B",
    "text": "120"
   },
   {
    "key": "C",
    "text": "240"
   },
   {
    "key": "D",
    "text": "600"
   }
  ],
  "correctOption": "C",
  "explanation": "El 20 % de 1.200 es 0,20 × 1.200 = 240 estudiantes. La opción A confunde el porcentaje con la cantidad de personas; la B corresponde al 10 %.",
  "tags": [
   "porcentaje",
   "lectura-de-tabla"
  ]
 },
 {
  "id": "GEN-RC-Q05",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-02",
  "competencia": "Formulación y ejecución",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Para el próximo año la universidad proyecta 1.500 estudiantes matriculados. Si los porcentajes de la tabla se mantuvieran iguales, ¿cuántos estudiantes MÁS que este año llegarían a pie?",
  "options": [
   {
    "key": "A",
    "text": "54"
   },
   {
    "key": "B",
    "text": "60"
   },
   {
    "key": "C",
    "text": "216"
   },
   {
    "key": "D",
    "text": "270"
   }
  ],
  "correctOption": "A",
  "explanation": "Hoy van a pie el 18 % de 1.200 = 216 estudiantes. El próximo año serían el 18 % de 1.500 = 270. La pregunta pide cuántos MÁS, así que la respuesta es la diferencia: 270 − 216 = 54. Las opciones C y D son los dos totales; quedarse con uno de ellos es el error más común cuando se lee rápido el enunciado.",
  "tags": [
   "porcentaje",
   "variacion-absoluta",
   "proyeccion"
  ]
 },
 {
  "id": "GEN-RC-Q06",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-02",
  "competencia": "Argumentación",
  "contentArea": "Estadística",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "La oficina de bienestar quiere usar esta encuesta para justificar una campaña de movilidad. ¿Cuál conclusión se puede sostener con los datos?",
  "options": [
   {
    "key": "A",
    "text": "Más de la mitad de los estudiantes se moviliza sin motor."
   },
   {
    "key": "B",
    "text": "El bus moviliza a más estudiantes que todos los demás medios juntos."
   },
   {
    "key": "C",
    "text": "Si se duplicara el uso de la bicicleta, superaría al bus."
   },
   {
    "key": "D",
    "text": "Quienes usan vehículo motorizado particular son menos que quienes llegan a pie."
   }
  ],
  "correctOption": "D",
  "explanation": "Vehículo motorizado particular es moto (12 %) más carro (5 %) = 17 %, que es menor que el 18 % que llega a pie. A es falsa: sin motor son bicicleta más a pie = 38 %, no más de la mitad. B es falsa: el bus tiene 45 % y los demás suman 55 %. C es falsa: duplicar la bicicleta da 40 %, que sigue por debajo del 45 % del bus.",
  "tags": [
   "validez-de-conclusiones",
   "agrupacion-de-categorias",
   "porcentaje"
  ]
 },
 {
  "id": "GEN-RC-Q07",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-03",
  "competencia": "Formulación y ejecución",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "Una persona consume 20 GB al mes. ¿Cuál plan le resulta más económico y cuánto paga?",
  "options": [
   {
    "key": "A",
    "text": "El plan A, $ 70.000"
   },
   {
    "key": "B",
    "text": "El plan B, $ 60.000"
   },
   {
    "key": "C",
    "text": "El plan B, $ 50.000"
   },
   {
    "key": "D",
    "text": "El plan C, $ 90.000"
   }
  ],
  "correctOption": "B",
  "explanation": "Con el plan A paga el cargo fijo más 10 GB adicionales (20 − 10): 40.000 + 10 × 3.000 = $ 70.000. Con el plan B no hay adicionales, porque 20 GB caben dentro de los 25 incluidos: paga solo el cargo fijo de $ 60.000. El plan C cuesta $ 90.000. El más barato es B con $ 60.000. La opción C es una trampa: con el plan B no se descuenta nada por consumir menos de lo incluido.",
  "tags": [
   "comparacion-de-planes",
   "costo-por-tramos"
  ]
 },
 {
  "id": "GEN-RC-Q08",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-03",
  "competencia": "Argumentación",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "¿Cuál es el menor consumo mensual a partir del cual el plan C sale más económico que el plan B?",
  "options": [
   {
    "key": "A",
    "text": "30 GB"
   },
   {
    "key": "B",
    "text": "40 GB"
   },
   {
    "key": "C",
    "text": "45 GB"
   },
   {
    "key": "D",
    "text": "55 GB"
   }
  ],
  "correctOption": "B",
  "explanation": "Para un consumo de g gigabytes con g > 25, el plan B cuesta 60.000 + 2.000 × (g − 25). Igualamos al plan C: 60.000 + 2.000(g − 25) = 90.000, entonces 2.000(g − 25) = 30.000, luego g − 25 = 15 y g = 40. En 40 GB exactos los dos cuestan lo mismo ($ 90.000); por encima de 40 GB el plan B se vuelve más caro y conviene el C. La palabra «menor» es la que decide la respuesta: 45 y 55 GB también son umbrales donde el C conviene, pero no son el más pequeño.",
  "tags": [
   "ecuacion-lineal",
   "punto-de-equilibrio",
   "modelacion"
  ]
 },
 {
  "id": "GEN-RC-Q09",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-03",
  "competencia": "Interpretación y representación",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "¿Cuál expresión representa el costo total mensual del plan A, en pesos, para un consumo de g gigabytes cuando g ≥ 10?",
  "options": [
   {
    "key": "A",
    "text": "40.000 + 3.000(g − 10)"
   },
   {
    "key": "B",
    "text": "40.000 + 3.000g"
   },
   {
    "key": "C",
    "text": "(40.000 + 3.000)g"
   },
   {
    "key": "D",
    "text": "40.000g + 3.000"
   }
  ],
  "correctOption": "A",
  "explanation": "El cargo fijo de $ 40.000 se paga completo y ya cubre los primeros 10 GB. Solo se cobran a $ 3.000 los gigabytes que pasan de 10, y esa cantidad es (g − 10). De ahí 40.000 + 3.000(g − 10). La opción B cobraría de nuevo los 10 GB ya incluidos.",
  "tags": [
   "modelacion-algebraica",
   "funcion-por-tramos",
   "traduccion-a-expresion"
  ]
 },
 {
  "id": "GEN-RC-Q10",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-04",
  "competencia": "Interpretación y representación",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "¿Cuál es la mediana de las notas del curso?",
  "options": [
   {
    "key": "A",
    "text": "3,0"
   },
   {
    "key": "B",
    "text": "3,25"
   },
   {
    "key": "C",
    "text": "3,45"
   },
   {
    "key": "D",
    "text": "3,5"
   }
  ],
  "correctOption": "B",
  "explanation": "La mediana exige ordenar primero: 2,0 — 2,5 — 3,0 — 3,0 — 3,0 — 3,5 — 4,0 — 4,0 — 4,5 — 5,0. Como son 10 datos (cantidad par), la mediana es el promedio de los dos centrales, que son el quinto (3,0) y el sexto (3,5): (3,0 + 3,5) / 2 = 3,25. La opción A es la moda y la C es la media; confundir las tres medidas es el error clásico de este tipo de pregunta.",
  "tags": [
   "mediana",
   "medidas-de-tendencia-central"
  ]
 },
 {
  "id": "GEN-RC-Q11",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-04",
  "competencia": "Formulación y ejecución",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "¿Qué porcentaje del curso aprobó el parcial?",
  "options": [
   {
    "key": "A",
    "text": "20 %"
   },
   {
    "key": "B",
    "text": "70 %"
   },
   {
    "key": "C",
    "text": "80 %"
   },
   {
    "key": "D",
    "text": "90 %"
   }
  ],
  "correctOption": "C",
  "explanation": "Aprueban quienes sacaron 3,0 o más: 3,0 — 3,0 — 3,0 — 3,5 — 4,0 — 4,0 — 4,5 — 5,0, es decir 8 estudiantes. Como el curso tiene 10, el porcentaje es 8/10 = 80 %. Reprobaron solo dos (2,0 y 2,5). Ojo con excluir los 3,0: el enunciado dice que se aprueba *con* 3,0, no por encima de 3,0 — ese descuido lleva a responder 50 %.",
  "tags": [
   "porcentaje",
   "frecuencia",
   "lectura-de-criterio"
  ]
 },
 {
  "id": "GEN-RC-Q12",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-04",
  "competencia": "Argumentación",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "El docente presenta los resultados al comité académico. ¿Cuál de estas afirmaciones es correcta según los datos?",
  "options": [
   {
    "key": "A",
    "text": "La mayoría del curso obtuvo una nota superior al promedio."
   },
   {
    "key": "B",
    "text": "La mitad del curso obtuvo 3,25 o menos."
   },
   {
    "key": "C",
    "text": "La nota más frecuente coincide con el promedio del curso."
   },
   {
    "key": "D",
    "text": "Más de la mitad del curso reprobó el parcial."
   }
  ],
  "correctOption": "B",
  "explanation": "El promedio es 34,5 / 10 = 3,45 y la mediana es 3,25. Por definición, la mediana parte el grupo en dos mitades: cinco estudiantes quedaron en 3,25 o menos (2,0 — 2,5 — 3,0 — 3,0 — 3,0) y cinco por encima. A es falsa: solo cuatro notas superan 3,45. C es falsa: la moda es 3,0 y el promedio 3,45. D es falsa: reprobaron dos de diez.",
  "tags": [
   "interpretacion-de-la-mediana",
   "validez-de-conclusiones",
   "media-vs-mediana"
  ]
 },
 {
  "id": "GEN-RC-Q13",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-05",
  "competencia": "Formulación y ejecución",
  "contentArea": "Geometría",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "¿Cuántos litros de agua puede almacenar el tanque lleno?",
  "options": [
   {
    "key": "A",
    "text": "3.140 litros"
   },
   {
    "key": "B",
    "text": "6.280 litros"
   },
   {
    "key": "C",
    "text": "9.420 litros"
   },
   {
    "key": "D",
    "text": "18.840 litros"
   }
  ],
  "correctOption": "C",
  "explanation": "El volumen del cilindro es π · r² · h. El diámetro es 2 m, así que el radio es 1 m (la mitad). Entonces V = 3,14 × 1² × 3 = 9,42 m³. Como 1 m³ equivale a 1.000 litros, son 9.420 litros. La opción D sale de calcular π × diámetro × altura (3,14 × 2 × 3), usando el diámetro donde va el radio, pero sin elevar al cuadrado.",
  "tags": [
   "volumen-del-cilindro",
   "radio-vs-diametro",
   "conversion-m3-litros"
  ]
 },
 {
  "id": "GEN-RC-Q14",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-05",
  "competencia": "Argumentación",
  "contentArea": "Geometría",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "El dueño quiere comprar un segundo tanque con el doble de diámetro pero la misma altura. ¿Qué pasa con la capacidad?",
  "options": [
   {
    "key": "A",
    "text": "Se duplica."
   },
   {
    "key": "B",
    "text": "Se triplica."
   },
   {
    "key": "C",
    "text": "Se cuadruplica."
   },
   {
    "key": "D",
    "text": "Se multiplica por ocho."
   }
  ],
  "correctOption": "C",
  "explanation": "En V = π · r² · h el radio está elevado al cuadrado. Si el diámetro se duplica, el radio también, y al elevarlo al cuadrado el volumen queda multiplicado por 2² = 4. Comprobación: radio 2 m da V = 3,14 × 4 × 3 = 37,68 m³, que es exactamente cuatro veces 9,42 m³. La opción A es el error de suponer que todo crece en proporción directa; la D solo valdría si también se duplicara la altura.",
  "tags": [
   "razon-de-semejanza",
   "efecto-del-cuadrado",
   "volumen"
  ]
 },
 {
  "id": "GEN-RC-Q15",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Interpretación y representación",
  "contentArea": "Geometría",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "En un plano a escala 1:50, una sala rectangular mide 8 cm por 6 cm. ¿Cuál es el área real de la sala?",
  "options": [
   {
    "key": "A",
    "text": "12 m²"
   },
   {
    "key": "B",
    "text": "24 m²"
   },
   {
    "key": "C",
    "text": "48 m²"
   },
   {
    "key": "D",
    "text": "1.200 m²"
   }
  ],
  "correctOption": "A",
  "explanation": "La escala 1:50 significa que 1 cm del plano son 50 cm reales. Entonces 8 cm → 400 cm = 4 m, y 6 cm → 300 cm = 3 m. El área real es 4 × 3 = 12 m². El error clásico es calcular el área en el plano (8 × 6 = 48 cm²) y multiplicarla por 50 una sola vez: al pasar de longitudes a áreas la escala se aplica al cuadrado, no una vez.",
  "tags": [
   "escala",
   "area",
   "proporcionalidad-cuadratica"
  ]
 },
 {
  "id": "GEN-RC-Q16",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-06",
  "competencia": "Interpretación y representación",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "¿Cuál fue el promedio mensual de ventas durante los cuatro meses?",
  "options": [
   {
    "key": "A",
    "text": "$ 1.350.000"
   },
   {
    "key": "B",
    "text": "$ 1.525.000"
   },
   {
    "key": "C",
    "text": "$ 1.600.000"
   },
   {
    "key": "D",
    "text": "$ 6.100.000"
   }
  ],
  "correctOption": "B",
  "explanation": "Se suman los cuatro totales y se divide entre 4: 1.500.000 + 1.200.000 + 2.400.000 + 1.000.000 = 6.100.000, y 6.100.000 / 4 = 1.525.000. La opción D es la suma sin dividir, que es el descuido más común: el promedio siempre reparte el total entre la cantidad de datos.",
  "tags": [
   "promedio",
   "media-aritmetica",
   "lectura-de-tabla"
  ]
 },
 {
  "id": "GEN-RC-Q17",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-06",
  "competencia": "Formulación y ejecución",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "¿Aproximadamente qué porcentaje de las ventas del periodo corresponde a marzo?",
  "options": [
   {
    "key": "A",
    "text": "39 %"
   },
   {
    "key": "B",
    "text": "40 %"
   },
   {
    "key": "C",
    "text": "46 %"
   },
   {
    "key": "D",
    "text": "60 %"
   }
  ],
  "correctOption": "A",
  "explanation": "La parte es marzo (2.400.000) y el todo es el periodo completo (6.100.000). El porcentaje es 2.400.000 / 6.100.000 = 0,393…, es decir cerca del 39 %. El error frecuente es dividir entre un total equivocado: si se divide entre 4.000.000 o entre la venta de otro mes, el resultado se dispara. Antes de dividir, pregúntese siempre cuál es el todo.",
  "tags": [
   "porcentaje",
   "parte-todo",
   "lectura-de-tabla"
  ]
 },
 {
  "id": "GEN-RC-Q18",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-06",
  "competencia": "Argumentación",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "El dueño quiere resumir el periodo en una frase para su contador. ¿Cuál de las siguientes afirmaciones es correcta según la tabla?",
  "options": [
   {
    "key": "A",
    "text": "Abril vendió la mitad de lo que vendió enero."
   },
   {
    "key": "B",
    "text": "Las ventas crecieron mes a mes durante todo el periodo."
   },
   {
    "key": "C",
    "text": "Febrero y abril juntos superaron las ventas de marzo."
   },
   {
    "key": "D",
    "text": "Marzo vendió el doble de lo que vendió febrero."
   }
  ],
  "correctOption": "D",
  "explanation": "Marzo vendió 2.400.000 y febrero 1.200.000: exactamente el doble. A es falsa, abril vendió 1.000.000 frente a 1.500.000 de enero, que son dos tercios y no la mitad. B es falsa porque febrero bajó respecto a enero y abril bajó respecto a marzo. C es falsa por poco: 1.200.000 + 1.000.000 = 2.200.000, que no alcanza los 2.400.000 de marzo — justamente el tipo de afirmación que parece cierta de ojo y hay que verificar sumando.",
  "tags": [
   "validez-de-conclusiones",
   "comparacion-de-magnitudes",
   "razon"
  ]
 },
 {
  "id": "GEN-RC-Q19",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-07",
  "competencia": "Formulación y ejecución",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Si el maestro necesita preparar 36 m³ de mezcla, ¿cuántos metros cúbicos de arena debe usar?",
  "options": [
   {
    "key": "A",
    "text": "6 m³"
   },
   {
    "key": "B",
    "text": "9 m³"
   },
   {
    "key": "C",
    "text": "12 m³"
   },
   {
    "key": "D",
    "text": "18 m³"
   }
  ],
  "correctOption": "C",
  "explanation": "La proporción 1 : 2 : 3 reparte la mezcla en 1 + 2 + 3 = 6 partes iguales. Cada parte mide 36 / 6 = 6 m³. La arena son 2 partes, o sea 2 × 6 = 12 m³. La opción A es el valor de una sola parte (el cemento) y la D es el de tres partes (la grava). La opción B sale de dividir entre 4 en vez de entre 6: el total de partes se obtiene sumando los tres números de la proporción, no contando los ingredientes.",
  "tags": [
   "proporcion",
   "reparto-proporcional",
   "mezclas"
  ]
 },
 {
  "id": "GEN-RC-Q20",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-07",
  "competencia": "Argumentación",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "El maestro solo dispone de 5 m³ de cemento y no puede conseguir más hoy. Manteniendo la proporción, ¿cuál es la mayor cantidad de mezcla que puede preparar?",
  "options": [
   {
    "key": "A",
    "text": "10 m³"
   },
   {
    "key": "B",
    "text": "15 m³"
   },
   {
    "key": "C",
    "text": "25 m³"
   },
   {
    "key": "D",
    "text": "30 m³"
   }
  ],
  "correctOption": "D",
  "explanation": "El cemento es 1 de las 6 partes de la mezcla. Si esa única parte vale 5 m³, entonces las 6 partes valen 6 × 5 = 30 m³. Es un problema de cuello de botella: el ingrediente que escasea fija el máximo, y aquí basta con multiplicar su volumen por el total de partes. Las opciones A y B salen de multiplicar por 2 o por 3, que son las proporciones de la arena y la grava, no el total.",
  "tags": [
   "proporcion",
   "restriccion-limitante",
   "escalamiento"
  ]
 },
 {
  "id": "GEN-RC-Q21",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-07",
  "competencia": "Interpretación y representación",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "¿Qué fracción del volumen total de la mezcla corresponde a la grava?",
  "options": [
   {
    "key": "A",
    "text": "1/6"
   },
   {
    "key": "B",
    "text": "1/4"
   },
   {
    "key": "C",
    "text": "1/3"
   },
   {
    "key": "D",
    "text": "1/2"
   }
  ],
  "correctOption": "D",
  "explanation": "La grava son 3 partes de un total de 6, y 3/6 se simplifica a 1/2. Conviene leer toda la proporción como fracciones del total: cemento 1/6, arena 2/6 = 1/3 y grava 3/6 = 1/2, que suman 1. La opción A corresponde al cemento y la C a la arena. La B sale de repartir entre 4 partes en vez de 6.",
  "tags": [
   "fracciones",
   "proporcion",
   "parte-todo"
  ]
 },
 {
  "id": "GEN-RC-Q22",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-08",
  "competencia": "Interpretación y representación",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "¿Cuál expresión representa el valor total de la carrera, en pesos, para un recorrido de k kilómetros?",
  "options": [
   {
    "key": "A",
    "text": "4.500 + 1.200k"
   },
   {
    "key": "B",
    "text": "1.200 + 4.500k"
   },
   {
    "key": "C",
    "text": "(4.500 + 1.200)k"
   },
   {
    "key": "D",
    "text": "1.200(k + 4.500)"
   }
  ],
  "correctOption": "A",
  "explanation": "El banderazo es un valor fijo: se paga una sola vez, sin importar la distancia, así que va solo, sin multiplicar por k. Lo que depende del recorrido es el cobro por kilómetro, y por eso 1.200 sí va multiplicado por k. La opción B intercambia los papeles de los dos valores. Las opciones C y D meterían el banderazo dentro del producto, es decir lo cobrarían en cada kilómetro, que es el error conceptual típico con funciones de la forma «cargo fijo más variable».",
  "tags": [
   "modelacion-algebraica",
   "funcion-lineal",
   "costo-fijo-y-variable"
  ]
 },
 {
  "id": "GEN-RC-Q23",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-08",
  "competencia": "Formulación y ejecución",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "Un pasajero pagó $ 22.500 por su carrera. ¿Cuántos kilómetros recorrió?",
  "options": [
   {
    "key": "A",
    "text": "12 km"
   },
   {
    "key": "B",
    "text": "14 km"
   },
   {
    "key": "C",
    "text": "15 km"
   },
   {
    "key": "D",
    "text": "18 km"
   }
  ],
  "correctOption": "C",
  "explanation": "Hay que deshacer el cobro paso a paso. Primero se descuenta el banderazo, porque no depende de la distancia: 22.500 − 4.500 = 18.000. Eso es lo que se pagó por kilómetros. Luego se divide entre la tarifa: 18.000 / 1.200 = 15 km. La opción D sale de dividir los 22.500 completos entre 1.200 (≈ 18,75) olvidando descontar el banderazo — el error más frecuente en este tipo de problema.",
  "tags": [
   "ecuacion-lineal",
   "operacion-inversa",
   "costo-fijo-y-variable"
  ]
 },
 {
  "id": "GEN-RC-Q24",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-08",
  "competencia": "Argumentación",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "Dos pasajeros hacen recorridos de 5 km y 10 km. ¿Es correcto afirmar que el segundo paga el doble que el primero?",
  "options": [
   {
    "key": "A",
    "text": "Sí, porque recorre el doble de kilómetros."
   },
   {
    "key": "B",
    "text": "No, paga menos del doble, porque el banderazo se cobra una sola vez en ambos casos."
   },
   {
    "key": "C",
    "text": "No, paga más del doble, porque la tarifa por kilómetro sube con la distancia."
   },
   {
    "key": "D",
    "text": "Sí, porque el valor de la carrera es directamente proporcional a la distancia."
   }
  ],
  "correctOption": "B",
  "explanation": "Comprobando: 5 km cuestan 4.500 + 6.000 = 10.500 y 10 km cuestan 4.500 + 12.000 = 16.500. El doble de 10.500 sería 21.000, así que el segundo paga bastante menos del doble. La razón es que el banderazo no se duplica: solo se duplica la parte variable. Las opciones A y D confunden proporcionalidad directa con cualquier relación creciente; una función con cargo fijo NO es directamente proporcional, porque al duplicar la entrada la salida no se duplica.",
  "tags": [
   "proporcionalidad-directa",
   "costo-fijo-y-variable",
   "validez-de-conclusiones"
  ]
 },
 {
  "id": "GEN-RC-Q25",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-09",
  "competencia": "Formulación y ejecución",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Si se elige un empleado al azar, ¿cuál es la probabilidad de que esté insatisfecho o muy insatisfecho?",
  "options": [
   {
    "key": "A",
    "text": "22,5 %"
   },
   {
    "key": "B",
    "text": "30 %"
   },
   {
    "key": "C",
    "text": "45 %"
   },
   {
    "key": "D",
    "text": "60 %"
   }
  ],
  "correctOption": "B",
  "explanation": "Los dos grupos se suman porque la pregunta dice «o»: 45 + 15 = 60 empleados. La probabilidad es esos 60 sobre el total de 200, es decir 60 / 200 = 0,30 = 30 %. La opción D toma el número 60 y lo lee directamente como porcentaje, que es la trampa: 60 es una cantidad de personas, no un porcentaje. La A corresponde solo a los insatisfechos (45 / 200).",
  "tags": [
   "probabilidad",
   "frecuencia-relativa",
   "union-de-eventos"
  ]
 },
 {
  "id": "GEN-RC-Q26",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-09",
  "competencia": "Interpretación y representación",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "¿Qué porcentaje de los empleados está satisfecho o muy satisfecho?",
  "options": [
   {
    "key": "A",
    "text": "15 %"
   },
   {
    "key": "B",
    "text": "35 %"
   },
   {
    "key": "C",
    "text": "45 %"
   },
   {
    "key": "D",
    "text": "50 %"
   }
  ],
  "correctOption": "D",
  "explanation": "Se suman las dos primeras filas: 30 + 70 = 100 empleados, sobre un total de 200, es decir 100 / 200 = 50 %. Las opciones A y B corresponden a cada fila por separado (30 / 200 = 15 % y 70 / 200 = 35 %); quedarse con una sola de las dos es el descuido más común cuando el enunciado agrupa categorías con «o».",
  "tags": [
   "porcentaje",
   "agrupacion-de-categorias",
   "lectura-de-tabla"
  ]
 },
 {
  "id": "GEN-RC-Q27",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-09",
  "competencia": "Argumentación",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "La gerencia quiere publicar que «la mayoría de los empleados está conforme con la cafetería». ¿Es válida esa afirmación según los datos?",
  "options": [
   {
    "key": "A",
    "text": "Sí, porque el grupo de satisfechos es el más numeroso de la tabla."
   },
   {
    "key": "B",
    "text": "Sí, porque los insatisfechos son apenas el 30 %."
   },
   {
    "key": "C",
    "text": "No, porque los empleados indiferentes deberían contarse como insatisfechos."
   },
   {
    "key": "D",
    "text": "No, porque quienes están conformes son exactamente la mitad, y la mitad no es una mayoría."
   }
  ],
  "correctOption": "D",
  "explanation": "«Mayoría» significa más de la mitad, y los conformes son exactamente 100 de 200: el 50 %, ni uno más. La opción B dice algo cierto —los insatisfechos son el 30 %— pero de ahí no se deduce que los conformes sean mayoría; que un grupo sea pequeño no vuelve mayoritario a otro, porque está el 20 % de indiferentes en medio. La opción C propone reasignar a los indiferentes a un grupo que no eligieron, lo que sería manipular los datos, no interpretarlos.",
  "tags": [
   "mayoria-vs-mitad",
   "validez-de-conclusiones",
   "interpretacion-de-encuestas"
  ]
 },
 {
  "id": "GEN-RC-Q28",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-10",
  "competencia": "Formulación y ejecución",
  "contentArea": "Geometría",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "¿Cuál es el área que realmente hay que pintar?",
  "options": [
   {
    "key": "A",
    "text": "12 m²"
   },
   {
    "key": "B",
    "text": "13,5 m²"
   },
   {
    "key": "C",
    "text": "15 m²"
   },
   {
    "key": "D",
    "text": "16,5 m²"
   }
  ],
  "correctOption": "B",
  "explanation": "Primero el área total de la pared: 6 × 2,5 = 15 m². Luego el área de la ventana, que no se pinta: 1,5 × 1 = 1,5 m². Se resta: 15 − 1,5 = 13,5 m². La opción C es la pared completa sin descontar la ventana, y la D suma la ventana en vez de restarla. Leer qué se descuenta y qué se agrega es la mitad del ejercicio.",
  "tags": [
   "area-de-rectangulo",
   "area-compuesta",
   "sustraccion-de-areas"
  ]
 },
 {
  "id": "GEN-RC-Q29",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-10",
  "competencia": "Argumentación",
  "contentArea": "Geometría",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "El pintor asegura que con un solo galón le alcanza para dar las dos manos de pintura. ¿Es correcto?",
  "options": [
   {
    "key": "A",
    "text": "No, porque dos manos exigen cubrir 27 m² y un galón solo rinde 20 m²."
   },
   {
    "key": "B",
    "text": "Sí, porque 13,5 m² es menos que los 20 m² que rinde el galón."
   },
   {
    "key": "C",
    "text": "Sí, porque la ventana reduce el área a menos de la mitad de la pared."
   },
   {
    "key": "D",
    "text": "No, porque se necesitan exactamente 1,35 galones y hay que comprar tres."
   }
  ],
  "correctOption": "A",
  "explanation": "El rendimiento del galón está dado POR MANO: 20 m² por mano. Dar dos manos sobre 13,5 m² equivale a cubrir 13,5 × 2 = 27 m², que supera los 20 m² del galón. La opción B es la trampa principal: compara el área de una sola mano contra el rendimiento y olvida que se piden dos. La D llega a la conclusión correcta por un camino equivocado — 27 / 20 = 1,35, así que hacen falta 2 galones, no 3; el redondeo es hacia arriba al entero siguiente, no dos enteros más.",
  "tags": [
   "rendimiento-por-unidad",
   "redondeo-al-alza",
   "validez-de-conclusiones"
  ]
 },
 {
  "id": "GEN-RC-Q30",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-10",
  "competencia": "Interpretación y representación",
  "contentArea": "Geometría",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "El dueño quiere poner moldura a lo largo de toda la base de la pared y además enmarcar el contorno completo de la ventana. ¿Cuántos metros lineales de moldura necesita?",
  "options": [
   {
    "key": "A",
    "text": "11 m"
   },
   {
    "key": "B",
    "text": "13,5 m"
   },
   {
    "key": "C",
    "text": "16 m"
   },
   {
    "key": "D",
    "text": "17 m"
   }
  ],
  "correctOption": "A",
  "explanation": "Son dos longitudes distintas que se suman. La base de la pared es un solo lado: 6 m. El contorno de la ventana es su perímetro: 2 × (1,5 + 1) = 5 m. Total: 6 + 5 = 11 m. La opción B es el área a pintar (13,5 m²), que ni siquiera tiene las mismas unidades — cuando una opción mezcla metros con metros cuadrados, se puede descartar sin calcular. Ojo con confundir «base» (un lado) con «perímetro de la pared» (los cuatro lados).",
  "tags": [
   "perimetro",
   "longitud-vs-area",
   "analisis-de-unidades"
  ]
 },
 {
  "id": "GEN-LC-Q01",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-01",
  "competencia": "Identifica contenidos locales",
  "contentArea": "Texto informativo - argumentativo",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "En el texto, la expresión «sin embargo» (segundo párrafo) sirve para",
  "options": [
   {
    "key": "A",
    "text": "agregar un argumento más a favor de lo que dicen los críticos."
   },
   {
    "key": "B",
    "text": "introducir información que contradice lo que acaban de sostener los críticos."
   },
   {
    "key": "C",
    "text": "señalar la causa de que el comercio se vea afectado."
   },
   {
    "key": "D",
    "text": "concluir la idea desarrollada en el primer párrafo."
   }
  ],
  "correctOption": "B",
  "explanation": "«Sin embargo» es un conector de contraste u oposición. El primer párrafo expone la posición de los críticos (peatonalizar asfixia al comercio) y el segundo la rebate con evidencia que apunta «en dirección contraria». La opción A confunde contraste con adición (sería «además»), y la C lo confunde con causa (sería «porque» o «por eso»). Ubicar la función del conector sin leer todo el párrafo es el atajo que falla aquí.",
  "tags": [
   "conectores",
   "contraste",
   "funcion-local"
  ]
 },
 {
  "id": "GEN-LC-Q02",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-01",
  "competencia": "Comprende articulación y sentido global",
  "contentArea": "Texto informativo - argumentativo",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "¿Cuál es la tesis que defiende el autor?",
  "options": [
   {
    "key": "A",
    "text": "Los automóviles particulares deberían prohibirse en todas las ciudades."
   },
   {
    "key": "B",
    "text": "El comercio del centro histórico está en crisis por culpa de la peatonalización."
   },
   {
    "key": "C",
    "text": "Peatonalizar el centro no perjudica al comercio, al contrario de lo que afirman sus críticos."
   },
   {
    "key": "D",
    "text": "Las personas con movilidad reducida deben ser exceptuadas de las restricciones vehiculares."
   }
  ],
  "correctOption": "C",
  "explanation": "La tesis es la afirmación central que el texto sostiene y respalda: que la evidencia contradice a quienes dicen que peatonalizar asfixia al comercio. La opción A exagera el alcance — el autor nunca pide prohibir carros en todas partes y de hecho reconoce excepciones. La B dice justo lo opuesto. La D es un detalle que el autor menciona en el tercer párrafo, no su tesis: confundir una concesión secundaria con la idea principal es el error más frecuente en este tipo de pregunta.",
  "tags": [
   "tesis",
   "sentido-global",
   "jerarquia-de-ideas"
  ]
 },
 {
  "id": "GEN-LC-Q03",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-01",
  "competencia": "Reflexiona y evalúa el contenido",
  "contentArea": "Texto informativo - argumentativo",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "¿Qué función cumple el tercer párrafo dentro de la argumentación del texto?",
  "options": [
   {
    "key": "A",
    "text": "Abandona la tesis inicial al reconocer que los críticos tenían razón."
   },
   {
    "key": "B",
    "text": "Reconoce objeciones legítimas para mostrar que su tesis no es absoluta, sin renunciar a ella."
   },
   {
    "key": "C",
    "text": "Introduce un tema nuevo que no se relaciona con lo anterior."
   },
   {
    "key": "D",
    "text": "Repite con otras palabras los datos de Pontevedra y Oslo."
   }
  ],
  "correctOption": "B",
  "explanation": "Es una concesión argumentativa: el autor admite costos de transición y casos en que el carro es necesario, pero cierra el párrafo advirtiendo que confundir esas excepciones con un argumento general «es precisamente el error que conviene evitar». Es decir, concede el detalle y defiende el fondo. La opción A malinterpreta la concesión como rendición — un texto que reconoce límites no está retractándose, está blindándose contra la objeción obvia.",
  "tags": [
   "concesion",
   "estructura-argumentativa",
   "evaluacion-del-texto"
  ]
 },
 {
  "id": "GEN-LC-Q04",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-02",
  "competencia": "Identifica contenidos locales",
  "contentArea": "Texto informativo - expositivo",
  "situationContext": "divulgacion-cientifica",
  "kind": "single-select",
  "prompt": "Según el texto, ¿qué ocurre durante el sueño con las conexiones entre neuronas que NO se usaron durante el día?",
  "options": [
   {
    "key": "A",
    "text": "Se refuerzan."
   },
   {
    "key": "B",
    "text": "Se debilitan."
   },
   {
    "key": "C",
    "text": "Se llenan de desechos metabólicos."
   },
   {
    "key": "D",
    "text": "Se mantienen exactamente igual."
   }
  ],
  "correctOption": "B",
  "explanation": "El texto lo dice de forma literal: «las conexiones entre neuronas que se usaron se refuerzan, y las que no, se debilitan». La opción A invierte los términos y la C mezcla esta idea con la del sistema glinfático, que es un proceso distinto descrito en la frase siguiente. Esta pregunta se responde solo con localizar el dato, sin inferir nada.",
  "tags": [
   "informacion-explicita",
   "localizacion",
   "lectura-literal"
  ]
 },
 {
  "id": "GEN-LC-Q05",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-02",
  "competencia": "Comprende articulación y sentido global",
  "contentArea": "Texto informativo - expositivo",
  "situationContext": "divulgacion-cientifica",
  "kind": "single-select",
  "prompt": "La expresión «Dicho de otro modo», con la que empieza el último párrafo, anuncia que lo que sigue",
  "options": [
   {
    "key": "A",
    "text": "contradice lo expuesto en los párrafos anteriores."
   },
   {
    "key": "B",
    "text": "aporta una prueba científica adicional."
   },
   {
    "key": "C",
    "text": "reformula en lenguaje figurado lo que ya se explicó técnicamente."
   },
   {
    "key": "D",
    "text": "plantea una duda que el texto deja sin resolver."
   }
  ],
  "correctOption": "C",
  "explanation": "«Dicho de otro modo» anuncia una reformulación: la misma idea, dicha distinto. El autor reemplaza la explicación técnica (consolidación sináptica y sistema glinfático) por una imagen cotidiana —«se queda despierto para hacer el aseo»— para que el lector no especializado la retenga. No hay información nueva ni contradicción: hay traducción.",
  "tags": [
   "reformulacion",
   "conectores",
   "recurso-divulgativo"
  ]
 },
 {
  "id": "GEN-LC-Q06",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-02",
  "competencia": "Reflexiona y evalúa el contenido",
  "contentArea": "Texto informativo - expositivo",
  "situationContext": "divulgacion-cientifica",
  "kind": "single-select",
  "prompt": "¿Cuál de los siguientes hallazgos debilitaría MÁS la idea central del texto?",
  "options": [
   {
    "key": "A",
    "text": "Comprobar que algunas personas necesitan dormir más horas que otras."
   },
   {
    "key": "B",
    "text": "Comprobar que el sistema glinfático también funciona, con menor intensidad, durante la vigilia."
   },
   {
    "key": "C",
    "text": "Comprobar que el cerebro consume menos glucosa mientras se duerme que despierto."
   },
   {
    "key": "D",
    "text": "Comprobar que las personas privadas de sueño consolidan la memoria igual de bien que quienes duermen."
   }
  ],
  "correctOption": "D",
  "explanation": "La idea central es que dormir es un estado activo y funcional, no un apagón. Si la memoria se consolidara igual sin dormir, se caería el pilar principal de esa afirmación. B no la debilita de verdad: el texto dice que el sistema glinfático «aumenta su actividad» durante el sueño profundo, lo que ya admite que funciona en otros momentos. C tampoco: consumir menos glucosa no implica estar inactivo. Para responder hay que preguntarse qué evidencia haría falsa la tesis, no cuál suena más técnica.",
  "tags": [
   "falsacion",
   "evaluacion-de-evidencia",
   "tesis"
  ]
 },
 {
  "id": "GEN-LC-Q07",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-03",
  "competencia": "Identifica contenidos locales",
  "contentArea": "Texto literario - narrativo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "La expresión «sin soltar la cartera, como si en cualquier momento alguien fuera a pedirle cuentas» sugiere que la abuela",
  "options": [
   {
    "key": "A",
    "text": "se sentía ajena y en guardia en ese lugar desconocido."
   },
   {
    "key": "B",
    "text": "temía que le robaran el dinero que llevaba."
   },
   {
    "key": "C",
    "text": "estaba apurada por regresar cuanto antes."
   },
   {
    "key": "D",
    "text": "desconfiaba de su propio nieto."
   }
  ],
  "correctOption": "A",
  "explanation": "La comparación «como si alguien fuera a pedirle cuentas» no habla de robo sino de tener que justificarse: la abuela se comporta como quien no termina de sentirse con derecho a estar ahí. Esa incomodidad prepara el contraste con el gesto final, cuando se agacha a probar el agua. La opción B se queda en el sentido más literal de «cartera» y pierde lo que la comparación realmente aporta.",
  "tags": [
   "inferencia-local",
   "comparacion",
   "caracterizacion"
  ]
 },
 {
  "id": "GEN-LC-Q08",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-03",
  "competencia": "Comprende articulación y sentido global",
  "contentArea": "Texto literario - narrativo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "¿Qué efecto produce que el relato termine con la frase «Y volvió al bus»?",
  "options": [
   {
    "key": "A",
    "text": "Deja claro que a la abuela el mar le pareció decepcionante."
   },
   {
    "key": "B",
    "text": "Indica que la familia tenía prisa por continuar el viaje."
   },
   {
    "key": "C",
    "text": "Anuncia que la historia continuará en otro lugar."
   },
   {
    "key": "D",
    "text": "Contrasta la enormidad del acontecimiento con la sobriedad de la reacción de la abuela."
   }
  ],
  "correctOption": "D",
  "explanation": "El relato construye un acontecimiento mayúsculo —ver el mar por primera vez a los setenta y tres años— y lo cierra con cuatro palabras y un gesto mínimo. Ese desajuste deliberado entre la magnitud del hecho y la economía de la reacción es el efecto buscado. La opción A sobreinterpreta: comprobar que el agua es salada no es decepción, es una forma concreta y muy suya de apropiarse del momento.",
  "tags": [
   "cierre-narrativo",
   "contraste",
   "sentido-global"
  ]
 },
 {
  "id": "GEN-LC-Q09",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-03",
  "competencia": "Reflexiona y evalúa el contenido",
  "contentArea": "Texto literario - narrativo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "El narrador nunca dice qué sintió la abuela. ¿Qué logra con esa decisión?",
  "options": [
   {
    "key": "A",
    "text": "Deja el relato incompleto, porque omite información necesaria."
   },
   {
    "key": "B",
    "text": "Obliga al lector a inferir la emoción a partir de los gestos, lo que intensifica la escena."
   },
   {
    "key": "C",
    "text": "Demuestra que el narrador no conocía bien a su abuela."
   },
   {
    "key": "D",
    "text": "Hace que el texto sea más informativo que literario."
   }
  ],
  "correctOption": "B",
  "explanation": "Es contención narrativa: al mostrar solo acciones observables —los zapatos puestos, el silencio largo, los dos dedos en el agua— el narrador traslada al lector el trabajo de nombrar la emoción, y lo que se infiere golpea más que lo que se declara. La opción A confunde omisión deliberada con vacío de información; en literatura, lo que se calla también significa.",
  "tags": [
   "contencion-narrativa",
   "inferencia",
   "intencion-del-autor"
  ]
 },
 {
  "id": "GEN-LC-Q10",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-04",
  "competencia": "Identifica contenidos locales",
  "contentArea": "Texto discontinuo - publicitario",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "¿Qué información aparece en la letra más pequeña del aviso?",
  "options": [
   {
    "key": "A",
    "text": "La tasa de interés y las condiciones del crédito."
   },
   {
    "key": "B",
    "text": "Que no se necesita codeudor."
   },
   {
    "key": "C",
    "text": "Que el crédito se aprueba en cinco minutos."
   },
   {
    "key": "D",
    "text": "El nombre de la entidad financiera."
   }
  ],
  "correctOption": "A",
  "explanation": "En la esquina inferior derecha, en letra muy pequeña y gris claro, están la tasa de 2,1 % mensual, el estudio de crédito y la remisión a términos y condiciones. Las opciones C y B corresponden a la letra grande y mediana, que es justamente lo contrario de lo que pregunta el enunciado.",
  "tags": [
   "informacion-explicita",
   "jerarquia-visual",
   "texto-discontinuo"
  ]
 },
 {
  "id": "GEN-LC-Q11",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-04",
  "competencia": "Comprende articulación y sentido global",
  "contentArea": "Texto discontinuo - publicitario",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "¿Qué relación hay entre el tamaño de las letras y la intención del aviso?",
  "options": [
   {
    "key": "A",
    "text": "Jerarquiza la información: destaca los beneficios y vuelve poco visible el costo."
   },
   {
    "key": "B",
    "text": "Es una decisión puramente estética, sin relación con el mensaje."
   },
   {
    "key": "C",
    "text": "Busca que el lector empiece a leer por la esquina inferior derecha."
   },
   {
    "key": "D",
    "text": "Indica que la tasa de interés es la información más importante del aviso."
   }
  ],
  "correctOption": "A",
  "explanation": "En un texto discontinuo el diseño también comunica. Lo que atrae va en lo más destacado: la rapidez, en letra grande y roja; «sin codeudor, sin filas, sin papeleo», en letra mediana. Lo que podría frenar la decisión —una tasa de 2,1 % mensual, que anualizada supera el 28 %— queda en gris claro y tamaño mínimo. La jerarquía visual no es neutral: dirige qué se lee primero y qué probablemente no se lea.",
  "tags": [
   "jerarquia-visual",
   "intencion-comunicativa",
   "texto-discontinuo"
  ]
 },
 {
  "id": "GEN-LC-Q12",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-04",
  "competencia": "Reflexiona y evalúa el contenido",
  "contentArea": "Texto discontinuo - publicitario",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "¿Cuál es la crítica más pertinente que se le puede hacer a esta pieza publicitaria?",
  "options": [
   {
    "key": "A",
    "text": "Que use la fotografía de una mujer joven en lugar de una persona mayor."
   },
   {
    "key": "B",
    "text": "Que no incluya el logotipo de la entidad en un lugar visible."
   },
   {
    "key": "C",
    "text": "Que presente la rapidez como el principal atributo del crédito mientras dificulta ver su costo real, lo que obstaculiza una decisión informada."
   },
   {
    "key": "D",
    "text": "Que prometa aprobación en cinco minutos, algo técnicamente imposible."
   }
  ],
  "correctOption": "C",
  "explanation": "La crítica tiene que apuntar a algo que el aviso efectivamente hace y que tenga consecuencias para el lector. El aviso no miente —la tasa está ahí—, pero la ubica donde es poco probable que se lea, mientras repite cuatro veces lo que facilita decir que sí. La opción D afirma algo que no se puede sostener con el aviso a la vista; evaluar críticamente no es acusar de falsedad, es identificar qué hace el texto con la información que sí tiene.",
  "tags": [
   "evaluacion-critica",
   "etica-publicitaria",
   "decision-informada"
  ]
 },
 {
  "id": "GEN-LC-Q13",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-05",
  "competencia": "Identifica contenidos locales",
  "contentArea": "Texto informativo - argumentativo",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "¿Qué dato utiliza el autor para cuestionar la «nostalgia» de quienes repiten la queja?",
  "options": [
   {
    "key": "A",
    "text": "Que los adolescentes leen cuatro horas diarias."
   },
   {
    "key": "B",
    "text": "Que a los jóvenes no se les enseña a desconfiar de lo que leen."
   },
   {
    "key": "C",
    "text": "Que el número de libros leídos al año ha bajado."
   },
   {
    "key": "D",
    "text": "Que en 1950 más de un tercio de los adultos del país no sabía leer."
   }
  ],
  "correctOption": "D",
  "explanation": "El autor anuncia que revisará dos cosas: la estadística y la nostalgia. Contra la estadística usa las cuatro horas diarias de lectura digital (opción A); contra la nostalgia usa el analfabetismo de 1950, para mostrar que la «época dorada» nunca existió. Hay que emparejar cada dato con el blanco al que apunta, no quedarse con el primero que aparece.",
  "tags": [
   "informacion-explicita",
   "relacion-dato-argumento"
  ]
 },
 {
  "id": "GEN-LC-Q14",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-05",
  "competencia": "Comprende articulación y sentido global",
  "contentArea": "Texto informativo - argumentativo",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "¿Cuál es el propósito principal del autor?",
  "options": [
   {
    "key": "A",
    "text": "Demostrar que los jóvenes leen más libros que las generaciones anteriores."
   },
   {
    "key": "B",
    "text": "Defender la lectura de novelas frente a la lectura digital."
   },
   {
    "key": "C",
    "text": "Cuestionar un diagnóstico repetido y reformular cuál es el problema de fondo."
   },
   {
    "key": "D",
    "text": "Denunciar el nivel de analfabetismo que había en el país en 1950."
   }
  ],
  "correctOption": "C",
  "explanation": "La estructura del texto lo revela: primero enuncia la queja común, luego desmonta sus dos apoyos y finalmente propone otro diagnóstico («el problema real no es… es que…»). La opción A le atribuye una afirmación que nunca hace —dice que leen mucho, no que lean más libros—. La D toma un dato auxiliar y lo convierte en el tema, cuando el analfabetismo de 1950 solo aparece como argumento contra la nostalgia.",
  "tags": [
   "proposito-del-autor",
   "estructura-argumentativa",
   "sentido-global"
  ]
 },
 {
  "id": "GEN-LC-Q15",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-05",
  "competencia": "Reflexiona y evalúa el contenido",
  "contentArea": "Texto informativo - argumentativo",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "El autor propone desplazar la discusión. ¿En qué consiste ese desplazamiento?",
  "options": [
   {
    "key": "A",
    "text": "De la lectura individual a la lectura colectiva."
   },
   {
    "key": "B",
    "text": "De la lectura en papel a la lectura en pantalla."
   },
   {
    "key": "C",
    "text": "De la responsabilidad de los jóvenes a la responsabilidad del Estado."
   },
   {
    "key": "D",
    "text": "De la cantidad de lectura a la capacidad de leer críticamente."
   }
  ],
  "correctOption": "D",
  "explanation": "El cierre lo formula directamente: el problema no es cuánto se lee, sino que «casi nunca les enseñamos a desconfiar de lo que leen». Es decir, pasa de medir volumen a exigir criterio. La opción B describe el soporte, que el autor usa como argumento pero no es el eje de su propuesta; la C introduce un actor —el Estado— que el texto nunca menciona, aunque el «enseñamos» sí señale una responsabilidad compartida de los adultos.",
  "tags": [
   "tesis-final",
   "lectura-critica",
   "evaluacion-de-la-propuesta"
  ]
 },
 {
  "id": "GEN-LC-Q16",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-06",
  "competencia": "Identifica contenidos locales",
  "contentArea": "Texto informativo - expositivo",
  "situationContext": "divulgacion-cientifica",
  "kind": "single-select",
  "prompt": "Según el texto, ¿cómo responde el organismo a la exposición sostenida al ruido?",
  "options": [
   {
    "key": "A",
    "text": "Aumenta la presión arterial y libera hormonas de estrés."
   },
   {
    "key": "B",
    "text": "Reduce progresivamente la capacidad auditiva hasta la sordera."
   },
   {
    "key": "C",
    "text": "Acorta la cantidad de horas que la persona duerme."
   },
   {
    "key": "D",
    "text": "Se adapta hasta dejar de reaccionar por completo."
   }
  ],
  "correctOption": "A",
  "explanation": "El primer párrafo lo enuncia de forma literal: el organismo «responde como ante una amenaza, con aumento de la presión arterial y liberación de hormonas de estrés». La opción C contradice el texto, que dice expresamente que quien vive junto a una avenida duerme las mismas horas. La D invierte la idea central del segundo párrafo: uno deja de notar el ruido, pero el cuerpo no deja de reaccionar.",
  "tags": [
   "informacion-explicita",
   "localizacion",
   "lectura-literal"
  ]
 },
 {
  "id": "GEN-LC-Q17",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-06",
  "competencia": "Comprende articulación y sentido global",
  "contentArea": "Texto informativo - expositivo",
  "situationContext": "divulgacion-cientifica",
  "kind": "single-select",
  "prompt": "Cuando el texto dice «Lo contraintuitivo es esto último», ¿a qué se está refiriendo?",
  "options": [
   {
    "key": "A",
    "text": "A que el ruido se considerara durante mucho tiempo una simple molestia."
   },
   {
    "key": "B",
    "text": "A que algunas ciudades hayan empezado a hacer mapas de ruido."
   },
   {
    "key": "C",
    "text": "A que el cuerpo reaccione al ruido incluso mientras la persona duerme y no lo percibe."
   },
   {
    "key": "D",
    "text": "A que existan pavimentos capaces de absorber sonido."
   }
  ],
  "correctOption": "C",
  "explanation": "«Esto último» remite a lo inmediatamente anterior, que es el cierre del primer párrafo: el cuerpo reacciona «incluso mientras la persona duerme y no es consciente del sonido». Y el segundo párrafo desarrolla justamente esa paradoja. Resolver un deíctico como «esto», «aquello» o «lo anterior» exige volver sobre la frase previa, no elegir la idea del texto que a uno le parezca más llamativa.",
  "tags": [
   "referencia-deictica",
   "cohesion",
   "articulacion"
  ]
 },
 {
  "id": "GEN-LC-Q18",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-06",
  "competencia": "Reflexiona y evalúa el contenido",
  "contentArea": "Texto informativo - expositivo",
  "situationContext": "divulgacion-cientifica",
  "kind": "single-select",
  "prompt": "El texto cierra diciendo que el ruido es «un asunto de salud, y no de cortesía». ¿Qué busca el autor con esa oposición final?",
  "options": [
   {
    "key": "A",
    "text": "Recomendar normas de buena convivencia entre vecinos."
   },
   {
    "key": "B",
    "text": "Señalar que las autoridades han sido descorteses con los ciudadanos."
   },
   {
    "key": "C",
    "text": "Reconocer que el problema del ruido ya está resuelto en las ciudades."
   },
   {
    "key": "D",
    "text": "Desplazar el ruido del terreno de los buenos modales al de la salud pública, donde sí se puede exigir."
   }
  ],
  "correctOption": "D",
  "explanation": "Todo el texto trabaja para ese cierre: si el ruido fuera cuestión de cortesía, bajarle el volumen sería un favor que se pide; si es cuestión de salud, es algo que se regula y se exige. La oposición no es decorativa, condensa el argumento. La opción A se queda justo en el marco que el autor quiere abandonar, y la C contradice el «falta todavía» de la última frase.",
  "tags": [
   "intencion-del-autor",
   "reencuadre",
   "cierre-argumentativo"
  ]
 },
 {
  "id": "GEN-LC-Q19",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-07",
  "competencia": "Identifica contenidos locales",
  "contentArea": "Texto literario - dramático",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "¿Cuánto tiempo lleva Marta con el sobre sin abrir cuando ocurre la escena?",
  "options": [
   {
    "key": "A",
    "text": "Desde la noche anterior."
   },
   {
    "key": "B",
    "text": "Unas nueve horas."
   },
   {
    "key": "C",
    "text": "Exactamente siete horas."
   },
   {
    "key": "D",
    "text": "El texto no da ninguna indicación de tiempo."
   }
  ],
  "correctOption": "B",
  "explanation": "El dato hay que armarlo con dos frases de Julián: «Son las siete de la noche» y «eso llegó a las diez de la mañana». De las diez a las siete van nueve horas, lo que además confirma su reproche de que lleva «todo el día de pie». La opción C confunde la hora que marca el reloj con la duración de la espera.",
  "tags": [
   "informacion-explicita",
   "inferencia-de-datos",
   "acotaciones"
  ]
 },
 {
  "id": "GEN-LC-Q20",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-07",
  "competencia": "Comprende articulación y sentido global",
  "contentArea": "Texto literario - dramático",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "¿Qué función cumple la acotación final, en la que Marta deja el sobre sobre la mesa y sale?",
  "options": [
   {
    "key": "A",
    "text": "Cierra la escena sin resolver la tensión, mostrando que Marta sigue sin poder enfrentar el sobre."
   },
   {
    "key": "B",
    "text": "Indica que Marta finalmente se decidió y abrió el sobre fuera de escena."
   },
   {
    "key": "C",
    "text": "Señala que Marta acepta el argumento de Julián y deja de preocuparse."
   },
   {
    "key": "D",
    "text": "Marca un cambio de escenario para la siguiente escena de la obra."
   }
  ],
  "correctOption": "A",
  "explanation": "La acotación dice tres cosas en orden: Marta mira el sobre, lo deja sin abrir y sale. Después viene «TELÓN», así que no hay escena siguiente: la obra termina exactamente en el punto de máxima tensión, sin que sepamos qué decía el sobre. La opción B afirma algo que el texto no dice —y que contradice el «sin abrir» explícito—; la D ignora la acotación de cierre.",
  "tags": [
   "acotaciones",
   "cierre-dramatico",
   "tension-no-resuelta"
  ]
 },
 {
  "id": "GEN-LC-Q21",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-07",
  "competencia": "Reflexiona y evalúa el contenido",
  "contentArea": "Texto literario - dramático",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "La obra nunca revela qué contiene el sobre. ¿Qué logra el autor con esa omisión?",
  "options": [
   {
    "key": "A",
    "text": "Deja la obra inconclusa por un descuido de construcción."
   },
   {
    "key": "B",
    "text": "Demuestra que el sobre no tenía ninguna importancia para los personajes."
   },
   {
    "key": "C",
    "text": "Concentra la atención en el miedo a saber, que funciona igual sea cual sea la noticia."
   },
   {
    "key": "D",
    "text": "Obliga al espectador a adivinar un dato sin el cual la escena no se entiende."
   }
  ],
  "correctOption": "C",
  "explanation": "El contenido del sobre es irrelevante para lo que la escena quiere mostrar: un resultado médico, una sentencia o una carta producirían la misma parálisis. Al no nombrarlo, el autor evita que el espectador se distraiga opinando sobre la noticia y lo deja mirando la conducta. La opción D se equivoca en el diagnóstico: la escena se entiende perfectamente sin ese dato, que es justo la prueba de que la omisión funciona.",
  "tags": [
   "omision-deliberada",
   "intencion-del-autor",
   "universalidad"
  ]
 },
 {
  "id": "GEN-LC-Q22",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-08",
  "competencia": "Identifica contenidos locales",
  "contentArea": "Texto discontinuo - historieta",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Según la descripción, ¿sobre qué está parado el hombre del megáfono?",
  "options": [
   {
    "key": "A",
    "text": "Sobre el hombro de las personas de la multitud."
   },
   {
    "key": "B",
    "text": "Sobre una tarima de madera sin ningún detalle particular."
   },
   {
    "key": "C",
    "text": "Sobre un montón de cinturones."
   },
   {
    "key": "D",
    "text": "Sobre una tarima hecha de fajos de billetes apilados."
   }
  ],
  "correctOption": "D",
  "explanation": "La descripción lo dice en una línea propia: «La tarima está hecha de fajos de billetes apilados». En un texto discontinuo, los elementos gráficos cargan tanto sentido como las palabras, y este en particular es el que vuelve crítica la caricatura. La opción B describe una tarima neutra y con eso desactiva toda la imagen.",
  "tags": [
   "informacion-explicita",
   "elementos-graficos",
   "texto-discontinuo"
  ]
 },
 {
  "id": "GEN-LC-Q23",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-08",
  "competencia": "Comprende articulación y sentido global",
  "contentArea": "Texto discontinuo - historieta",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "¿De qué depende principalmente el sentido crítico de la caricatura?",
  "options": [
   {
    "key": "A",
    "text": "De que el hombre esté sonriendo mientras habla."
   },
   {
    "key": "B",
    "text": "Del contraste entre lo que el hombre pide y aquello sobre lo que está parado."
   },
   {
    "key": "C",
    "text": "De que use un megáfono en lugar de un micrófono."
   },
   {
    "key": "D",
    "text": "De que la multitud esté dibujada con trazo simple."
   }
  ],
  "correctOption": "B",
  "explanation": "La caricatura funciona por choque entre dos informaciones simultáneas: el mensaje («apretarse el cinturón», o sea sacrificarse) y la base que sostiene a quien lo emite (una pila de billetes). Sin ese contraste quedaría un señor dando un discurso. Los demás elementos —la sonrisa, el megáfono, el trazo— refuerzan el tono, pero ninguno por sí solo produce la crítica.",
  "tags": [
   "ironia-visual",
   "contraste",
   "sentido-global"
  ]
 },
 {
  "id": "GEN-LC-Q24",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-08",
  "competencia": "Reflexiona y evalúa el contenido",
  "contentArea": "Texto discontinuo - historieta",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "¿Qué aporta el bocadillo pequeño que dice «¿Cuál cinturón?»?",
  "options": [
   {
    "key": "A",
    "text": "Señala que quienes deben sacrificarse ya no tienen de qué prescindir, lo que vuelve absurdo el llamado."
   },
   {
    "key": "B",
    "text": "Indica que la multitud no entendió la metáfora del orador."
   },
   {
    "key": "C",
    "text": "Sugiere que la gente quiere comprar cinturones y no puede."
   },
   {
    "key": "D",
    "text": "Muestra que el orador se equivocó de público al dar su discurso."
   }
  ],
  "correctOption": "A",
  "explanation": "La respuesta toma la metáfora al pie de la letra para desarmarla: apretarse el cinturón presupone tener uno, es decir, tener algo que recortar. Al preguntar «¿cuál?», la figura delgada revela que para ella no queda margen. La opción B confunde no entender con responder con ironía, que es lo opuesto. Que el bocadillo vaya en letra menuda refuerza quién tiene el megáfono y quién apenas alcanza a replicar.",
  "tags": [
   "ironia",
   "metafora-literalizada",
   "jerarquia-visual"
  ]
 },
 {
  "id": "GEN-LC-Q25",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-09",
  "competencia": "Identifica contenidos locales",
  "contentArea": "Texto informativo - argumentativo",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "¿Qué ejemplo usa el autor para mostrar que un mismo resultado puede implicar distinto mérito?",
  "options": [
   {
    "key": "A",
    "text": "Dos corredores que parten de la misma línea de salida."
   },
   {
    "key": "B",
    "text": "Dos estudiantes con el mismo puntaje, uno que estudió en una biblioteca y otro entre turnos de trabajo."
   },
   {
    "key": "C",
    "text": "Dos sociedades que miden el éxito de maneras distintas."
   },
   {
    "key": "D",
    "text": "Dos trabajadores con el mismo salario y distinta jornada."
   }
  ],
  "correctOption": "B",
  "explanation": "Es el único ejemplo concreto del texto y está en el segundo párrafo. La opción A toma la metáfora de la línea de salida, que el autor usa para explicar su idea, pero no es el ejemplo con el que la sustenta. Distinguir la imagen que ilustra un argumento del caso que lo respalda es exactamente lo que se evalúa aquí.",
  "tags": [
   "informacion-explicita",
   "ejemplo-vs-metafora"
  ]
 },
 {
  "id": "GEN-LC-Q26",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-09",
  "competencia": "Comprende articulación y sentido global",
  "contentArea": "Texto informativo - argumentativo",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "¿Cuál es la tesis del texto?",
  "options": [
   {
    "key": "A",
    "text": "El mérito individual no existe y todo depende del origen social."
   },
   {
    "key": "B",
    "text": "El esfuerzo de quienes estudian en condiciones difíciles no debería evaluarse."
   },
   {
    "key": "C",
    "text": "Las sociedades deberían dejar de medir resultados académicos."
   },
   {
    "key": "D",
    "text": "Confundir el resultado con el mérito oculta las condiciones desiguales en que ese resultado se produjo."
   }
  ],
  "correctOption": "D",
  "explanation": "El autor es explícito en el segundo párrafo: «El problema no es que el mérito no exista. Existe». Eso descarta de entrada la opción A, que es la caricatura habitual de este argumento. Lo que cuestiona es el método de medición —juzgar desde la línea de llegada ignorando la de salida—, no la existencia del mérito ni la utilidad de evaluar.",
  "tags": [
   "tesis",
   "sentido-global",
   "matiz-argumentativo"
  ]
 },
 {
  "id": "GEN-LC-Q27",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-09",
  "competencia": "Reflexiona y evalúa el contenido",
  "contentArea": "Texto informativo - argumentativo",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "¿Qué supuesto tiene que aceptar el lector para que el argumento del autor funcione?",
  "options": [
   {
    "key": "A",
    "text": "Que las condiciones de partida influyen de manera real en el resultado que alguien alcanza."
   },
   {
    "key": "B",
    "text": "Que ningún estudiante se esfuerza de verdad."
   },
   {
    "key": "C",
    "text": "Que los puntajes de los exámenes siempre están mal calculados."
   },
   {
    "key": "D",
    "text": "Que las bibliotecas garantizan mejores resultados que el trabajo."
   }
  ],
  "correctOption": "A",
  "explanation": "Todo el razonamiento se apoya en esa premisa: si las condiciones de partida fueran irrelevantes, medir desde la llegada sería perfectamente justo y el argumento se caería. Identificar el supuesto implícito es distinto de identificar la tesis — el supuesto es lo que el texto da por sentado sin discutirlo. Las opciones B y D le atribuyen afirmaciones que el autor nunca hace y que además contradicen su reconocimiento explícito del esfuerzo.",
  "tags": [
   "supuesto-implicito",
   "evaluacion-de-argumentos",
   "premisas"
  ]
 },
 {
  "id": "GEN-LC-Q28",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-10",
  "competencia": "Identifica contenidos locales",
  "contentArea": "Texto literario - narrativo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "¿Cuántas cajas de recibos dejó el padre?",
  "options": [
   {
    "key": "A",
    "text": "Tres."
   },
   {
    "key": "B",
    "text": "Veinte."
   },
   {
    "key": "C",
    "text": "Catorce."
   },
   {
    "key": "D",
    "text": "El relato no lo precisa."
   }
  ],
  "correctOption": "C",
  "explanation": "«Eran catorce cajas», dice el segundo párrafo. Las opciones A y B recogen otros números que sí aparecen en el texto pero se refieren a otra cosa: tres son los helados y los hermanos, y veinte son los años de antigüedad de algunos recibos. En las preguntas de dato puntual conviene verificar a qué está asociada cada cifra antes de elegirla.",
  "tags": [
   "informacion-explicita",
   "datos-numericos",
   "distractores-por-cifra"
  ]
 },
 {
  "id": "GEN-LC-Q29",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-10",
  "competencia": "Comprende articulación y sentido global",
  "contentArea": "Texto literario - narrativo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "¿Qué efecto produce que «Éramos tres hermanos» aparezca aislado en un párrafo de una sola línea?",
  "options": [
   {
    "key": "A",
    "text": "Obliga al lector a conectar esa frase con los tres helados del recibo y a deducir solo lo que el relato no dice."
   },
   {
    "key": "B",
    "text": "Introduce a los personajes secundarios antes de que aparezcan en la historia."
   },
   {
    "key": "C",
    "text": "Corrige un dato que el narrador había dado mal al principio."
   },
   {
    "key": "D",
    "text": "Marca un salto temporal hacia la infancia del narrador."
   }
  ],
  "correctOption": "A",
  "explanation": "El aislamiento tipográfico es el recurso: la frase queda sola para que el lector haga él mismo la cuenta —tres helados, tres hermanos— y entienda que el padre guardó el comprobante de una tarde cualquiera con sus hijos. El narrador nunca lo explica, y ahí está la fuerza. Si la frase fuera parte del párrafo anterior, el dato pasaría inadvertido.",
  "tags": [
   "estructura-tipografica",
   "inferencia",
   "elipsis"
  ]
 },
 {
  "id": "GEN-LC-Q30",
  "module": "LC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-LC-CTX-10",
  "competencia": "Reflexiona y evalúa el contenido",
  "contentArea": "Texto literario - narrativo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "La última frase llama al recibo «un papelito amarillo que no servía para nada». ¿Cómo debe entenderse esa afirmación?",
  "options": [
   {
    "key": "A",
    "text": "Literalmente: el narrador concluye que su hermana tenía razón en querer botar las cajas."
   },
   {
    "key": "B",
    "text": "Como ironía: el papel carece de valor práctico justo cuando acaba de adquirir un enorme valor afectivo."
   },
   {
    "key": "C",
    "text": "Como una crítica al desorden del padre, que acumulaba cosas inútiles."
   },
   {
    "key": "D",
    "text": "Como una señal de que los hermanos no lograron entender el gesto del padre."
   }
  ],
  "correctOption": "B",
  "explanation": "La frase dice una cosa y el relato muestra la contraria: si el papel no sirviera para nada, los hermanos no se habrían quedado sentados en el piso mirándolo. Esa distancia entre lo enunciado y lo mostrado es la ironía, y es también lo que permite al narrador expresar emoción sin declararla. Las opciones A y D leen la frase al pie de la letra y pierden todo lo que la escena construyó antes.",
  "tags": [
   "ironia",
   "lectura-no-literal",
   "contencion-narrativa"
  ]
 },
 {
  "id": "GEN-CC-Q01",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Conocimientos",
  "contentArea": "Participación y responsabilidad democrática",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "A una mujer embarazada su EPS le niega un procedimiento que el médico tratante ordenó como urgente. ¿Cuál es el mecanismo idóneo para proteger su derecho de forma inmediata?",
  "options": [
   {
    "key": "A",
    "text": "La acción de grupo."
   },
   {
    "key": "B",
    "text": "La acción popular."
   },
   {
    "key": "C",
    "text": "La acción de cumplimiento."
   },
   {
    "key": "D",
    "text": "La acción de tutela."
   }
  ],
  "correctOption": "D",
  "explanation": "La tutela (artículo 86 de la Constitución) protege derechos fundamentales —aquí la vida y la salud— de una persona concreta, la puede presentar cualquiera sin abogado ante cualquier juez, y debe fallarse en un máximo de 10 días. La acción popular protege derechos COLECTIVOS (ambiente sano, espacio público), no individuales. La de cumplimiento sirve para obligar a una autoridad a acatar una ley o un acto administrativo. La de grupo busca reparar un daño ya causado a varias personas, no evitar uno inminente.",
  "tags": [
   "accion-de-tutela",
   "derechos-fundamentales",
   "mecanismos-de-proteccion"
  ]
 },
 {
  "id": "GEN-CC-Q02",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Conocimientos",
  "contentArea": "Convivencia y paz",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Los habitantes de un barrio descubren que una fábrica está vertiendo residuos en la quebrada que atraviesa el sector, lo que afecta a toda la comunidad. ¿Cuál mecanismo corresponde a la naturaleza del derecho vulnerado?",
  "options": [
   {
    "key": "A",
    "text": "El derecho de petición."
   },
   {
    "key": "B",
    "text": "El habeas corpus."
   },
   {
    "key": "C",
    "text": "La acción popular."
   },
   {
    "key": "D",
    "text": "La acción de tutela individual de uno de los vecinos."
   }
  ],
  "correctOption": "C",
  "explanation": "El derecho a un ambiente sano es un derecho COLECTIVO, y el mecanismo diseñado para protegerlo es la acción popular (artículo 88 de la Constitución, reglamentada por la Ley 472 de 1998). Sirve además para prevenir el daño, no solo para repararlo. El habeas corpus protege únicamente la libertad personal (artículo 30). La tutela individual podría prosperar si se demuestra afectación directa a la salud de alguien en concreto, pero no es el mecanismo que corresponde a la naturaleza colectiva del daño.",
  "tags": [
   "accion-popular",
   "derechos-colectivos",
   "ambiente-sano"
  ]
 },
 {
  "id": "GEN-CC-Q03",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Conocimientos",
  "contentArea": "Participación y responsabilidad democrática",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "¿Cuál es el término general que tiene una entidad para resolver un derecho de petición, salvo que la ley fije uno especial?",
  "options": [
   {
    "key": "A",
    "text": "15 días hábiles."
   },
   {
    "key": "B",
    "text": "5 días hábiles."
   },
   {
    "key": "C",
    "text": "30 días calendario."
   },
   {
    "key": "D",
    "text": "2 meses."
   }
  ],
  "correctOption": "A",
  "explanation": "La Ley 1755 de 2015 fija 15 días hábiles como regla general. Hay dos términos especiales que conviene no confundir: las peticiones de documentos e información se resuelven en 10 días hábiles, y las consultas a las autoridades sobre materias de su competencia en 30 días hábiles. Si la entidad guarda silencio, se vulnera el derecho fundamental de petición (artículo 23 de la Constitución) y eso sí se reclama por tutela.",
  "tags": [
   "derecho-de-peticion",
   "terminos-legales",
   "ley-1755-2015"
  ]
 },
 {
  "id": "GEN-CC-Q04",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Conocimientos",
  "contentArea": "Participación y responsabilidad democrática",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Un ciudadano quiere denunciar que un funcionario de la alcaldía le exigió dinero para agilizar un trámite. ¿Cuál entidad adelanta la investigación DISCIPLINARIA contra ese servidor público?",
  "options": [
   {
    "key": "A",
    "text": "La Contraloría General de la República."
   },
   {
    "key": "B",
    "text": "La Defensoría del Pueblo."
   },
   {
    "key": "C",
    "text": "El Consejo Nacional Electoral."
   },
   {
    "key": "D",
    "text": "La Procuraduría General de la Nación."
   }
  ],
  "correctOption": "D",
  "explanation": "La Procuraduría ejerce el control disciplinario sobre la conducta de los servidores públicos. La Contraloría ejerce control FISCAL, es decir, vigila el buen manejo de los recursos públicos. La Defensoría del Pueblo promueve y defiende los derechos humanos, pero no sanciona funcionarios. Ojo con una cuarta vía que no está entre las opciones: si el hecho además es delito (concusión, cohecho), la investigación PENAL le corresponde a la Fiscalía, y ambos procesos pueden correr en paralelo.",
  "tags": [
   "organos-de-control",
   "procuraduria",
   "control-disciplinario"
  ]
 },
 {
  "id": "GEN-CC-Q05",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Conocimientos",
  "contentArea": "Participación y responsabilidad democrática",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Un grupo de ciudadanos está inconforme con la gestión de su mandatario local y quiere promover la revocatoria del mandato. ¿A cuáles cargos de elección popular aplica este mecanismo?",
  "options": [
   {
    "key": "A",
    "text": "Únicamente a alcaldes y gobernadores."
   },
   {
    "key": "B",
    "text": "A cualquier cargo de elección popular, incluido el de presidente."
   },
   {
    "key": "C",
    "text": "A alcaldes, gobernadores y congresistas."
   },
   {
    "key": "D",
    "text": "Solo a concejales y diputados."
   }
  ],
  "correctOption": "A",
  "explanation": "La revocatoria del mandato (artículo 103 de la Constitución, Ley 134 de 1994 y Ley 1757 de 2015) procede solo contra alcaldes y gobernadores, porque son los únicos elegidos mediante voto programático: el elector vota por un programa de gobierno y puede exigir cuentas sobre su incumplimiento. No aplica al presidente ni a los cuerpos colegiados como el Congreso, las asambleas o los concejos.",
  "tags": [
   "revocatoria-del-mandato",
   "voto-programatico",
   "mecanismos-de-participacion"
  ]
 },
 {
  "id": "GEN-CC-Q06",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Multiperspectivismo",
  "contentArea": "Convivencia y paz",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Una alcaldía decide reubicar a los vendedores ambulantes del centro histórico en una plaza de mercado nueva, construida en la periferia. ¿Con cuál afirmación estaría MÁS de acuerdo un vendedor que lleva veinte años trabajando en el centro?",
  "options": [
   {
    "key": "A",
    "text": "La reubicación solo funciona si garantiza que los compradores también lleguen al nuevo lugar."
   },
   {
    "key": "B",
    "text": "La reubicación es innecesaria porque el espacio público no le pertenece a nadie."
   },
   {
    "key": "C",
    "text": "Los comerciantes con local deberían pagar más impuestos para financiar la plaza nueva."
   },
   {
    "key": "D",
    "text": "El centro histórico debería cerrarse por completo a cualquier actividad comercial."
   }
  ],
  "correctOption": "A",
  "explanation": "Multiperspectivismo es poder reconstruir el razonamiento de un actor desde SUS intereses, no desde los propios. Para el vendedor lo que está en juego es su sustento diario, y un puesto sin clientela no es una solución: su preocupación central es la clientela, no la propiedad del espacio. La opción B no defiende su interés real: si el espacio no le pertenece a nadie, tampoco puede alegar un derecho exclusivo sobre él, y le quitaría la única garantía —un puesto asignado en la plaza— que sí protege su clientela. Las opciones C y D son posiciones de otros actores o simplemente contrarias a su propio beneficio.",
  "tags": [
   "perspectiva-de-actores",
   "espacio-publico",
   "vendedores-informales"
  ]
 },
 {
  "id": "GEN-CC-Q07",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Multiperspectivismo",
  "contentArea": "Pluralidad, identidad y valoración de las diferencias",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Una empresa obtiene licencia para un proyecto minero en una zona donde está asentada una comunidad indígena desde hace generaciones. La comunidad se opone. ¿Cuál sería el argumento central de la comunidad, en términos de sus derechos?",
  "options": [
   {
    "key": "A",
    "text": "Que la minería nunca genera empleo en las regiones donde se instala."
   },
   {
    "key": "B",
    "text": "Que se les debió garantizar la consulta previa, libre e informada antes de autorizar un proyecto que afecta su territorio."
   },
   {
    "key": "C",
    "text": "Que la empresa debería pagar un precio más alto por el terreno."
   },
   {
    "key": "D",
    "text": "Que las licencias ambientales deberían otorgarlas los municipios y no la nación."
   }
  ],
  "correctOption": "B",
  "explanation": "La consulta previa es un derecho fundamental de las comunidades étnicas, reconocido por el Convenio 169 de la OIT (incorporado al ordenamiento colombiano por la Ley 21 de 1991) y desarrollado por la Corte Constitucional. No es un trámite de notificación: implica un diálogo de buena fe antes de la decisión. Las opciones A, C y D plantean cuestiones económicas o administrativas que pueden ser discutibles, pero ninguna invoca el derecho específico que ampara a la comunidad por su condición étnica.",
  "tags": [
   "consulta-previa",
   "derechos-etnicos",
   "convenio-169-oit"
  ]
 },
 {
  "id": "GEN-CC-Q08",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Multiperspectivismo",
  "contentArea": "Convivencia y paz",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Un estudiante graba con su celular a un docente durante una discusión en clase y publica el video en redes sociales. El docente se queja ante la rectoría. ¿Cuál afirmación representa mejor la perspectiva del DOCENTE?",
  "options": [
   {
    "key": "A",
    "text": "Los estudiantes no deberían tener celulares en ningún espacio del colegio."
   },
   {
    "key": "B",
    "text": "Las redes sociales deberían prohibirse para los menores de edad."
   },
   {
    "key": "C",
    "text": "El estudiante debería ser expulsado de manera inmediata y definitiva."
   },
   {
    "key": "D",
    "text": "Difundir su imagen sin autorización, fuera de contexto, afecta su intimidad y su buen nombre."
   }
  ],
  "correctOption": "D",
  "explanation": "Se pide reconstruir la perspectiva del docente en términos de los derechos que él vería afectados: la intimidad y el buen nombre (artículo 15 de la Constitución), sobre todo porque un fragmento publicado fuera de contexto puede distorsionar lo ocurrido. Las opciones A, C y B son medidas o reclamos generales que alguien podría plantear, pero no articulan el interés concreto del docente en esta situación. Nótese que la situación plantea una tensión real entre derechos —libertad de expresión frente a intimidad—, y asumir la perspectiva de una parte no implica darle la razón.",
  "tags": [
   "intimidad",
   "buen-nombre",
   "tension-de-derechos",
   "convivencia-escolar"
  ]
 },
 {
  "id": "GEN-CC-Q09",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Multiperspectivismo",
  "contentArea": "Pluralidad, identidad y valoración de las diferencias",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Varias familias en situación de desplazamiento son reubicadas en un barrio popular. Algunos vecinos del barrio manifiestan su inconformidad en una reunión de la junta de acción comunal. ¿Cuál afirmación describe mejor la preocupación de esos vecinos, sin justificarla ni descalificarla?",
  "options": [
   {
    "key": "A",
    "text": "Consideran que las familias desplazadas no tienen derecho a vivir en el barrio."
   },
   {
    "key": "B",
    "text": "Temen que los servicios del barrio, que ya consideran insuficientes, se saturen aún más."
   },
   {
    "key": "C",
    "text": "Creen que el desplazamiento forzado es responsabilidad de las propias familias."
   },
   {
    "key": "D",
    "text": "Quieren que el Estado les pague una compensación económica por recibirlas."
   }
  ],
  "correctOption": "B",
  "explanation": "Describir una perspectiva no es lo mismo que avalarla. La opción B formula una preocupación material y verificable —cupos escolares, puestos de salud, acueducto— que es la razón que típicamente está detrás de este tipo de resistencia, y que permite buscar una solución (ampliar la oferta de servicios). Las opciones A y C atribuyen a los vecinos posiciones abiertamente discriminatorias: puede que algunos las sostengan, pero el enunciado no lo dice, y asumirlo de entrada cierra la posibilidad de mediar. Este es justo el ejercicio que evalúa multiperspectivismo: entender al otro con precisión antes de juzgarlo.",
  "tags": [
   "desplazamiento-forzado",
   "prejuicio",
   "perspectiva-de-actores"
  ]
 },
 {
  "id": "GEN-CC-Q10",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Argumentación",
  "contentArea": "Pluralidad, identidad y valoración de las diferencias",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "En una reunión de contratación, alguien se opone a vincular mujeres a una cuadrilla de obra diciendo: «No, porque aquí nunca han trabajado mujeres». ¿Cuál es el principal problema de ese argumento?",
  "options": [
   {
    "key": "A",
    "text": "Que toma la costumbre como si fuera una razón, sin decir nada sobre la capacidad de las candidatas."
   },
   {
    "key": "B",
    "text": "Que no cita ninguna norma laboral vigente."
   },
   {
    "key": "C",
    "text": "Que se expresa en un tono poco respetuoso."
   },
   {
    "key": "D",
    "text": "Que no propone una alternativa concreta de contratación."
   }
  ],
  "correctOption": "A",
  "explanation": "Es una apelación a la tradición: del hecho de que algo nunca haya ocurrido no se sigue que no deba ocurrir. El argumento no aporta ninguna razón sobre lo único relevante para una contratación, que es la idoneidad de quien aspira al cargo. Evaluar un argumento consiste en examinar si las premisas sostienen la conclusión, no si el tono fue cortés (opción C) o si se citaron normas (opción B): un argumento puede ser impecablemente educado y aun así no probar nada.",
  "tags": [
   "falacia-apelacion-a-la-tradicion",
   "evaluacion-de-argumentos",
   "discriminacion-laboral"
  ]
 },
 {
  "id": "GEN-CC-Q11",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Argumentación",
  "contentArea": "Participación y responsabilidad democrática",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "En el consejo estudiantil se discute una propuesta presentada por Camila. Un integrante responde: «No vale la pena escucharla, Camila perdió las elecciones el año pasado». ¿Qué falla tiene esta intervención?",
  "options": [
   {
    "key": "A",
    "text": "Propone una votación antes de terminar el debate."
   },
   {
    "key": "B",
    "text": "Presenta datos electorales que no fueron verificados."
   },
   {
    "key": "C",
    "text": "Interrumpe el orden del día establecido para la sesión."
   },
   {
    "key": "D",
    "text": "Descalifica a la persona en lugar de examinar la propuesta."
   }
  ],
  "correctOption": "D",
  "explanation": "Es un ataque ad hominem: se dirige a quien habla y no a lo que dice. Que Camila haya perdido una elección no aporta ninguna información sobre si su propuesta es buena o mala; una propuesta se evalúa por sus razones y sus consecuencias, no por el historial de quien la formula. La opción B se fija en la verificación del dato, pero el problema no es que el dato sea falso —puede ser cierto—: el problema es que es irrelevante para lo que se está discutiendo.",
  "tags": [
   "falacia-ad-hominem",
   "deliberacion",
   "evaluacion-de-argumentos"
  ]
 },
 {
  "id": "GEN-CC-Q12",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Argumentación",
  "contentArea": "Convivencia y paz",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Un concejal propone duplicar el pie de fuerza policial para reducir el hurto, y lo sustenta así: «En la ciudad vecina aumentaron la policía y el hurto bajó un 20 %». ¿Cuál es la principal debilidad de este sustento?",
  "options": [
   {
    "key": "A",
    "text": "Que no menciona cuánto costaría la medida."
   },
   {
    "key": "B",
    "text": "Que el 20 % es una reducción demasiado pequeña."
   },
   {
    "key": "C",
    "text": "Que la ciudad vecina tiene menos habitantes."
   },
   {
    "key": "D",
    "text": "Que un solo caso no permite concluir que el aumento de policía fue la causa de la reducción."
   }
  ],
  "correctOption": "D",
  "explanation": "Que dos hechos ocurran seguidos no demuestra que uno haya causado el otro. En la ciudad vecina pudieron intervenir otros factores al mismo tiempo —cambios en el reporte de denuncias, programas sociales, mejor iluminación, variaciones económicas—, y con un solo caso es imposible separarlos. Es el salto de correlación a causalidad, el error de razonamiento que con más frecuencia evalúa este módulo. La opción A señala una omisión real, pero es un problema de la propuesta, no de la validez del argumento.",
  "tags": [
   "correlacion-y-causalidad",
   "evidencia",
   "politica-publica"
  ]
 },
 {
  "id": "GEN-CC-Q13",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Pensamiento sistémico",
  "contentArea": "Convivencia y paz",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Un municipio prohíbe la circulación de motocicletas en el centro para reducir los accidentes. ¿Cuál efecto NO buscado debería anticipar la administración?",
  "options": [
   {
    "key": "A",
    "text": "Que los domiciliarios y mototaxistas, que dependen de la moto para trabajar, pierdan ingresos."
   },
   {
    "key": "B",
    "text": "Que disminuya el número de accidentes en el centro."
   },
   {
    "key": "C",
    "text": "Que aumente el precio de las motocicletas nuevas en el país."
   },
   {
    "key": "D",
    "text": "Que los peatones dejen de usar los puentes peatonales."
   }
  ],
  "correctOption": "A",
  "explanation": "Pensamiento sistémico es rastrear los efectos de una medida más allá de su objetivo declarado. La opción B es el efecto BUSCADO, no uno colateral. La A identifica a quienes dependen económicamente de ese medio de transporte y que quedarían afectados sin ser el blanco de la política: anticiparlo permite diseñar permisos o rutas alternas en lugar de generar un conflicto social. Las opciones C y D plantean consecuencias sin un mecanismo plausible que las conecte con la medida.",
  "tags": [
   "efectos-no-intencionados",
   "politica-publica",
   "movilidad"
  ]
 },
 {
  "id": "GEN-CC-Q14",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Pensamiento sistémico",
  "contentArea": "Convivencia y paz",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Un colegio adopta la regla de expulsar de manera definitiva a cualquier estudiante que participe en una pelea. ¿Cuál consecuencia sistémica debería evaluar la institución antes de aplicarla?",
  "options": [
   {
    "key": "A",
    "text": "Que el colegio reciba más solicitudes de matrícula al año siguiente."
   },
   {
    "key": "B",
    "text": "Que los estudiantes expulsados queden fuera del sistema educativo y que los conflictos se oculten en lugar de resolverse."
   },
   {
    "key": "C",
    "text": "Que los docentes tengan que dictar más horas de clase."
   },
   {
    "key": "D",
    "text": "Que los padres de familia deban asistir a más reuniones."
   }
  ],
  "correctOption": "B",
  "explanation": "La medida tiene dos efectos en cadena que apuntan contra su propio objetivo. Primero, expulsar sin alternativa expulsa del sistema educativo, que es justamente el entorno protector del menor. Segundo, una sanción máxima y automática desincentiva reportar: los estudiantes y hasta los docentes prefieren ocultar los episodios antes que activar una consecuencia desproporcionada, con lo cual el colegio pierde la información que necesita para intervenir. Esto es lo que la Ley 1620 de 2013 y su reglamentación buscan evitar: el manual de convivencia debe incluir medidas pedagógicas y protocolos (art. 21), y la gradualidad y la proporcionalidad de la sanción las impone la jurisprudencia constitucional, al exigir que el proceso sea pedagógico y no punitivo.",
  "tags": [
   "efectos-no-intencionados",
   "convivencia-escolar",
   "ley-1620-2013"
  ]
 },
 {
  "id": "GEN-CC-Q15",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Pensamiento sistémico",
  "contentArea": "Participación y responsabilidad democrática",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Una alcaldía crea un subsidio de transporte para personas de bajos ingresos, pero exige demostrar vinculación laboral formal para acceder a él. ¿Cuál es el efecto no deseado más grave de esa condición?",
  "options": [
   {
    "key": "A",
    "text": "Que el trámite de inscripción tarde varias semanas."
   },
   {
    "key": "B",
    "text": "Que las empresas tengan que expedir certificados laborales."
   },
   {
    "key": "C",
    "text": "Que excluya a los trabajadores informales, que suelen ser quienes más necesitan el subsidio."
   },
   {
    "key": "D",
    "text": "Que el subsidio deba renovarse cada año."
   }
  ],
  "correctOption": "C",
  "explanation": "El requisito filtra exactamente al revés de lo que pretende la política: en Colombia una parte muy grande del empleo es informal, y es ahí donde se concentran los ingresos más bajos e inestables. Al exigir formalidad, el subsidio termina llegando a quienes ya tienen la situación relativamente más estable y dejando por fuera a la población objetivo. Es un error de diseño clásico —el criterio de focalización contradice el propósito—, y detectarlo es justo lo que evalúa el pensamiento sistémico. Las demás opciones son inconvenientes administrativos, no fallas de fondo.",
  "tags": [
   "focalizacion",
   "informalidad-laboral",
   "diseno-de-politica-publica"
  ]
 },
 {
  "id": "GEN-CC-Q16",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Conocimientos",
  "contentArea": "Participación y responsabilidad democrática",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Existe una ley que obliga a todos los edificios públicos a contar con rampas de acceso para personas con movilidad reducida. La alcaldía de un municipio no la ha aplicado en ninguna de sus sedes, pese a los años transcurridos. ¿Cuál mecanismo está diseñado específicamente para obligar a la autoridad a cumplir una ley que ya existe?",
  "options": [
   {
    "key": "A",
    "text": "La acción popular."
   },
   {
    "key": "B",
    "text": "El derecho de petición."
   },
   {
    "key": "C",
    "text": "La acción de cumplimiento."
   },
   {
    "key": "D",
    "text": "La acción de grupo."
   }
  ],
  "correctOption": "C",
  "explanation": "La acción de cumplimiento (artículo 87 de la Constitución, Ley 393 de 1997) existe exactamente para esto: hacer efectiva una ley o un acto administrativo que la autoridad no aplica. La clave está en que la norma YA existe y nadie la discute; el problema es la omisión. La acción popular protegería un derecho colectivo pero no es el instrumento específico frente al incumplimiento normativo, y el derecho de petición solo obligaría a la alcaldía a responder, no a construir las rampas.",
  "tags": [
   "accion-de-cumplimiento",
   "omision-administrativa",
   "mecanismos-de-proteccion"
  ]
 },
 {
  "id": "GEN-CC-Q17",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Conocimientos",
  "contentArea": "Convivencia y paz",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "Una persona fue capturada y lleva más de 36 horas retenida sin haber sido puesta a disposición de un juez. ¿Cuál es el mecanismo constitucional previsto específicamente para proteger la libertad personal?",
  "options": [
   {
    "key": "A",
    "text": "La acción popular, para que cualquier ciudadano pueda defender ese derecho en nombre de la persona retenida."
   },
   {
    "key": "B",
    "text": "El habeas corpus."
   },
   {
    "key": "C",
    "text": "La acción de cumplimiento."
   },
   {
    "key": "D",
    "text": "El derecho de petición ante la Fiscalía."
   }
  ],
  "correctOption": "B",
  "explanation": "El habeas corpus (artículo 30 de la Constitución, Ley 1095 de 2006) es el mecanismo específico para la libertad personal cuando alguien está privado de ella de forma ilegal o la privación se prolonga de manera ilícita. El término de 36 horas viene del artículo 28: toda persona capturada debe ser puesta a disposición de un juez competente dentro de ese plazo. La acción popular protege derechos colectivos, no la libertad de una persona; la de cumplimiento sirve para hacer valer una ley o un acto administrativo, y el derecho de petición para solicitar información o una actuación. La tutela también podría invocarse, pero es subsidiaria: cuando la Constitución tiene un mecanismo específico para un derecho, ese mecanismo desplaza a la tutela.",
  "tags": [
   "habeas-corpus",
   "libertad-personal",
   "termino-de-36-horas"
  ]
 },
 {
  "id": "GEN-CC-Q18",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Conocimientos",
  "contentArea": "Participación y responsabilidad democrática",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Los habitantes de un municipio quieren que el concejo municipal los escuche directamente, en una sesión pública, sobre las obras que se van a realizar en su barrio. ¿Cuál mecanismo de participación corresponde?",
  "options": [
   {
    "key": "A",
    "text": "El referendo."
   },
   {
    "key": "B",
    "text": "El plebiscito."
   },
   {
    "key": "C",
    "text": "La consulta popular."
   },
   {
    "key": "D",
    "text": "El cabildo abierto."
   }
  ],
  "correctOption": "D",
  "explanation": "El cabildo abierto es una reunión pública del concejo municipal o de la junta administradora local en la que los habitantes pueden participar directamente para discutir asuntos de interés de la comunidad (artículo 103 de la Constitución, Ley 134 de 1994 y Ley 1757 de 2015). Es el único de los cuatro que consiste en deliberar cara a cara; los otros tres se resuelven en las urnas: el referendo aprueba o deroga una norma, el plebiscito respalda o rechaza una decisión del presidente y la consulta popular somete una pregunta general al voto. Detalle legal: el parágrafo del artículo 23 de la Ley 1757 de 2015 prohíbe que en el cabildo abierto se presenten iniciativas de ordenanza, acuerdo o resolución local; por eso el enunciado habla de una obra y no de un proyecto de norma.",
  "tags": [
   "cabildo-abierto",
   "mecanismos-de-participacion",
   "deliberacion"
  ]
 },
 {
  "id": "GEN-CC-Q19",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Conocimientos",
  "contentArea": "Participación y responsabilidad democrática",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "¿A cuál órgano le confía la Constitución la guarda de su integridad y supremacía?",
  "options": [
   {
    "key": "A",
    "text": "A la Corte Constitucional."
   },
   {
    "key": "B",
    "text": "A la Corte Suprema de Justicia."
   },
   {
    "key": "C",
    "text": "Al Consejo de Estado."
   },
   {
    "key": "D",
    "text": "A la Procuraduría General de la Nación."
   }
  ],
  "correctOption": "A",
  "explanation": "El artículo 241 lo dice con esas palabras: a la Corte Constitucional se le confía la guarda de la integridad y supremacía de la Constitución. Conviene no confundir las tres altas cortes: la Corte Suprema de Justicia es el máximo tribunal de la jurisdicción ordinaria (penal, civil, laboral), y el Consejo de Estado lo es de la jurisdicción contencioso-administrativa, es decir, de los litigios contra el Estado.",
  "tags": [
   "corte-constitucional",
   "altas-cortes",
   "estructura-del-estado"
  ]
 },
 {
  "id": "GEN-CC-Q20",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Multiperspectivismo",
  "contentArea": "Convivencia y paz",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Se proyecta una vía que conectaría por primera vez a un corregimiento aislado con la cabecera municipal, pero su trazado atravesaría los predios de varias familias campesinas. ¿Con cuál afirmación estaría MÁS de acuerdo un habitante del corregimiento aislado?",
  "options": [
   {
    "key": "A",
    "text": "Las familias campesinas no deberían recibir ninguna compensación por sus predios."
   },
   {
    "key": "B",
    "text": "La vía reduciría el tiempo para llegar a un hospital o a un colegio, que hoy es el principal problema del corregimiento."
   },
   {
    "key": "C",
    "text": "El proyecto debería cancelarse por completo para no afectar a nadie."
   },
   {
    "key": "D",
    "text": "La obra solo se justifica si la financia en su totalidad el gobierno nacional."
   }
  ],
  "correctOption": "B",
  "explanation": "El interés del habitante aislado es el acceso a servicios: salud, educación, mercado. La opción B formula ese interés en términos concretos y verificables. La A no defiende su interés, solo agrede el de la contraparte, y asumir que esa sería su posición es prejuzgar. La C corresponde a quien ya tiene conectividad y nada que ganar, y la D introduce una discusión de financiación que no es lo que está en juego para él. Reconstruir una perspectiva es identificar qué gana o pierde ese actor, no qué tan dura suena la afirmación.",
  "tags": [
   "perspectiva-de-actores",
   "infraestructura",
   "conflicto-de-intereses"
  ]
 },
 {
  "id": "GEN-CC-Q21",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Multiperspectivismo",
  "contentArea": "Pluralidad, identidad y valoración de las diferencias",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "El manual de convivencia de un colegio prohíbe que los estudiantes hombres usen el cabello largo. Un estudiante se niega a cortárselo y el colegio le impide entrar a clase. ¿Cuál sería el argumento central del estudiante en términos de sus derechos?",
  "options": [
   {
    "key": "A",
    "text": "Que el manual de convivencia no fue aprobado por el consejo directivo."
   },
   {
    "key": "B",
    "text": "Que cortarse el cabello le generaría un gasto económico."
   },
   {
    "key": "C",
    "text": "Que la medida restringe su libre desarrollo de la personalidad sin afectar el derecho de nadie más."
   },
   {
    "key": "D",
    "text": "Que otros colegios del municipio sí permiten el cabello largo."
   }
  ],
  "correctOption": "C",
  "explanation": "El libre desarrollo de la personalidad (artículo 16 de la Constitución) solo admite limitaciones cuando se afectan los derechos de los demás o el orden jurídico, y la longitud del cabello no afecta a nadie. La Corte Constitucional lo ha reiterado en varias sentencias de tutela frente a manuales de convivencia. Las opciones A y D podrían ser ciertas pero son argumentos de procedimiento o de comparación, no de derecho sustancial; impedirle entrar a clase, además, compromete su derecho a la educación.",
  "tags": [
   "libre-desarrollo-de-la-personalidad",
   "manual-de-convivencia",
   "derecho-a-la-educacion"
  ]
 },
 {
  "id": "GEN-CC-Q22",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Multiperspectivismo",
  "contentArea": "Convivencia y paz",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Un supermercado de cadena abre una sede frente a la plaza de mercado de un municipio pequeño. ¿Cuál afirmación representa mejor la perspectiva de los comerciantes de la plaza?",
  "options": [
   {
    "key": "A",
    "text": "Temen perder la clientela frente a un competidor que puede vender más barato por su volumen de compra."
   },
   {
    "key": "B",
    "text": "Consideran que ningún negocio nuevo debería abrir en el municipio."
   },
   {
    "key": "C",
    "text": "Creen que los consumidores no tienen derecho a elegir dónde comprar."
   },
   {
    "key": "D",
    "text": "Piensan que la plaza de mercado debería convertirse en un centro comercial."
   }
  ],
  "correctOption": "A",
  "explanation": "La preocupación real y verificable es competitiva: una cadena compra al por mayor y puede sostener precios más bajos que un puesto individual. La opción A nombra ese mecanismo. Las opciones B y C ponen en boca de los comerciantes posiciones extremas que nadie sostiene en esos términos y que, además, los dejarían sin interlocución posible. Entender una perspectiva con precisión es lo que permite buscar salidas —horarios, asociatividad para comprar en conjunto, denominación de origen— en lugar de un pulso de todo o nada.",
  "tags": [
   "perspectiva-de-actores",
   "competencia-economica",
   "comercio-local"
  ]
 },
 {
  "id": "GEN-CC-Q23",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Multiperspectivismo",
  "contentArea": "Convivencia y paz",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "La comunidad de una vereda se opone a que se construya allí el relleno sanitario del municipio. ¿Cuál afirmación representa mejor la perspectiva de la administración municipal?",
  "options": [
   {
    "key": "A",
    "text": "Que la vereda se opone por desinformación y basta con explicarle mejor el proyecto."
   },
   {
    "key": "B",
    "text": "Que los habitantes de la vereda deberían mudarse a la cabecera municipal."
   },
   {
    "key": "C",
    "text": "Que el municipio tiene la obligación legal de disponer sus residuos en algún lugar y las alternativas técnicamente viables son limitadas."
   },
   {
    "key": "D",
    "text": "Que el relleno no generará ningún impacto sobre la vereda."
   }
  ],
  "correctOption": "C",
  "explanation": "La administración enfrenta una obligación que no puede eludir: los residuos se generan todos los días y deben disponerse en algún sitio técnicamente apto, y los sitios aptos no abundan. Esa restricción, no el capricho, es lo que define su posición. Las opciones A y D son descalificaciones o negaciones que cualquier funcionario podría pronunciar, pero no son el argumento de fondo, y la D es además insostenible. Nótese que reconocer la posición de la administración no resuelve el conflicto: la comunidad tiene derecho a participar en la decisión y a que se evalúe el impacto.",
  "tags": [
   "perspectiva-de-actores",
   "gestion-de-residuos",
   "conflicto-ambiental"
  ]
 },
 {
  "id": "GEN-CC-Q24",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Multiperspectivismo",
  "contentArea": "Pluralidad, identidad y valoración de las diferencias",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Una empresa de domicilios por aplicación sostiene que sus repartidores son «colaboradores independientes» y no empleados. ¿Cuál afirmación representa mejor la perspectiva de un repartidor que trabaja diez horas diarias para esa plataforma?",
  "options": [
   {
    "key": "A",
    "text": "Que la aplicación debería cobrar comisiones más altas a los restaurantes."
   },
   {
    "key": "B",
    "text": "Que si la plataforma fija las tarifas, asigna los pedidos y puede desactivarlo, la autonomía que se le atribuye es más nominal que real."
   },
   {
    "key": "C",
    "text": "Que prefiere no tener seguridad social a cambio de mayor flexibilidad horaria."
   },
   {
    "key": "D",
    "text": "Que los repartidores deberían comprar sus propias motocicletas."
   }
  ],
  "correctOption": "B",
  "explanation": "El punto en disputa es si existe subordinación, que es el elemento que distingue un contrato laboral de uno de prestación de servicios. La opción B nombra los tres indicios concretos que la hacen discutible: quién fija el precio, quién distribuye el trabajo y quién puede terminar la relación. Esa es la perspectiva de quien asume los riesgos sin las garantías. La opción C existe entre repartidores reales, pero es la perspectiva de quien ya decidió aceptar el arreglo, no la de quien lo cuestiona; y las opciones A y D apuntan a otros actores.",
  "tags": [
   "subordinacion-laboral",
   "economia-de-plataformas",
   "perspectiva-de-actores"
  ]
 },
 {
  "id": "GEN-CC-Q25",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Argumentación",
  "contentArea": "Pluralidad, identidad y valoración de las diferencias",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "En una reunión alguien afirma: «Dos egresados de esa universidad falsificaron su hoja de vida, así que no deberíamos contratar a nadie que venga de allá». ¿Cuál es la principal falla del razonamiento?",
  "options": [
   {
    "key": "A",
    "text": "Que no menciona el nombre de la universidad."
   },
   {
    "key": "B",
    "text": "Que la falsificación de hojas de vida no es un delito grave."
   },
   {
    "key": "C",
    "text": "Que no propone un método alternativo de selección."
   },
   {
    "key": "D",
    "text": "Que extiende a todo un grupo una conclusión obtenida de dos casos aislados."
   }
  ],
  "correctOption": "D",
  "explanation": "Es una generalización apresurada: se salta de una muestra mínima y no representativa a una regla sobre miles de personas. Dos casos no dicen nada sobre la tasa real del grupo, y la medida propuesta además castiga a quienes no hicieron nada. La opción C señala una carencia práctica, pero evaluar un argumento consiste en examinar si las premisas sostienen la conclusión, no si el hablante ofreció además una solución. El remedio correcto es verificar cada hoja de vida, que es lo que debería hacerse con todas desde el principio.",
  "tags": [
   "generalizacion-apresurada",
   "evaluacion-de-argumentos",
   "discriminacion"
  ]
 },
 {
  "id": "GEN-CC-Q26",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Argumentación",
  "contentArea": "Participación y responsabilidad democrática",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "En una asamblea se discute si se le niega el uso del salón comunal a un grupo religioso minoritario del barrio. Alguien concluye: «Hagámoslo, porque la mayoría de los vecinos está de acuerdo». ¿Cuál es el problema de ese razonamiento?",
  "options": [
   {
    "key": "A",
    "text": "Que no se realizó una votación formal con tarjetón."
   },
   {
    "key": "B",
    "text": "Que la asamblea no tiene competencia para administrar el salón comunal."
   },
   {
    "key": "C",
    "text": "Que el respaldo mayoritario no convierte en legítima una medida que desconoce un derecho fundamental."
   },
   {
    "key": "D",
    "text": "Que no se consultó previamente a la alcaldía del municipio."
   }
  ],
  "correctOption": "C",
  "explanation": "Que muchos quieran algo no lo vuelve correcto: es la apelación a la mayoría. En un Estado constitucional los derechos fundamentales —aquí la libertad de cultos y la igualdad— funcionan justamente como límite a lo que una mayoría puede decidir; si pudieran someterse a votación, dejarían de ser derechos y serían concesiones. Las opciones A, B y D plantean cuestiones de procedimiento o de competencia que no tocan el fondo: aunque el trámite fuera impecable, la medida seguiría siendo discriminatoria.",
  "tags": [
   "falacia-ad-populum",
   "limites-de-la-mayoria",
   "libertad-de-cultos"
  ]
 },
 {
  "id": "GEN-CC-Q27",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Argumentación",
  "contentArea": "Convivencia y paz",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Una organización sostiene que un programa de becas mejoró la permanencia escolar en el municipio. ¿Cuál evidencia respaldaría MEJOR esa afirmación?",
  "options": [
   {
    "key": "A",
    "text": "Testimonios de tres estudiantes becados que dicen sentirse motivados."
   },
   {
    "key": "B",
    "text": "La comparación de las tasas de deserción entre estudiantes becados y un grupo similar sin beca, en el mismo periodo."
   },
   {
    "key": "C",
    "text": "El número total de becas entregadas durante el año."
   },
   {
    "key": "D",
    "text": "Una encuesta en la que los padres de familia dicen estar satisfechos con el programa."
   }
  ],
  "correctOption": "B",
  "explanation": "La afirmación es causal —la beca mejoró la permanencia—, así que hace falta un punto de comparación: qué habría pasado sin la beca. Comparar contra un grupo parecido en el mismo periodo controla los factores que afectan a todos por igual. La opción C mide esfuerzo, no resultado: entregar muchas becas no prueba que alguien se quedara en el colegio gracias a ellas. Las opciones A y D recogen percepciones, que son valiosas para entender el programa pero no establecen el efecto.",
  "tags": [
   "evidencia-causal",
   "grupo-de-comparacion",
   "evaluacion-de-politicas"
  ]
 },
 {
  "id": "GEN-CC-Q28",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Pensamiento sistémico",
  "contentArea": "Convivencia y paz",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Un municipio decide eliminar el programa de alimentación escolar para reducir gastos, argumentando que alimentar a los niños es responsabilidad de las familias. ¿Cuál consecuencia sistémica debería anticipar?",
  "options": [
   {
    "key": "A",
    "text": "Que aumente la inasistencia y la deserción, porque para muchas familias el almuerzo escolar es parte de la razón para enviar a los niños al colegio."
   },
   {
    "key": "B",
    "text": "Que los docentes exijan un aumento salarial."
   },
   {
    "key": "C",
    "text": "Que suba el precio de los alimentos en el municipio."
   },
   {
    "key": "D",
    "text": "Que se reduzca el número de colegios privados."
   }
  ],
  "correctOption": "A",
  "explanation": "El programa de alimentación escolar no solo nutre: también sostiene la asistencia, porque para hogares con ingresos ajustados el almuerzo garantizado es un incentivo concreto para mandar al niño al colegio. Quitarlo ahorra en una partida y genera costos mayores en otra —deserción, rezago, trabajo infantil—, que es el patrón clásico de un recorte que mira un solo renglón del presupuesto. Las opciones B, C y D proponen efectos sin un mecanismo que los conecte con la medida.",
  "tags": [
   "efectos-no-intencionados",
   "desercion-escolar",
   "recortes-presupuestales"
  ]
 },
 {
  "id": "GEN-CC-Q29",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Pensamiento sistémico",
  "contentArea": "Convivencia y paz",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Ante el aumento del hurto, un concejal propone como única medida endurecer las penas de cárcel. ¿Cuál consideración sistémica debería evaluarse antes de aprobarla?",
  "options": [
   {
    "key": "A",
    "text": "Que las cárceles tendrían que cambiar sus horarios de visita."
   },
   {
    "key": "B",
    "text": "Que el efecto disuasivo depende más de la probabilidad de ser capturado y juzgado que de la duración de la pena, y que el hacinamiento carcelario tiene costos propios."
   },
   {
    "key": "C",
    "text": "Que los jueces tendrían que trabajar más horas al día."
   },
   {
    "key": "D",
    "text": "Que habría que contratar más abogados defensores de oficio."
   }
  ],
  "correctOption": "B",
  "explanation": "Una pena solo disuade si quien delinque cree que lo van a atrapar: si la probabilidad de captura y condena es baja, subir la pena cambia poco el cálculo del infractor. Además, endurecer penas sin ampliar capacidad carcelaria agrava el hacinamiento, que genera sus propios problemas de derechos y de reincidencia. La opción D menciona una consecuencia real pero menor; la B nombra el mecanismo que determina si la medida funcionaría o no, que es lo que hay que evaluar antes de aprobarla.",
  "tags": [
   "efectos-no-intencionados",
   "politica-criminal",
   "disuasion"
  ]
 },
 {
  "id": "GEN-CC-Q30",
  "module": "CC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Pensamiento sistémico",
  "contentArea": "Participación y responsabilidad democrática",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Una ciudad decide que todos los trámites de la alcaldía se harán únicamente en línea, para agilizarlos y reducir costos. ¿Cuál efecto no deseado debería anticipar la administración?",
  "options": [
   {
    "key": "A",
    "text": "Que los funcionarios necesiten capacitación en informática."
   },
   {
    "key": "B",
    "text": "Que queden excluidas las personas sin conectividad o sin manejo de herramientas digitales, que suelen ser quienes más dependen de esos trámites."
   },
   {
    "key": "C",
    "text": "Que la página web reciba más visitas de las esperadas."
   },
   {
    "key": "D",
    "text": "Que se reduzca el consumo de papel en las oficinas."
   }
  ],
  "correctOption": "B",
  "explanation": "Digitalizar sin dejar un canal presencial convierte una mejora en una barrera para adultos mayores, habitantes de zonas sin cobertura y personas de bajos ingresos — justo quienes más necesitan subsidios, certificados y atención. La medida sería regresiva sin proponérselo. La opción D es un efecto buscado y positivo, no uno no deseado, y la A es un costo de implementación previsible y manejable. El diseño correcto mantiene la vía digital como opción, no como requisito.",
  "tags": [
   "brecha-digital",
   "efectos-no-intencionados",
   "acceso-a-servicios"
  ]
 },
 {
  "id": "GEN-IN-Q01",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 2",
  "contentArea": "Functional language",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "NO FOOD OR DRINKS BEYOND THIS POINT — Where would you most probably see this notice?",
  "options": [
   {
    "key": "A",
    "text": "On the door of a restaurant kitchen."
   },
   {
    "key": "B",
    "text": "At the entrance of a computer lab."
   },
   {
    "key": "C",
    "text": "In a supermarket aisle."
   },
   {
    "key": "D",
    "text": "At a bus station ticket office."
   }
  ],
  "correctOption": "B",
  "explanation": "«Beyond this point» significa «de este punto en adelante», así que el aviso marca la entrada a un espacio donde la comida y la bebida están prohibidas. Un laboratorio de cómputo es el caso típico: el riesgo es derramar líquido sobre los equipos. En una cocina de restaurante (A) o en un supermercado (C) la comida es precisamente lo que hay. Clave de la Parte 2: no traduzca palabra por palabra, pregúntese en qué lugar real tendría sentido ese aviso.",
  "tags": [
   "notices",
   "signs",
   "contexto-de-uso"
  ]
 },
 {
  "id": "GEN-IN-Q02",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 2",
  "contentArea": "Functional language",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "OUT OF ORDER — PLEASE USE THE STAIRS — What does this notice mean?",
  "options": [
   {
    "key": "A",
    "text": "The lift is not working at the moment."
   },
   {
    "key": "B",
    "text": "The stairs are closed for repairs."
   },
   {
    "key": "C",
    "text": "You must not run on the stairs."
   },
   {
    "key": "D",
    "text": "The building is closed to visitors."
   }
  ],
  "correctOption": "A",
  "explanation": "«Out of order» es una expresión fija que significa «fuera de servicio», «averiado». Si el aviso pide usar las escaleras, lo dañado es el ascensor (lift / elevator). La opción B invierte el sentido: si las escaleras estuvieran cerradas, el aviso no lo mandaría a usarlas. Vale la pena memorizar «out of order» tal cual: traducida literalmente («fuera de orden») no se entiende.",
  "tags": [
   "notices",
   "expresiones-fijas",
   "out-of-order"
  ]
 },
 {
  "id": "GEN-IN-Q03",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 2",
  "contentArea": "Vocabulary",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "APPLICATIONS CLOSE ON 30 APRIL. LATE SUBMISSIONS WILL NOT BE CONSIDERED. — What does this notice tell you?",
  "options": [
   {
    "key": "A",
    "text": "You will receive an answer on 30 April."
   },
   {
    "key": "B",
    "text": "You must send your application before the deadline or it will be rejected."
   },
   {
    "key": "C",
    "text": "You can still apply after 30 April if you explain why."
   },
   {
    "key": "D",
    "text": "The application fee must be paid on 30 April."
   }
  ],
  "correctOption": "B",
  "explanation": "«Applications close» indica el cierre de la convocatoria y «late submissions will not be considered» dice que lo que llegue tarde no se tendrá en cuenta. Juntas, significan que hay una fecha límite estricta. La opción C contradice directamente la segunda frase. Note el falso amigo: «application» aquí es «solicitud» o «postulación», no «aplicación» de celular.",
  "tags": [
   "notices",
   "deadline",
   "falsos-amigos"
  ]
 },
 {
  "id": "GEN-IN-Q04",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 2",
  "contentArea": "Functional language",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "PLEASE KEEP THIS AREA CLEAR AT ALL TIMES — EMERGENCY EXIT — What are you asked to do?",
  "options": [
   {
    "key": "A",
    "text": "Clean this area every day."
   },
   {
    "key": "B",
    "text": "Not to leave any objects blocking this space."
   },
   {
    "key": "C",
    "text": "Use this door only in an emergency."
   },
   {
    "key": "D",
    "text": "Stay in this area while you wait."
   }
  ],
  "correctOption": "B",
  "explanation": "«Keep clear» significa mantener despejado, es decir, no obstruir con objetos. La trampa está en la opción A: «clear» se parece a «clean», pero no es lo mismo — «clear» es despejado, «clean» es limpio. La opción C dice algo verdadero sobre una salida de emergencia, pero no es lo que el aviso pide: el aviso se dirige a quien podría dejar algo estorbando, no a quien va a usar la puerta.",
  "tags": [
   "notices",
   "keep-clear",
   "pares-confundibles"
  ]
 },
 {
  "id": "GEN-IN-Q05",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 3",
  "contentArea": "Functional language",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Complete the conversation.\n\nAndrea: I'm really sorry, I forgot to bring the report.\nCarlos: ______",
  "options": [
   {
    "key": "A",
    "text": "Don't worry, you can send it to me by email this afternoon."
   },
   {
    "key": "B",
    "text": "Yes, you did. Thank you very much."
   },
   {
    "key": "C",
    "text": "I'm glad to hear that."
   },
   {
    "key": "D",
    "text": "Congratulations on your work."
   }
  ],
  "correctOption": "A",
  "explanation": "Andrea se disculpa por un olvido, así que la respuesta esperada es restarle importancia y ofrecer una salida. «Don't worry» es la fórmula estándar para responder a una disculpa. Las opciones C y D responden a una buena noticia, no a una disculpa, y la B es incoherente con lo que acaba de decir Andrea. En la Parte 3 el truco es identificar primero qué FUNCIÓN cumple lo que dijo la primera persona: disculparse, invitar, pedir permiso, agradecer.",
  "tags": [
   "dialogue",
   "responder-a-disculpas",
   "funciones-comunicativas"
  ]
 },
 {
  "id": "GEN-IN-Q06",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 3",
  "contentArea": "Functional language",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Complete the conversation.\n\nAndrea: How was your trip?\nJuan: ______",
  "options": [
   {
    "key": "A",
    "text": "It was fine, thanks. I didn't expect the traffic to be so bad."
   },
   {
    "key": "B",
    "text": "I went there last year, in December."
   },
   {
    "key": "C",
    "text": "I am going there next Tuesday."
   },
   {
    "key": "D",
    "text": "Yes, please. I would like to."
   }
  ],
  "correctOption": "A",
  "explanation": "«How was…?» pide una VALORACIÓN de algo que ya ocurrió, así que la respuesta tiene que evaluar la experiencia: «It was fine, thanks». Las otras tres opciones responden a otra pregunta distinta: B da una fecha (responde a «when»), C habla de un plan futuro (responde a «when» de nuevo) y D acepta una oferta (responde a «would you like…?»). Fíjese en la pregunta antes de elegir: si la primera intervención no es una oferta ni una pregunta de fecha, no puede ser «Yes, please» ni un adverbio de tiempo.",
  "tags": [
   "would-you-mind",
   "permiso",
   "respuesta-invertida"
  ]
 },
 {
  "id": "GEN-IN-Q07",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 3",
  "contentArea": "Grammar",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Complete the conversation.\n\nInterviewer: How long have you been working in this field?\nCandidate: ______",
  "options": [
   {
    "key": "A",
    "text": "In 2022."
   },
   {
    "key": "B",
    "text": "Two years ago."
   },
   {
    "key": "C",
    "text": "Since 2022."
   },
   {
    "key": "D",
    "text": "Next year."
   }
  ],
  "correctOption": "C",
  "explanation": "«How long have you been…?» usa present perfect continuous y pregunta por una acción que empezó en el pasado y SIGUE ocurriendo. Se responde con «since» + punto de inicio (since 2022, since March) o con «for» + duración (for two years). «Ago» (opción B) solo acompaña al pasado simple terminado: «I started two years ago». La opción A sirve para «When did you start?», que es otra pregunta.",
  "tags": [
   "present-perfect-continuous",
   "since-vs-for",
   "ago"
  ]
 },
 {
  "id": "GEN-IN-Q08",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 3",
  "contentArea": "Functional language",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Complete the conversation.\n\nLaura: I'm afraid I can't attend the meeting on Friday.\nManager: ______",
  "options": [
   {
    "key": "A",
    "text": "That's great news. Thank you for telling me."
   },
   {
    "key": "B",
    "text": "You're welcome. See you on Friday."
   },
   {
    "key": "C",
    "text": "Never mind, I'll see you there."
   },
   {
    "key": "D",
    "text": "That's a shame. Could we reschedule it for Monday?"
   }
  ],
  "correctOption": "D",
  "explanation": "«I'm afraid…» introduce una mala noticia de forma cortés. La reacción natural es lamentarlo («That's a shame») y proponer una solución. La opción C se contradice: si Laura no puede ir, no se verán allí. La A celebra una mala noticia. Ojo con «I'm afraid»: no significa que la persona tenga miedo, es una fórmula de cortesía equivalente a «me temo que…».",
  "tags": [
   "im-afraid",
   "mala-noticia",
   "proponer-alternativa"
  ]
 },
 {
  "id": "GEN-IN-Q09",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-01",
  "competencia": "Parte 4",
  "contentArea": "Vocabulary",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Choose the best option for gap (1).",
  "options": [
   {
    "key": "A",
    "text": "require"
   },
   {
    "key": "B",
    "text": "ask"
   },
   {
    "key": "C",
    "text": "demand"
   },
   {
    "key": "D",
    "text": "apply"
   }
  ],
  "correctOption": "D",
  "explanation": "La colocación fija es «to apply FOR a position» (postularse a un cargo), y la preposición «for» que aparece después del espacio lo confirma. «Ask for» existe, pero significa pedir algo que se entrega, no postularse. «Demand» es exigir, demasiado fuerte y descortés en una carta de presentación. «Require» significa requerir y además necesitaría otra estructura.",
  "tags": [
   "cloze",
   "apply-for",
   "colocaciones"
  ]
 },
 {
  "id": "GEN-IN-Q10",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-01",
  "competencia": "Parte 4",
  "contentArea": "Vocabulary",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Choose the best option for gap (2).",
  "options": [
   {
    "key": "A",
    "text": "finished"
   },
   {
    "key": "B",
    "text": "passed"
   },
   {
    "key": "C",
    "text": "graduated"
   },
   {
    "key": "D",
    "text": "left"
   }
  ],
  "correctOption": "C",
  "explanation": "«To graduate FROM university» es la expresión exacta para graduarse, y de nuevo la preposición «from» que sigue al espacio es la pista. «Finished» pediría «finished university» sin preposición. «Passed» se usa con exámenes o materias («I passed the exam»), no con la universidad entera. «Left university» significa abandonar los estudios, justo lo contrario de lo que quiere decir un aspirante.",
  "tags": [
   "cloze",
   "graduate-from",
   "preposiciones"
  ]
 },
 {
  "id": "GEN-IN-Q11",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-01",
  "competencia": "Parte 4",
  "contentArea": "Vocabulary",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Choose the best option for gap (3).",
  "options": [
   {
    "key": "A",
    "text": "realized"
   },
   {
    "key": "B",
    "text": "developed"
   },
   {
    "key": "C",
    "text": "assisted"
   },
   {
    "key": "D",
    "text": "fabricated"
   }
  ],
  "correctOption": "B",
  "explanation": "Aquí hay tres falsos amigos juntos, y por eso esta pregunta vale doble como repaso. «Realize» NO es realizar: significa darse cuenta. «Assist» NO es asistir a un lugar: significa ayudar (asistir a un evento es «attend»). «Fabricate» NO es fabricar en el sentido neutro: significa inventar o falsificar. La palabra correcta para hablar de crear software es «develop».",
  "tags": [
   "cloze",
   "falsos-amigos",
   "realize-assist-fabricate"
  ]
 },
 {
  "id": "GEN-IN-Q12",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-01",
  "competencia": "Parte 4",
  "contentArea": "Vocabulary",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Choose the best option for gap (4).",
  "options": [
   {
    "key": "A",
    "text": "actually"
   },
   {
    "key": "B",
    "text": "hardly"
   },
   {
    "key": "C",
    "text": "immediately"
   },
   {
    "key": "D",
    "text": "lately"
   }
  ],
  "correctOption": "C",
  "explanation": "El aspirante informa desde cuándo puede empezar, así que necesita un adverbio de disponibilidad: «immediately» (de inmediato). Los otros tres son trampas frecuentes: «actually» significa en realidad, no actualmente (eso es «currently»); «hardly» significa apenas o casi no, no «duramente»; y «lately» significa últimamente, no «tarde» (eso es «late»).",
  "tags": [
   "cloze",
   "falsos-amigos",
   "adverbios"
  ]
 },
 {
  "id": "GEN-IN-Q13",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-02",
  "competencia": "Parte 5",
  "contentArea": "Reading comprehension",
  "situationContext": "divulgacion-cientifica",
  "kind": "single-select",
  "prompt": "What is the main purpose of the text?",
  "options": [
   {
    "key": "A",
    "text": "To persuade all Colombian farmers to stop growing coffee."
   },
   {
    "key": "B",
    "text": "To describe how birds help coffee plants grow."
   },
   {
    "key": "C",
    "text": "To compare the price of coffee in Huila and Nariño."
   },
   {
    "key": "D",
    "text": "To explain a change in coffee farming and present the debate around it."
   }
  ],
  "correctOption": "D",
  "explanation": "El texto describe el paso del cultivo a pleno sol al cultivo bajo sombra, enumera sus efectos y cierra con la objeción de los pequeños productores. Es decir, expone un cambio y muestra las dos caras. La opción A exagera: nadie propone dejar de cultivar café. La B y la C toman detalles sueltos —las aves, los departamentos— y los presentan como si fueran el tema. Para el propósito general, fíjese en la estructura completa, no en una frase.",
  "tags": [
   "main-idea",
   "proposito-del-texto"
  ]
 },
 {
  "id": "GEN-IN-Q14",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-02",
  "competencia": "Parte 5",
  "contentArea": "Reading comprehension",
  "situationContext": "divulgacion-cientifica",
  "kind": "single-select",
  "prompt": "According to the text, why do shade-grown beans sell at a higher price?",
  "options": [
   {
    "key": "A",
    "text": "Because farms produce more coffee per hectare."
   },
   {
    "key": "B",
    "text": "Because the government pays a subsidy for every tree planted."
   },
   {
    "key": "C",
    "text": "Because they take four or five years to reach the market."
   },
   {
    "key": "D",
    "text": "Because buyers link shade cultivation with better flavour and less environmental impact."
   }
  ],
  "correctOption": "D",
  "explanation": "El segundo párrafo lo dice de forma explícita: «buyers associate shade cultivation with better flavour and lower environmental impact». La opción A contradice el texto, que dice que producen un 15 % MENOS por hectárea. La B introduce un subsidio que el texto nunca menciona — cuidado con las opciones que suenan razonables pero agregan información que no está. La C confunde el tiempo que tardan los árboles en crecer con el tiempo que tarda el grano en venderse.",
  "tags": [
   "detalle-explicito",
   "informacion-no-mencionada"
  ]
 },
 {
  "id": "GEN-IN-Q15",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-02",
  "competencia": "Parte 5",
  "contentArea": "Reading comprehension",
  "situationContext": "divulgacion-cientifica",
  "kind": "single-select",
  "prompt": "What is the main concern of smaller producers?",
  "options": [
   {
    "key": "A",
    "text": "They do not believe that shade improves the flavour of coffee."
   },
   {
    "key": "B",
    "text": "They prefer to sell their coffee to local buyers only."
   },
   {
    "key": "C",
    "text": "They cannot afford to lose volume during the years the trees need to grow."
   },
   {
    "key": "D",
    "text": "They do not have enough land to plant native trees."
   }
  ],
  "correctOption": "C",
  "explanation": "El último párrafo explica que no pueden costear la espera de cuatro o cinco años y que, para ellos, perder un 15 % del volumen «is not a trade-off; it is a risk they cannot take». O sea, el problema es financiero y de tiempo, no de convicción. La opción A les atribuye una duda sobre el sabor que el texto no plantea. «Trade-off» significa una compensación o sacrificio aceptable a cambio de un beneficio: la frase final dice justamente que para ellos no alcanza a serlo.",
  "tags": [
   "detalle-explicito",
   "trade-off",
   "inferencia"
  ]
 },
 {
  "id": "GEN-IN-Q16",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 2",
  "contentArea": "Functional language",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "QUIET ZONE — MOBILE PHONES MUST BE SWITCHED OFF — Where would you most probably see this notice?",
  "options": [
   {
    "key": "A",
    "text": "In the reading room of a library."
   },
   {
    "key": "B",
    "text": "At the entrance of a football stadium."
   },
   {
    "key": "C",
    "text": "In a crowded street market."
   },
   {
    "key": "D",
    "text": "On a mobile phone shop window."
   }
  ],
  "correctOption": "A",
  "explanation": "«Quiet zone» indica una zona de silencio y «switched off» significa apagados (no solo en silencio). El único lugar de la lista donde se exige silencio absoluto es una sala de lectura. La opción D es una trampa de palabra suelta: el aviso menciona teléfonos, pero una tienda de celulares es justamente donde se espera que suenen. En la Parte 2 siempre hay una opción que repite una palabra del aviso sin que el contexto encaje.",
  "tags": [
   "notices",
   "switched-off",
   "contexto-de-uso"
  ]
 },
 {
  "id": "GEN-IN-Q17",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 2",
  "contentArea": "Functional language",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "PLEASE TAKE A NUMBER AND WAIT TO BE CALLED — What are you asked to do?",
  "options": [
   {
    "key": "A",
    "text": "Call the office to make an appointment."
   },
   {
    "key": "B",
    "text": "Collect a ticket and wait until your turn is announced."
   },
   {
    "key": "C",
    "text": "Write your phone number on a list."
   },
   {
    "key": "D",
    "text": "Pay a number of fees before being served."
   }
  ],
  "correctOption": "B",
  "explanation": "«Take a number» es tomar un turno (el papelito del dispensador) y «wait to be called» es esperar a que lo llamen. La opción C confunde «number» con número telefónico y la A invierte quién llama a quién: la forma pasiva «to be called» indica que a usted lo llaman, no que usted llame. Atender a la voz pasiva es clave en estos avisos.",
  "tags": [
   "notices",
   "voz-pasiva",
   "take-a-number"
  ]
 },
 {
  "id": "GEN-IN-Q18",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 2",
  "contentArea": "Vocabulary",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "CAUTION: WET FLOOR — CLEANING IN PROGRESS — What does this notice warn you about?",
  "options": [
   {
    "key": "A",
    "text": "The floor is being repaired and cannot be used."
   },
   {
    "key": "B",
    "text": "You must clean up after yourself in this area."
   },
   {
    "key": "C",
    "text": "You could slip because the floor is still wet."
   },
   {
    "key": "D",
    "text": "The building will be closed for cleaning."
   }
  ],
  "correctOption": "C",
  "explanation": "«Caution» anuncia un riesgo y «wet floor» lo nombra: piso mojado, es decir, peligro de resbalar. «Cleaning in progress» explica por qué está así. La opción A cambia limpieza por reparación, y la D convierte una advertencia puntual en un cierre del edificio, que el aviso no dice. Un aviso de «caution» siempre señala un peligro inmediato, no una prohibición permanente.",
  "tags": [
   "notices",
   "advertencias",
   "caution"
  ]
 },
 {
  "id": "GEN-IN-Q19",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 2",
  "contentArea": "Vocabulary",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "RETURNS ACCEPTED WITHIN 30 DAYS — RECEIPT REQUIRED — What does this notice mean?",
  "options": [
   {
    "key": "A",
    "text": "You can return an item during the first 30 days if you keep the proof of purchase."
   },
   {
    "key": "B",
    "text": "You must wait 30 days before you can return an item."
   },
   {
    "key": "C",
    "text": "The shop will give you a receipt 30 days after your purchase."
   },
   {
    "key": "D",
    "text": "Items bought more than 30 days ago can be exchanged without a receipt."
   }
  ],
  "correctOption": "A",
  "explanation": "«Within 30 days» significa dentro de un plazo de 30 días, es decir, antes de que se cumplan — no después. «Receipt» es el recibo o comprobante de compra, y «required» que es obligatorio. La opción B invierte el sentido de «within», que es el error más frecuente con esta preposición, y la D invierte las dos condiciones a la vez.",
  "tags": [
   "notices",
   "within",
   "receipt"
  ]
 },
 {
  "id": "GEN-IN-Q20",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 3",
  "contentArea": "Functional language",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Complete the conversation.\n\nDiego: Could you give me a hand with these boxes?\nSara: ______",
  "options": [
   {
    "key": "A",
    "text": "Yes, my hand is fine, thank you."
   },
   {
    "key": "B",
    "text": "No, I gave it to him yesterday."
   },
   {
    "key": "C",
    "text": "Of course, I'll shake it."
   },
   {
    "key": "D",
    "text": "Sure, where do you want them?"
   }
  ],
  "correctOption": "D",
  "explanation": "«Give someone a hand» es una expresión fija que significa echar una mano, es decir, ayudar; no tiene nada que ver con la mano física. Por eso la respuesta natural acepta y pregunta por el detalle práctico. Las opciones A, B y C toman la expresión literalmente, que es justo la trampa. Conviene memorizar este tipo de modismo entero, porque traducirlo palabra por palabra lleva siempre al distractor.",
  "tags": [
   "give-a-hand",
   "modismos",
   "pedir-ayuda"
  ]
 },
 {
  "id": "GEN-IN-Q21",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 3",
  "contentArea": "Functional language",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Complete the conversation.\n\nPaula: How about meeting at six instead of five?\nTomás: ______",
  "options": [
   {
    "key": "A",
    "text": "I met him at six o'clock."
   },
   {
    "key": "B",
    "text": "How about you?"
   },
   {
    "key": "C",
    "text": "Yes, it is six o'clock."
   },
   {
    "key": "D",
    "text": "That works for me. See you then."
   }
  ],
  "correctOption": "D",
  "explanation": "«How about + verbo en -ing» introduce una propuesta, así que lo que se espera es aceptarla o rechazarla. «That works for me» es la fórmula estándar para aceptar un plan. La opción A responde en pasado a algo que aún no ha ocurrido, y la C confunde la propuesta con una pregunta por la hora actual. Identificar la función —proponer— antes de mirar las opciones resuelve la pregunta sola.",
  "tags": [
   "how-about",
   "propuestas",
   "aceptar-un-plan"
  ]
 },
 {
  "id": "GEN-IN-Q22",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 3",
  "contentArea": "Grammar",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "Complete the conversation.\n\nCamila: I've never been to Cartagena.\nAndrés: ______",
  "options": [
   {
    "key": "A",
    "text": "Me too."
   },
   {
    "key": "B",
    "text": "Neither have I."
   },
   {
    "key": "C",
    "text": "So have I."
   },
   {
    "key": "D",
    "text": "I haven't too."
   }
  ],
  "correctOption": "B",
  "explanation": "Para coincidir con una frase NEGATIVA se usa «Neither + auxiliar + sujeto»: «Neither have I». Para coincidir con una afirmativa se usaría «So have I» (opción C), que aquí no sirve porque Camila dijo que nunca ha ido. «Me too» (opción A) también es de afirmativas: para concurring con una frase negativa se necesita «neither» o «nor», nunca «Me neither». Y la D mezcla negación con «too», que solo acompaña afirmaciones. Regla corta: afirmativa → so / too; negativa → neither / either.",
  "tags": [
   "neither-so",
   "coincidir-con-el-interlocutor",
   "presente-perfecto"
  ]
 },
 {
  "id": "GEN-IN-Q23",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "competencia": "Parte 3",
  "contentArea": "Functional language",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "Complete the conversation.\n\nHost: Would you like me to pick you up at the airport?\nGuest: ______",
  "options": [
   {
    "key": "A",
    "text": "Yes, I would like it to you."
   },
   {
    "key": "B",
    "text": "No, thanks, I'll pick you up."
   },
   {
    "key": "C",
    "text": "That would be great, thank you. My flight lands at eight."
   },
   {
    "key": "D",
    "text": "I'd rather not to go."
   }
  ],
  "correctOption": "C",
  "explanation": "«Would you like me to…?» es un ofrecimiento, no una pregunta por un gusto. Se acepta con fórmulas como «That would be great» o «Yes, please», y conviene añadir el dato útil (la hora del vuelo). La opción B invierte los papeles: quien llega no puede recoger a quien lo espera. La A es agramatical y la D añade un «to» que «would rather» no admite: lo correcto sería «I'd rather not».",
  "tags": [
   "would-you-like-me-to",
   "ofrecimientos",
   "would-rather"
  ]
 },
 {
  "id": "GEN-IN-Q24",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-03",
  "competencia": "Parte 4",
  "contentArea": "Vocabulary",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Choose the best option for gap (1).",
  "options": [
   {
    "key": "A",
    "text": "got"
   },
   {
    "key": "B",
    "text": "won"
   },
   {
    "key": "C",
    "text": "gained"
   },
   {
    "key": "D",
    "text": "achieved"
   }
  ],
  "correctOption": "A",
  "explanation": "En inglés un empleo se consigue con «get a job». «Win» se reserva para competencias y premios (win a prize, win a match), así que «won a job» suena a haberlo ganado en una rifa — y es el calco directo del español «ganarse un puesto». «Gain» se usa con cosas que se acumulan (gain experience, gain weight) y «achieve» con metas o logros abstractos (achieve a goal).",
  "tags": [
   "cloze",
   "get-a-job",
   "calcos-del-espanol"
  ]
 },
 {
  "id": "GEN-IN-Q25",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-03",
  "competencia": "Parte 4",
  "contentArea": "Grammar",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Choose the best option for gap (2).",
  "options": [
   {
    "key": "A",
    "text": "used"
   },
   {
    "key": "B",
    "text": "use"
   },
   {
    "key": "C",
    "text": "using"
   },
   {
    "key": "D",
    "text": "usual"
   }
  ],
  "correctOption": "A",
  "explanation": "La estructura es «to be used TO + verbo en -ing», que significa estar acostumbrado a algo; el «to working» que sigue al espacio lo confirma. No confundirla con «used to + infinitivo» (I used to work here), que expresa un hábito del pasado que ya no existe: son dos cosas distintas con las mismas palabras, y distinguirlas depende de lo que venga después.",
  "tags": [
   "cloze",
   "be-used-to",
   "used-to"
  ]
 },
 {
  "id": "GEN-IN-Q26",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-03",
  "competencia": "Parte 4",
  "contentArea": "Vocabulary",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Choose the best option for gap (3).",
  "options": [
   {
    "key": "A",
    "text": "taught"
   },
   {
    "key": "B",
    "text": "learned"
   },
   {
    "key": "C",
    "text": "studied"
   },
   {
    "key": "D",
    "text": "knew"
   }
  ],
  "correctOption": "B",
  "explanation": "Quien aprende es el narrador, así que el verbo es «learn». «Teach» es la dirección contraria —enseñar a otro—, y es la confusión más común del par. «Study» no encaja porque pedir ayuda no se estudia, se aprende con la práctica, y «knew» describiría un conocimiento que ya tenía, lo que contradice el «at first I found the work difficult» del texto.",
  "tags": [
   "cloze",
   "learn-vs-teach",
   "pares-confundibles"
  ]
 },
 {
  "id": "GEN-IN-Q27",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-03",
  "competencia": "Parte 4",
  "contentArea": "Grammar",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Choose the best option for gap (4).",
  "options": [
   {
    "key": "A",
    "text": "proud"
   },
   {
    "key": "B",
    "text": "pride"
   },
   {
    "key": "C",
    "text": "proudly"
   },
   {
    "key": "D",
    "text": "prouder"
   }
  ],
  "correctOption": "A",
  "explanation": "Después del verbo «to be» va un adjetivo, y la colocación fija es «to be proud OF something». «Pride» es el sustantivo (orgullo), «proudly» el adverbio (con orgullo) y «prouder» el comparativo, que exigiría un término de comparación («prouder than…»). Cuando un espacio viene después de am / is / are, lo primero que hay que preguntarse es qué categoría de palabra cabe ahí.",
  "tags": [
   "cloze",
   "adjetivo-vs-sustantivo",
   "proud-of"
  ]
 },
 {
  "id": "GEN-IN-Q28",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-04",
  "competencia": "Parte 5",
  "contentArea": "Reading comprehension",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "What is the text mainly about?",
  "options": [
   {
    "key": "A",
    "text": "The history of bicycle manufacturing in Colombia."
   },
   {
    "key": "B",
    "text": "A campaign to ban cars from the centre of Bogotá."
   },
   {
    "key": "C",
    "text": "How cycling became a serious means of transport in Bogotá, and what still limits it."
   },
   {
    "key": "D",
    "text": "The cost of building bicycle lanes in Latin American cities."
   }
  ],
  "correctOption": "C",
  "explanation": "El texto sigue un recorrido claro: antes la bicicleta era «a curiosity», después se volvió transporte real, y al final quedan obstáculos (seguridad, robo, red desigual). La opción C recoge las dos mitades, el avance y el límite. La B introduce una prohibición de carros que el texto nunca menciona, y la D toma la palabra «cost» de un contexto distinto: el texto dice que la bicicleta no cuesta nada al usuario, no habla del costo de construir ciclorrutas.",
  "tags": [
   "main-idea",
   "estructura-del-texto"
  ]
 },
 {
  "id": "GEN-IN-Q29",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-04",
  "competencia": "Parte 5",
  "contentArea": "Reading comprehension",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "According to the text, what was the decisive factor for many new cyclists?",
  "options": [
   {
    "key": "A",
    "text": "The desire to exercise more often."
   },
   {
    "key": "B",
    "text": "Travel time during rush hour."
   },
   {
    "key": "C",
    "text": "Government subsidies for buying bicycles."
   },
   {
    "key": "D",
    "text": "The closure of several bus routes."
   }
  ],
  "correctOption": "B",
  "explanation": "El segundo párrafo lo dice de forma explícita: «the decisive factor for many new cyclists was time», y explica que en hora pico la bicicleta suele llegar antes que un carro o un bus. Las opciones C y D agregan subsidios y cierres de rutas que el texto no menciona en ningún momento; la A suena verosímil para una noticia sobre bicicletas, pero el texto no habla de ejercicio. En la Parte 5, lo verosímil no basta: tiene que estar escrito.",
  "tags": [
   "detalle-explicito",
   "informacion-no-mencionada"
  ]
 },
 {
  "id": "GEN-IN-Q30",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-04",
  "competencia": "Parte 5",
  "contentArea": "Reading comprehension",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "What does the last sentence suggest about the bicycle lane network?",
  "options": [
   {
    "key": "A",
    "text": "That it is already finished and covers the whole city."
   },
   {
    "key": "B",
    "text": "That it should be replaced by a bus network."
   },
   {
    "key": "C",
    "text": "That it is too expensive for the city to maintain."
   },
   {
    "key": "D",
    "text": "That it is least developed in the areas where it is most needed."
   }
  ],
  "correctOption": "D",
  "explanation": "La frase dice que la red «is densest in the areas that needed it least», es decir, que está más desarrollada justamente donde hacía menos falta. Darle la vuelta a esa afirmación lleva a la conclusión de la opción D: donde más se necesitaba, hay menos. La opción A contradice el «progress is uneven» de la misma frase. Esta pregunta exige invertir un enunciado, no solo localizarlo: cuando el texto dice «lo que menos lo necesitaba», pregúntese qué implica eso para el resto.",
  "tags": [
   "inferencia",
   "inversion-de-enunciado",
   "equidad"
  ]
 },
 {
  "id": "GEN-IN-Q31",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-05",
  "competencia": "Parte 2",
  "contentArea": "Vocabulary",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "He double-checks every figure before sending it, because a small mistake could cost the company a lot of money.",
  "options": [
   {
    "key": "A",
    "text": "careful"
   },
   {
    "key": "B",
    "text": "creative"
   },
   {
    "key": "C",
    "text": "flexible"
   },
   {
    "key": "D",
    "text": "patient"
   },
   {
    "key": "E",
    "text": "ambitious"
   },
   {
    "key": "F",
    "text": "honest"
   },
   {
    "key": "G",
    "text": "reliable"
   },
   {
    "key": "H",
    "text": "sociable"
   }
  ],
  "correctOption": "A",
  "explanation": "«Double-checks» y el miedo a que un error salga caro describen a alguien que trabaja con cuidado: «careful». Las palabras cercanas se descartan porque ninguna encaja con esa escena: «reliable» (opción G) es quien cumple lo prometido —la palabra del ejemplo—, «creative» aporta ideas nuevas, «patient» aguanta la espera y «ambitious» quiere crecer. En emparejamiento hay que leer la descripción completa y buscar el rasgo que menciona, no el que le suena más familiar.",
  "tags": [
   "vocabulario",
   "cualidades",
   "matching"
  ]
 },
 {
  "id": "GEN-IN-Q32",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-05",
  "competencia": "Parte 2",
  "contentArea": "Vocabulary",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "She is good at coming up with ideas that nobody has thought of before.",
  "options": [
   {
    "key": "A",
    "text": "careful"
   },
   {
    "key": "B",
    "text": "creative"
   },
   {
    "key": "C",
    "text": "flexible"
   },
   {
    "key": "D",
    "text": "patient"
   },
   {
    "key": "E",
    "text": "ambitious"
   },
   {
    "key": "F",
    "text": "honest"
   },
   {
    "key": "G",
    "text": "reliable"
   },
   {
    "key": "H",
    "text": "sociable"
   }
  ],
  "correctOption": "B",
  "explanation": "«Coming up with ideas that nobody has thought of before» es la definición de «creative». Ojo con «ambitious»: tener ambición es querer alcanzar una meta —un cargo, un negocio—, no inventar ideas. Y «sociable» se refiere a la relación con los demás, que no aparece en esta descripción.",
  "tags": [
   "vocabulario",
   "cualidades",
   "matching"
  ]
 },
 {
  "id": "GEN-IN-Q33",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-05",
  "competencia": "Parte 2",
  "contentArea": "Vocabulary",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "He never loses his temper, even when the queue has been moving slowly for an hour.",
  "options": [
   {
    "key": "A",
    "text": "careful"
   },
   {
    "key": "B",
    "text": "creative"
   },
   {
    "key": "C",
    "text": "flexible"
   },
   {
    "key": "D",
    "text": "patient"
   },
   {
    "key": "E",
    "text": "ambitious"
   },
   {
    "key": "F",
    "text": "honest"
   },
   {
    "key": "G",
    "text": "reliable"
   },
   {
    "key": "H",
    "text": "sociable"
   }
  ],
  "correctOption": "D",
  "explanation": "La clave es «never loses his temper» frente a una situación que lo obliga a esperar: eso es «patient». «Reliable» (la palabra del ejemplo) se parece en el efecto —los demás confían en él— pero no describe lo que hace frente a la espera, que es justo lo que la descripción menciona.",
  "tags": [
   "vocabulario",
   "cualidades",
   "matching"
  ]
 },
 {
  "id": "GEN-IN-Q34",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-05",
  "competencia": "Parte 2",
  "contentArea": "Vocabulary",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "She wants to be running a team within five years, so she is always looking for new responsibilities.",
  "options": [
   {
    "key": "A",
    "text": "careful"
   },
   {
    "key": "B",
    "text": "creative"
   },
   {
    "key": "C",
    "text": "flexible"
   },
   {
    "key": "D",
    "text": "patient"
   },
   {
    "key": "E",
    "text": "ambitious"
   },
   {
    "key": "F",
    "text": "honest"
   },
   {
    "key": "G",
    "text": "reliable"
   },
   {
    "key": "H",
    "text": "sociable"
   }
  ],
  "correctOption": "E",
  "explanation": "Querer un cargo concreto en un plazo definido y buscar responsabilidades es la definición de «ambitious». «Flexible» (opción C) también suena positiva, pero describe a alguien que se adapta a horarios o condiciones, no a alguien que quiere crecer. La diferencia entre las dos es a dónde apunta: «flexible» se adapta a lo que hay, «ambitious» quiere llegar más lejos.",
  "tags": [
   "vocabulario",
   "cualidades",
   "matching"
  ]
 },
 {
  "id": "GEN-IN-Q35",
  "module": "IN",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-IN-CTX-05",
  "competencia": "Parte 2",
  "contentArea": "Vocabulary",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "He can start work at six in the morning or finish at nine at night, depending on what the project needs.",
  "options": [
   {
    "key": "A",
    "text": "careful"
   },
   {
    "key": "B",
    "text": "creative"
   },
   {
    "key": "C",
    "text": "flexible"
   },
   {
    "key": "D",
    "text": "patient"
   },
   {
    "key": "E",
    "text": "ambitious"
   },
   {
    "key": "F",
    "text": "honest"
   },
   {
    "key": "G",
    "text": "reliable"
   },
   {
    "key": "H",
    "text": "sociable"
   }
  ],
  "correctOption": "C",
  "explanation": "Adaptar el horario a lo que el proyecto necesita es «flexible». «Patient» (opción D) también tiene que ver con la espera, pero aguanta lo que otros hacen: aquí la descripción habla de cambiar su propia agenda, no de tolerar la de los demás.",
  "tags": [
   "vocabulario",
   "cualidades",
   "matching"
  ]
 },
 {
  "id": "GEN-CE-T01",
  "module": "CE",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "kind": "essay",
  "title": "Celulares en las aulas de clase",
  "context": "Varios países han prohibido el uso de teléfonos celulares dentro de las aulas de colegios públicos. Quienes apoyan la medida sostienen que el dispositivo fragmenta la atención y que el rendimiento académico mejora cuando desaparece del salón. Quienes se oponen argumentan que el celular es hoy una herramienta de consulta y de inclusión —no todos los estudiantes tienen computador en casa— y que prohibirlo evade el problema de fondo, que es enseñar a usarlo.",
  "prompt": "¿Está de acuerdo con que se prohíba el uso de celulares dentro de las aulas de clase en Colombia?",
  "rubric": {
   "planteamiento": "¿Respondiste LA pregunta que te hicieron, y no una parecida? Es la causa número uno de anulación. ¿Tu postura queda explícita en el primer párrafo, sin rodeos del tipo «hay opiniones divididas»? ¿Diste al menos dos razones distintas que la sostengan (no la misma razón dicha dos veces)? ¿Cada razón viene con algo que la respalde — un dato, un ejemplo concreto, una consecuencia verificable — y no solo con una afirmación más? ¿Reconociste al menos una objeción de la postura contraria y dijiste por qué no te hace cambiar de opinión? El examen no premia la posición que tomes: premia cómo la sostienes.",
   "organizacion": "¿Se distinguen introducción, desarrollo y conclusión? ¿Cada párrafo desarrolla una sola idea, en lugar de amontonar varias? ¿Usaste conectores que marquen de verdad la relación entre ideas (por eso, sin embargo, en cambio, por lo tanto) y no solo para rellenar? ¿La conclusión cierra con algo más que repetir la introducción — una implicación, una condición, una consecuencia? Con 30 minutos de escritura, tres o cuatro párrafos bien armados valen más que seis a medias.",
   "formaExpresion": "¿Se entiende a la primera lectura? ¿Las frases son de largo manejable o hay oraciones de cinco líneas sin punto? ¿Revisaste concordancia (sujeto-verbo, género-número), tildes y puntuación? ¿Evitaste muletillas y frases de relleno del tipo «desde tiempos inmemoriales» o «es un tema muy importante en la actualidad»? El registro debe ser formal pero no rebuscado: usar palabras difíciles mal empleadas penaliza más que usar palabras simples bien empleadas."
  }
 },
 {
  "id": "GEN-CE-T02",
  "module": "CE",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "kind": "essay",
  "title": "Inteligencia artificial en los trabajos universitarios",
  "context": "Algunas universidades han prohibido el uso de herramientas de inteligencia artificial para elaborar trabajos académicos y lo sancionan como fraude. Otras han optado por permitirlo con la condición de que el estudiante declare cómo lo usó. Los primeros alegan que delegar la escritura impide desarrollar el pensamiento propio; los segundos, que prohibir una herramienta que el estudiante usará toda su vida profesional deja a la universidad desconectada del mundo laboral.",
  "prompt": "¿Está de acuerdo con que las universidades colombianas prohíban el uso de inteligencia artificial en los trabajos académicos?",
  "rubric": {
   "planteamiento": "¿Respondiste LA pregunta que te hicieron, y no una parecida? Es la causa número uno de anulación. ¿Tu postura queda explícita en el primer párrafo, sin rodeos del tipo «hay opiniones divididas»? ¿Diste al menos dos razones distintas que la sostengan (no la misma razón dicha dos veces)? ¿Cada razón viene con algo que la respalde — un dato, un ejemplo concreto, una consecuencia verificable — y no solo con una afirmación más? ¿Reconociste al menos una objeción de la postura contraria y dijiste por qué no te hace cambiar de opinión? El examen no premia la posición que tomes: premia cómo la sostienes.",
   "organizacion": "¿Se distinguen introducción, desarrollo y conclusión? ¿Cada párrafo desarrolla una sola idea, en lugar de amontonar varias? ¿Usaste conectores que marquen de verdad la relación entre ideas (por eso, sin embargo, en cambio, por lo tanto) y no solo para rellenar? ¿La conclusión cierra con algo más que repetir la introducción — una implicación, una condición, una consecuencia? Con 30 minutos de escritura, tres o cuatro párrafos bien armados valen más que seis a medias.",
   "formaExpresion": "¿Se entiende a la primera lectura? ¿Las frases son de largo manejable o hay oraciones de cinco líneas sin punto? ¿Revisaste concordancia (sujeto-verbo, género-número), tildes y puntuación? ¿Evitaste muletillas y frases de relleno del tipo «desde tiempos inmemoriales» o «es un tema muy importante en la actualidad»? El registro debe ser formal pero no rebuscado: usar palabras difíciles mal empleadas penaliza más que usar palabras simples bien empleadas."
  }
 },
 {
  "id": "GEN-CE-T03",
  "module": "CE",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "kind": "essay",
  "title": "Voto obligatorio",
  "context": "En Colombia el voto es un derecho, no un deber exigible: quien no vota no recibe sanción. Varios países de la región, en cambio, tienen voto obligatorio con multa para quien se abstiene. Quienes proponen adoptarlo aquí señalan que la abstención supera con frecuencia la mitad del censo electoral y que eso debilita la legitimidad de los elegidos. Quienes lo rechazan responden que obligar a votar no produce votantes informados, y que la abstención también es una forma de manifestación política.",
  "prompt": "¿Está de acuerdo con que en Colombia el voto sea obligatorio?",
  "rubric": {
   "planteamiento": "¿Respondiste LA pregunta que te hicieron, y no una parecida? Es la causa número uno de anulación. ¿Tu postura queda explícita en el primer párrafo, sin rodeos del tipo «hay opiniones divididas»? ¿Diste al menos dos razones distintas que la sostengan (no la misma razón dicha dos veces)? ¿Cada razón viene con algo que la respalde — un dato, un ejemplo concreto, una consecuencia verificable — y no solo con una afirmación más? ¿Reconociste al menos una objeción de la postura contraria y dijiste por qué no te hace cambiar de opinión? El examen no premia la posición que tomes: premia cómo la sostienes.",
   "organizacion": "¿Se distinguen introducción, desarrollo y conclusión? ¿Cada párrafo desarrolla una sola idea, en lugar de amontonar varias? ¿Usaste conectores que marquen de verdad la relación entre ideas (por eso, sin embargo, en cambio, por lo tanto) y no solo para rellenar? ¿La conclusión cierra con algo más que repetir la introducción — una implicación, una condición, una consecuencia? Con 30 minutos de escritura, tres o cuatro párrafos bien armados valen más que seis a medias.",
   "formaExpresion": "¿Se entiende a la primera lectura? ¿Las frases son de largo manejable o hay oraciones de cinco líneas sin punto? ¿Revisaste concordancia (sujeto-verbo, género-número), tildes y puntuación? ¿Evitaste muletillas y frases de relleno del tipo «desde tiempos inmemoriales» o «es un tema muy importante en la actualidad»? El registro debe ser formal pero no rebuscado: usar palabras difíciles mal empleadas penaliza más que usar palabras simples bien empleadas."
  }
 },
 {
  "id": "GEN-CE-T04",
  "module": "CE",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "kind": "essay",
  "title": "Jornada laboral de cuatro días",
  "context": "Varias empresas en distintos países han ensayado una jornada laboral de cuatro días sin reducir el salario. Los resultados reportados señalan menor ausentismo y mejor salud mental de los trabajadores, con productividad igual o superior. Los críticos advierten que esos ensayos se hicieron casi siempre en empresas de oficina, y que el esquema es difícil de trasladar a sectores como la salud, el comercio, el transporte o la manufactura, donde la operación depende de que haya alguien presente.",
  "prompt": "¿Está de acuerdo con que en Colombia se adopte por ley una jornada laboral de cuatro días?",
  "rubric": {
   "planteamiento": "¿Respondiste LA pregunta que te hicieron, y no una parecida? Es la causa número uno de anulación. ¿Tu postura queda explícita en el primer párrafo, sin rodeos del tipo «hay opiniones divididas»? ¿Diste al menos dos razones distintas que la sostengan (no la misma razón dicha dos veces)? ¿Cada razón viene con algo que la respalde — un dato, un ejemplo concreto, una consecuencia verificable — y no solo con una afirmación más? ¿Reconociste al menos una objeción de la postura contraria y dijiste por qué no te hace cambiar de opinión? El examen no premia la posición que tomes: premia cómo la sostienes.",
   "organizacion": "¿Se distinguen introducción, desarrollo y conclusión? ¿Cada párrafo desarrolla una sola idea, en lugar de amontonar varias? ¿Usaste conectores que marquen de verdad la relación entre ideas (por eso, sin embargo, en cambio, por lo tanto) y no solo para rellenar? ¿La conclusión cierra con algo más que repetir la introducción — una implicación, una condición, una consecuencia? Con 30 minutos de escritura, tres o cuatro párrafos bien armados valen más que seis a medias.",
   "formaExpresion": "¿Se entiende a la primera lectura? ¿Las frases son de largo manejable o hay oraciones de cinco líneas sin punto? ¿Revisaste concordancia (sujeto-verbo, género-número), tildes y puntuación? ¿Evitaste muletillas y frases de relleno del tipo «desde tiempos inmemoriales» o «es un tema muy importante en la actualidad»? El registro debe ser formal pero no rebuscado: usar palabras difíciles mal empleadas penaliza más que usar palabras simples bien empleadas."
  }
 },
 {
  "id": "GEN-CE-T05",
  "module": "CE",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "kind": "essay",
  "title": "Programación como asignatura obligatoria",
  "context": "Se ha propuesto que la programación sea una asignatura obligatoria en todos los colegios del país, desde la básica secundaria. Quienes están a favor sostienen que programar enseña a descomponer problemas y que la alfabetización digital será un requisito básico de empleabilidad. Quienes se oponen señalan que muchos colegios del país no tienen conectividad estable ni docentes formados en el área, y que volverla obligatoria sin resolver eso ampliaría la brecha entre quienes ya tienen acceso y quienes no.",
  "prompt": "¿Está de acuerdo con que la programación sea una asignatura obligatoria en los colegios colombianos?",
  "rubric": {
   "planteamiento": "¿Respondiste LA pregunta que te hicieron, y no una parecida? Es la causa número uno de anulación. ¿Tu postura queda explícita en el primer párrafo, sin rodeos del tipo «hay opiniones divididas»? ¿Diste al menos dos razones distintas que la sostengan (no la misma razón dicha dos veces)? ¿Cada razón viene con algo que la respalde — un dato, un ejemplo concreto, una consecuencia verificable — y no solo con una afirmación más? ¿Reconociste al menos una objeción de la postura contraria y dijiste por qué no te hace cambiar de opinión? El examen no premia la posición que tomes: premia cómo la sostienes.",
   "organizacion": "¿Se distinguen introducción, desarrollo y conclusión? ¿Cada párrafo desarrolla una sola idea, en lugar de amontonar varias? ¿Usaste conectores que marquen de verdad la relación entre ideas (por eso, sin embargo, en cambio, por lo tanto) y no solo para rellenar? ¿La conclusión cierra con algo más que repetir la introducción — una implicación, una condición, una consecuencia? Con 30 minutos de escritura, tres o cuatro párrafos bien armados valen más que seis a medias.",
   "formaExpresion": "¿Se entiende a la primera lectura? ¿Las frases son de largo manejable o hay oraciones de cinco líneas sin punto? ¿Revisaste concordancia (sujeto-verbo, género-número), tildes y puntuación? ¿Evitaste muletillas y frases de relleno del tipo «desde tiempos inmemoriales» o «es un tema muy importante en la actualidad»? El registro debe ser formal pero no rebuscado: usar palabras difíciles mal empleadas penaliza más que usar palabras simples bien empleadas."
  }
 },
 {
  "id": "GEN-RC-Q31",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-11",
  "competencia": "Interpretación y representación",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "¿Cuántos empleados hablan solamente inglés?",
  "options": [
   {
    "key": "A",
    "text": "34"
   },
   {
    "key": "B",
    "text": "25"
   },
   {
    "key": "C",
    "text": "43"
   },
   {
    "key": "D",
    "text": "11"
   }
  ],
  "correctOption": "B",
  "explanation": "Los 34 que hablan inglés incluyen a los 9 que hablan ambos idiomas. Solo inglés: 34 − 9 = 25. La opción A cuenta también a los que hablan portugués; la D es la cantidad que habla solo portugués (20 − 9 = 11).",
  "tags": [
   "conjuntos"
  ]
 },
 {
  "id": "GEN-RC-Q32",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-11",
  "competencia": "Formulación y ejecución",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "¿Cuántos empleados no hablan ninguno de los dos idiomas?",
  "options": [
   {
    "key": "A",
    "text": "6"
   },
   {
    "key": "B",
    "text": "15"
   },
   {
    "key": "C",
    "text": "26"
   },
   {
    "key": "D",
    "text": "0"
   }
  ],
  "correctOption": "B",
  "explanation": "Al menos un idioma: 34 + 20 − 9 = 45 (se restan los 9 porque se contaron dos veces). Ninguno: 60 − 45 = 15. La opción A sale de restar 60 − (34 + 20) = 6 sin corregir el doble conteo.",
  "tags": [
   "conjuntos"
  ]
 },
 {
  "id": "GEN-RC-Q33",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-11",
  "competencia": "Argumentación",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "El gerente afirma: «Más de la mitad de los empleados habla al menos uno de los dos idiomas, porque 34 + 20 = 54 de 60». Sobre esta afirmación es correcto decir que",
  "options": [
   {
    "key": "A",
    "text": "la conclusión es correcta, pero el procedimiento no: los 9 que hablan ambos se contaron dos veces; en realidad son 45 de 60."
   },
   {
    "key": "B",
    "text": "la conclusión y el procedimiento son correctos, porque 54 es más de la mitad de 60."
   },
   {
    "key": "C",
    "text": "la conclusión es incorrecta, porque al restar los 9 que hablan ambos idiomas quedan menos de la mitad."
   },
   {
    "key": "D",
    "text": "la conclusión es incorrecta, porque solo 25 hablan inglés y 11 portugués, y eso no alcanza la mitad."
   }
  ],
  "correctOption": "A",
  "explanation": "Hablan al menos un idioma 34 + 20 − 9 = 45 empleados, que es el 75 % y sí supera la mitad: la conclusión es cierta. Pero la cuenta del gerente (54) cuenta dos veces a los 9 que hablan ambos. La C se equivoca porque 45 sigue siendo más de 30. La D olvida a los 9 que hablan los dos idiomas (y aun así 36 > 30).",
  "tags": [
   "conjuntos"
  ]
 },
 {
  "id": "GEN-RC-Q34",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-12",
  "competencia": "Formulación y ejecución",
  "contentArea": "Estadística",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "Si los dígitos se pueden repetir, ¿cuántos PIN diferentes se pueden crear?",
  "options": [
   {
    "key": "A",
    "text": "40"
   },
   {
    "key": "B",
    "text": "5.040"
   },
   {
    "key": "C",
    "text": "10.000"
   },
   {
    "key": "D",
    "text": "9.999"
   }
  ],
  "correctOption": "C",
  "explanation": "Hay 10 opciones para cada una de las 4 posiciones y se pueden repetir: 10 × 10 × 10 × 10 = 10.000 (del 0000 al 9999). La A suma en vez de multiplicar (4 × 10); la D olvida el 0000; la B es el caso sin repetición.",
  "tags": [
   "conteo"
  ]
 },
 {
  "id": "GEN-RC-Q35",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-12",
  "competencia": "Formulación y ejecución",
  "contentArea": "Estadística",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "Si la aplicación NO permite repetir dígitos, ¿cuántos PIN diferentes se pueden crear?",
  "options": [
   {
    "key": "A",
    "text": "5.040"
   },
   {
    "key": "B",
    "text": "10.000"
   },
   {
    "key": "C",
    "text": "3.024"
   },
   {
    "key": "D",
    "text": "210"
   }
  ],
  "correctOption": "A",
  "explanation": "Sin repetir: 10 opciones para el primer dígito, 9 para el segundo, 8 para el tercero y 7 para el cuarto: 10 × 9 × 8 × 7 = 5.040. La C empieza en 9 (olvida el 0: 9 × 8 × 7 × 6); la D no tiene en cuenta el orden, y en un PIN 1234 y 4321 son distintos.",
  "tags": [
   "conteo"
  ]
 },
 {
  "id": "GEN-RC-Q36",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-12",
  "competencia": "Argumentación",
  "contentArea": "Estadística",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "Para mejorar la seguridad, un ingeniero propone agregar al inicio del PIN una letra (26 opciones) en lugar de un quinto dígito, porque «así hay más combinaciones». Con dígitos repetibles, su afirmación es",
  "options": [
   {
    "key": "A",
    "text": "incorrecta, porque agregar un carácter suma 26 combinaciones y agregar un dígito suma 10, así que la diferencia es mínima."
   },
   {
    "key": "B",
    "text": "correcta, porque con la letra hay 26 × 10.000 = 260.000 combinaciones y con el quinto dígito 10 × 10.000 = 100.000."
   },
   {
    "key": "C",
    "text": "incorrecta, porque en los dos casos el PIN queda con 5 caracteres y por eso tiene la misma cantidad de combinaciones."
   },
   {
    "key": "D",
    "text": "correcta, porque 26 + 10.000 es mayor que 10 + 10.000."
   }
  ],
  "correctOption": "B",
  "explanation": "Agregar una posición multiplica: letra + 4 dígitos = 26 × 10.000 = 260.000; 5 dígitos = 10 × 10.000 = 100.000. La letra da 2,6 veces más combinaciones. La D llega a la conclusión correcta, pero sumando, que es el procedimiento equivocado. La C ignora que no todas las posiciones tienen las mismas opciones.",
  "tags": [
   "conteo"
  ]
 },
 {
  "id": "GEN-RC-Q37",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-13",
  "competencia": "Interpretación y representación",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Si se saca un bombillo al azar de la caja, ¿cuál es la probabilidad de que sea defectuoso?",
  "options": [
   {
    "key": "A",
    "text": "7 %"
   },
   {
    "key": "B",
    "text": "14 %"
   },
   {
    "key": "C",
    "text": "10 %"
   },
   {
    "key": "D",
    "text": "20 %"
   }
  ],
  "correctOption": "B",
  "explanation": "Defectuosos en total: 7. Bombillos en total: 50. P = 7/50 = 0,14 = 14 %. La A lee el 7 como si fuera porcentaje; la C y la D son las probabilidades dentro de cada tipo (3/30 y 4/20), no en toda la caja.",
  "tags": [
   "probabilidad"
  ]
 },
 {
  "id": "GEN-RC-Q38",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-13",
  "competencia": "Formulación y ejecución",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Se elige un bombillo al azar y se sabe que es ahorrador. ¿Cuál es la probabilidad de que sea defectuoso?",
  "options": [
   {
    "key": "A",
    "text": "8 %"
   },
   {
    "key": "B",
    "text": "14 %"
   },
   {
    "key": "C",
    "text": "57 %"
   },
   {
    "key": "D",
    "text": "20 %"
   }
  ],
  "correctOption": "D",
  "explanation": "Saber que es ahorrador reduce los casos posibles a los 20 ahorradores. De ellos, 4 son defectuosos: P = 4/20 = 0,20 = 20 %. La A divide entre toda la caja (4/50); la C divide entre los defectuosos (4/7), que responde otra pregunta: «si es defectuoso, ¿qué probabilidad hay de que sea ahorrador?».",
  "tags": [
   "probabilidad"
  ]
 },
 {
  "id": "GEN-RC-Q39",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-13",
  "competencia": "Argumentación",
  "contentArea": "Estadística",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Un cliente afirma: «Es más probable que un LED salga defectuoso que un ahorrador, porque en la caja hay 30 LED y solo 20 ahorradores». La afirmación es",
  "options": [
   {
    "key": "A",
    "text": "correcta, porque al haber más LED en la caja hay más probabilidad de que uno salga malo."
   },
   {
    "key": "B",
    "text": "correcta, porque 30 es mayor que 20 y 3 defectuosos es casi lo mismo que 4."
   },
   {
    "key": "C",
    "text": "incorrecta, porque los dos tipos tienen la misma probabilidad: hay 7 defectuosos en total."
   },
   {
    "key": "D",
    "text": "incorrecta, porque la proporción de defectuosos es 3/30 = 10 % en los LED y 4/20 = 20 % en los ahorradores."
   }
  ],
  "correctOption": "D",
  "explanation": "Lo que importa es la proporción dentro de cada tipo: LED 3/30 = 10 %, ahorrador 4/20 = 20 %. Un ahorrador tiene el doble de probabilidad de salir defectuoso. Que haya más LED no los vuelve menos confiables: confunde «cantidad» con «proporción».",
  "tags": [
   "probabilidad"
  ]
 },
 {
  "id": "GEN-RC-Q40",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-14",
  "competencia": "Formulación y ejecución",
  "contentArea": "Estadística",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Según la encuesta, ¿cuántos hogares del municipio tienen internet, aproximadamente?",
  "options": [
   {
    "key": "A",
    "text": "260"
   },
   {
    "key": "B",
    "text": "5.200"
   },
   {
    "key": "C",
    "text": "2.800"
   },
   {
    "key": "D",
    "text": "7.740"
   }
  ],
  "correctOption": "B",
  "explanation": "En la muestra: 260/400 = 0,65 = 65 %. Extrapolado a la población: 0,65 × 8.000 = 5.200 hogares. La A es solo la muestra; la C son los que NO tienen (35 % de 8.000); la D resta 8.000 − 260, que mezcla población y muestra.",
  "tags": [
   "muestreo"
  ]
 },
 {
  "id": "GEN-RC-Q41",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-14",
  "competencia": "Interpretación y representación",
  "contentArea": "Estadística",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Teniendo en cuenta el margen de error, el porcentaje real de hogares con internet está, muy probablemente, entre",
  "options": [
   {
    "key": "A",
    "text": "60 % y 70 %."
   },
   {
    "key": "B",
    "text": "64,95 % y 65,05 %."
   },
   {
    "key": "C",
    "text": "55 % y 75 %."
   },
   {
    "key": "D",
    "text": "65 % y 70 %."
   }
  ],
  "correctOption": "A",
  "explanation": "La estimación es 65 % y el margen es ± 5 puntos porcentuales: 65 − 5 = 60 % y 65 + 5 = 70 %. La C usa el doble del margen; la D solo suma; la B trata el 5 como si fuera 0,05 puntos.",
  "tags": [
   "muestreo"
  ]
 },
 {
  "id": "GEN-RC-Q42",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-14",
  "competencia": "Argumentación",
  "contentArea": "Estadística",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Otra entidad propone repetir el estudio encuestando 400 hogares, pero todos del barrio más céntrico, «porque es más fácil llegar». Esa propuesta es",
  "options": [
   {
    "key": "A",
    "text": "adecuada, porque se mantiene el mismo tamaño de muestra de 400 hogares."
   },
   {
    "key": "B",
    "text": "adecuada, porque en el centro vive la mayoría de la población del municipio."
   },
   {
    "key": "C",
    "text": "inadecuada, porque la muestra no representaría a todo el municipio: el centro puede tener más conectividad que las veredas."
   },
   {
    "key": "D",
    "text": "inadecuada, porque para dar cualquier estimación habría que encuestar los 8.000 hogares."
   }
  ],
  "correctOption": "C",
  "explanation": "Lo que hace útil una muestra no es solo su tamaño, sino que represente a toda la población. Si todos los encuestados son del centro, la estimación quedaría sesgada (probablemente hacia arriba). La A ignora el sesgo; la B supone un dato que no está en el contexto; la D niega la idea misma de muestrear.",
  "tags": [
   "muestreo"
  ]
 },
 {
  "id": "GEN-RC-Q43",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-15",
  "competencia": "Formulación y ejecución",
  "contentArea": "Geometría",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Una escalera de 5 m se apoya en una pared vertical, con su pie a 3 m de la pared. ¿A qué altura de la pared llega la escalera?",
  "options": [
   {
    "key": "A",
    "text": "2 m"
   },
   {
    "key": "B",
    "text": "5,8 m"
   },
   {
    "key": "C",
    "text": "4 m"
   },
   {
    "key": "D",
    "text": "8 m"
   }
  ],
  "correctOption": "C",
  "explanation": "La escalera es la hipotenusa (5 m) y la distancia al pie es un cateto (3 m). Altura = √(5² − 3²) = √(25 − 9) = √16 = 4 m. La B suma los cuadrados (√34 ≈ 5,8) como si la escalera fuera un cateto; la A resta 5 − 3 sin usar Pitágoras.",
  "tags": [
   "triangulos"
  ]
 },
 {
  "id": "GEN-RC-Q44",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-15",
  "competencia": "Argumentación",
  "contentArea": "Geometría",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Un maestro de obra dice que para cercar un lote triangular de lados 12 m, 7 m y 4 m necesita 23 m de malla. Su afirmación es",
  "options": [
   {
    "key": "A",
    "text": "incorrecta, porque el perímetro de un triángulo se calcula como base por altura sobre dos."
   },
   {
    "key": "B",
    "text": "correcta, porque el perímetro es 12 + 7 + 4 = 23 m."
   },
   {
    "key": "C",
    "text": "correcta, porque tres medidas cualesquiera forman un triángulo y basta sumarlas."
   },
   {
    "key": "D",
    "text": "incorrecta, porque con esas medidas no existe el triángulo: 7 + 4 = 11 es menor que 12."
   }
  ],
  "correctOption": "D",
  "explanation": "Por la desigualdad triangular, los dos lados menores deben sumar más que el mayor. Aquí 7 + 4 = 11, que no supera 12: esos tres lados no se pueden cerrar en un triángulo, así que hay un error en las medidas. La B suma bien, pero sobre una figura imposible; la A confunde perímetro con área.",
  "tags": [
   "triangulos"
  ]
 },
 {
  "id": "GEN-RC-Q45",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-15",
  "competencia": "Formulación y ejecución",
  "contentArea": "Geometría",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "A la misma hora, un poste de 6 m proyecta una sombra de 4 m y un árbol proyecta una sombra de 10 m. ¿Cuál es la altura del árbol?",
  "options": [
   {
    "key": "A",
    "text": "15 m"
   },
   {
    "key": "B",
    "text": "6,7 m"
   },
   {
    "key": "C",
    "text": "12 m"
   },
   {
    "key": "D",
    "text": "24 m"
   }
  ],
  "correctOption": "A",
  "explanation": "Los triángulos poste-sombra y árbol-sombra son semejantes: 6/4 = h/10, así que h = 10 × 6 ÷ 4 = 15 m. La B invierte la razón (10 × 4 ÷ 6); la C suma la diferencia de sombras (6 + 6) en vez de usar la proporción.",
  "tags": [
   "triangulos"
  ]
 },
 {
  "id": "GEN-RC-Q46",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-16",
  "competencia": "Interpretación y representación",
  "contentArea": "Geometría",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Una persona sale de la biblioteca y camina 4 cuadras hacia el este. ¿A qué lugar llega?",
  "options": [
   {
    "key": "A",
    "text": "A la universidad."
   },
   {
    "key": "B",
    "text": "A la plaza."
   },
   {
    "key": "C",
    "text": "A ninguno de los tres lugares."
   },
   {
    "key": "D",
    "text": "Al hospital."
   }
  ],
  "correctOption": "D",
  "explanation": "La biblioteca está en (2, 3). Ir 4 cuadras al este suma 4 a x y deja y igual: (2 + 4, 3) = (6, 3), que es el hospital. La universidad está en (6, 6): para llegar habría que subir además 3 cuadras al norte.",
  "tags": [
   "plano"
  ]
 },
 {
  "id": "GEN-RC-Q47",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-16",
  "competencia": "Formulación y ejecución",
  "contentArea": "Geometría",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "¿Cuál es la distancia en línea recta entre la biblioteca y la universidad?",
  "options": [
   {
    "key": "A",
    "text": "700 m"
   },
   {
    "key": "B",
    "text": "1.000 m"
   },
   {
    "key": "C",
    "text": "350 m"
   },
   {
    "key": "D",
    "text": "500 m"
   }
  ],
  "correctOption": "D",
  "explanation": "De (2, 3) a (6, 6): 4 cuadras en x y 3 en y. Distancia recta = √(4² + 3²) = √25 = 5 cuadras = 500 m. La A es el recorrido por las calles (4 + 3 = 7 cuadras), que es más largo que la línea recta.",
  "tags": [
   "plano"
  ]
 },
 {
  "id": "GEN-RC-Q48",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-16",
  "competencia": "Argumentación",
  "contentArea": "Geometría",
  "situationContext": "comunitario-social",
  "kind": "single-select",
  "prompt": "Se trazará una ciclorruta recta que pase por la biblioteca y sea paralela a la calle que une el hospital con la universidad. Alguien afirma que la ciclorruta pasará por el punto (2, 8). Esto es",
  "options": [
   {
    "key": "A",
    "text": "cierto, porque la calle hospital-universidad es vertical (x = 6), y la paralela que pasa por la biblioteca también es vertical: x = 2."
   },
   {
    "key": "B",
    "text": "falso, porque una paralela a esa calle debe ser horizontal y pasar por y = 3."
   },
   {
    "key": "C",
    "text": "falso, porque el punto (2, 8) queda fuera del plano del pueblo."
   },
   {
    "key": "D",
    "text": "cierto, porque cualquier recta que pase por la biblioteca pasa también por (2, 8)."
   }
  ],
  "correctOption": "A",
  "explanation": "El hospital (6, 3) y la universidad (6, 6) comparten x = 6, así que esa calle es vertical. Una paralela que pase por la biblioteca (2, 3) es la recta vertical x = 2, y (2, 8) tiene x = 2: está sobre ella. La B confunde paralela con perpendicular; la D es falsa porque por un punto pasan infinitas rectas.",
  "tags": [
   "plano"
  ]
 },
 {
  "id": "GEN-RC-Q49",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-17",
  "competencia": "Interpretación y representación",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "Si van n estudiantes, ¿cuál expresión representa lo que paga cada uno, en pesos?",
  "options": [
   {
    "key": "A",
    "text": "1.200.000/n + 35.000"
   },
   {
    "key": "B",
    "text": "(1.200.000 + 35.000)/n"
   },
   {
    "key": "C",
    "text": "1.200.000 + 35.000n"
   },
   {
    "key": "D",
    "text": "1.200.000n + 35.000"
   }
  ],
  "correctOption": "A",
  "explanation": "Del bus, a cada uno le toca 1.200.000 ÷ n. La entrada no se reparte: cada uno paga sus 35.000 completos. Total por persona: 1.200.000/n + 35.000. La B reparte también la entrada; la C es lo que se recoge entre todos, no lo que paga cada uno.",
  "tags": [
   "ecuaciones"
  ]
 },
 {
  "id": "GEN-RC-Q50",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-17",
  "competencia": "Formulación y ejecución",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "Si al final cada estudiante pagó $75.000, ¿cuántos estudiantes fueron al paseo?",
  "options": [
   {
    "key": "A",
    "text": "16"
   },
   {
    "key": "B",
    "text": "40"
   },
   {
    "key": "C",
    "text": "30"
   },
   {
    "key": "D",
    "text": "20"
   }
  ],
  "correctOption": "C",
  "explanation": "1.200.000/n + 35.000 = 75.000 → 1.200.000/n = 40.000 → n = 1.200.000 ÷ 40.000 = 30. Comprobación: 1.200.000 ÷ 30 = 40.000, más 35.000, da 75.000. La A divide 1.200.000 ÷ 75.000 sin descontar la entrada; la B usa el 40.000 como si fuera la cantidad de estudiantes.",
  "tags": [
   "ecuaciones"
  ]
 },
 {
  "id": "GEN-RC-Q51",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": "GEN-RC-CTX-17",
  "competencia": "Argumentación",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "Un estudiante dice: «Si invitamos a más gente y vamos el doble, cada uno pagará la mitad». Si iban 30 y pagaban $75.000 cada uno, su afirmación es",
  "options": [
   {
    "key": "A",
    "text": "correcta, porque el costo del bus se reparte entre el doble de personas."
   },
   {
    "key": "B",
    "text": "incorrecta, porque al ir más estudiantes el costo por persona aumenta."
   },
   {
    "key": "C",
    "text": "incorrecta, porque solo la parte del bus se reduce a la mitad; con 60 estudiantes cada uno pagaría $55.000, no $37.500."
   },
   {
    "key": "D",
    "text": "correcta, porque 75.000 ÷ 2 = 37.500 sería lo que pague cada uno."
   }
  ],
  "correctOption": "C",
  "explanation": "Con 60 estudiantes: 1.200.000 ÷ 60 = 20.000 de bus, más 35.000 de entrada = 55.000. La mitad de 75.000 sería 37.500. No se reduce a la mitad porque la entrada es un valor fijo por persona que no depende de cuántos vayan. La B dice lo contrario de lo que pasa: sí baja, solo que no a la mitad.",
  "tags": [
   "ecuaciones"
  ]
 },
 {
  "id": "GEN-RC-Q52",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": null,
  "competencia": "Formulación y ejecución",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "laboral",
  "kind": "single-select",
  "prompt": "Un servidor guarda 3 × 10⁶ archivos y cada uno ocupa 4 × 10³ kilobytes. ¿Cuántos kilobytes ocupan en total?",
  "options": [
   {
    "key": "A",
    "text": "7 × 10⁹"
   },
   {
    "key": "B",
    "text": "1,2 × 10⁹"
   },
   {
    "key": "C",
    "text": "12 × 10¹⁸"
   },
   {
    "key": "D",
    "text": "1,2 × 10¹⁰"
   }
  ],
  "correctOption": "D",
  "explanation": "(3 × 10⁶) × (4 × 10³) = (3 × 4) × 10⁶⁺³ = 12 × 10⁹. En notación científica el primer número va entre 1 y 10: 12 × 10⁹ = 1,2 × 10¹⁰. La B se equivoca al correr la coma (12 × 10⁹ no es 1,2 × 10⁹); la C multiplica los exponentes en vez de sumarlos; la A suma 3 + 4.",
  "tags": [
   "unidades"
  ]
 },
 {
  "id": "GEN-RC-Q53",
  "module": "RC",
  "generated": true,
  "source": {
   "cuadernillo": "Banco de entrenamiento SESP",
   "year": 2026,
   "publisher": "Generado para este proyecto — NO es material del ICFES",
   "url": null
  },
  "contextId": null,
  "competencia": "Argumentación",
  "contentArea": "Álgebra y cálculo",
  "situationContext": "familiar-personal",
  "kind": "single-select",
  "prompt": "Para comprar baldosas, un estudiante convierte 2,5 m² a centímetros cuadrados así: 2,5 × 100 = 250 cm². Su procedimiento es",
  "options": [
   {
    "key": "A",
    "text": "correcto, porque 1 m tiene 100 cm."
   },
   {
    "key": "B",
    "text": "incorrecto, porque hay que dividir entre 100: 2,5 m² = 0,025 cm²."
   },
   {
    "key": "C",
    "text": "incorrecto, porque 1 m² = 100 cm × 100 cm = 10.000 cm², así que 2,5 m² = 25.000 cm²."
   },
   {
    "key": "D",
    "text": "correcto, porque al convertir áreas se usa el mismo factor que para longitudes."
   }
  ],
  "correctOption": "C",
  "explanation": "Un m² es un cuadrado de 100 cm × 100 cm, es decir 10.000 cm². Entonces 2,5 m² = 2,5 × 10.000 = 25.000 cm². Las áreas se convierten con el factor al cuadrado; usar solo 100 (opciones A y D) da un resultado 100 veces menor. La B divide cuando debe multiplicar: al pasar a una unidad más pequeña, el número crece.",
  "tags": [
   "unidades"
  ]
 }
]
export const CONTEXTS = [
 {
  "id": "GEN-RC-CTX-01",
  "module": "RC",
  "type": "tabla",
  "title": "Consumo eléctrico del hogar",
  "body": "Una familia revisa cuánta energía gasta cada aparato para decidir dónde recortar el recibo de la luz.",
  "table": {
   "headers": [
    "Aparato",
    "Potencia (W)",
    "Horas de uso al día"
   ],
   "rows": [
    [
     "Nevera",
     "150",
     "24"
    ],
    [
     "Televisor",
     "100",
     "5"
    ],
    [
     "Lavadora",
     "500",
     "1"
    ],
    [
     "Computador",
     "200",
     "6"
    ]
   ]
  },
  "appliesTo": [
   "GEN-RC-Q01",
   "GEN-RC-Q02",
   "GEN-RC-Q03"
  ]
 },
 {
  "id": "GEN-RC-CTX-02",
  "module": "RC",
  "type": "tabla",
  "title": "Medio de transporte de los estudiantes",
  "body": "En una universidad con 1.200 estudiantes matriculados se preguntó por el medio de transporte que usan principalmente para llegar al campus. Todos respondieron una sola opción.",
  "table": {
   "headers": [
    "Medio de transporte",
    "Porcentaje de estudiantes"
   ],
   "rows": [
    [
     "Bus",
     "45 %"
    ],
    [
     "Bicicleta",
     "20 %"
    ],
    [
     "A pie",
     "18 %"
    ],
    [
     "Motocicleta",
     "12 %"
    ],
    [
     "Carro particular",
     "5 %"
    ]
   ]
  },
  "appliesTo": [
   "GEN-RC-Q04",
   "GEN-RC-Q05",
   "GEN-RC-Q06"
  ]
 },
 {
  "id": "GEN-RC-CTX-03",
  "module": "RC",
  "type": "tabla",
  "title": "Planes de internet móvil",
  "body": "Un operador ofrece tres planes. El cargo fijo se paga siempre; los gigabytes adicionales se cobran solo si se supera lo incluido.",
  "table": {
   "headers": [
    "Plan",
    "Cargo fijo mensual",
    "GB incluidos",
    "Costo por GB adicional"
   ],
   "rows": [
    [
     "A",
     "$ 40.000",
     "10",
     "$ 3.000"
    ],
    [
     "B",
     "$ 60.000",
     "25",
     "$ 2.000"
    ],
    [
     "C",
     "$ 90.000",
     "Ilimitado",
     "—"
    ]
   ]
  },
  "appliesTo": [
   "GEN-RC-Q07",
   "GEN-RC-Q08",
   "GEN-RC-Q09"
  ]
 },
 {
  "id": "GEN-RC-CTX-04",
  "module": "RC",
  "type": "datos",
  "title": "Notas de un parcial",
  "body": "Un docente registra la nota (en escala de 0 a 5) que obtuvieron los 10 estudiantes de un curso:\n\n3,0 — 4,5 — 2,5 — 3,5 — 4,0 — 3,0 — 5,0 — 2,0 — 3,0 — 4,0\n\nSe aprueba con 3,0 o más.",
  "appliesTo": [
   "GEN-RC-Q10",
   "GEN-RC-Q11",
   "GEN-RC-Q12"
  ]
 },
 {
  "id": "GEN-RC-CTX-05",
  "module": "RC",
  "type": "situacion",
  "title": "Tanque de agua",
  "body": "Una finca instala un tanque cilíndrico para almacenar agua lluvia. El tanque tiene 2 metros de diámetro y 3 metros de altura. Para los cálculos use π ≈ 3,14.",
  "appliesTo": [
   "GEN-RC-Q13",
   "GEN-RC-Q14"
  ]
 },
 {
  "id": "GEN-RC-CTX-06",
  "module": "RC",
  "type": "tabla",
  "title": "Ventas de una papelería",
  "body": "El dueño de una papelería revisa las ventas de los primeros cuatro meses del año.",
  "table": {
   "headers": [
    "Mes",
    "Cuadernos vendidos",
    "Lápices vendidos",
    "Total vendido"
   ],
   "rows": [
    [
     "Enero",
     "120",
     "300",
     "$ 1.500.000"
    ],
    [
     "Febrero",
     "90",
     "250",
     "$ 1.200.000"
    ],
    [
     "Marzo",
     "200",
     "450",
     "$ 2.400.000"
    ],
    [
     "Abril",
     "80",
     "200",
     "$ 1.000.000"
    ]
   ]
  },
  "appliesTo": [
   "GEN-RC-Q16",
   "GEN-RC-Q17",
   "GEN-RC-Q18"
  ]
 },
 {
  "id": "GEN-RC-CTX-07",
  "module": "RC",
  "type": "situacion",
  "title": "Mezcla de concreto",
  "body": "Un maestro de obra prepara concreto con la proporción 1 : 2 : 3, es decir, una parte de cemento, dos de arena y tres de grava, medidas en volumen.",
  "appliesTo": [
   "GEN-RC-Q19",
   "GEN-RC-Q20",
   "GEN-RC-Q21"
  ]
 },
 {
  "id": "GEN-RC-CTX-08",
  "module": "RC",
  "type": "situacion",
  "title": "Tarifa de taxi",
  "body": "En una ciudad, el taxi cobra $ 4.500 de banderazo —un cargo fijo que se paga al iniciar el viaje— más $ 1.200 por cada kilómetro recorrido.",
  "appliesTo": [
   "GEN-RC-Q22",
   "GEN-RC-Q23",
   "GEN-RC-Q24"
  ]
 },
 {
  "id": "GEN-RC-CTX-09",
  "module": "RC",
  "type": "tabla",
  "title": "Encuesta sobre la cafetería",
  "body": "En una empresa con 200 empleados se preguntó por el servicio de la cafetería. Todos respondieron una sola opción.",
  "table": {
   "headers": [
    "Respuesta",
    "Número de empleados"
   ],
   "rows": [
    [
     "Muy satisfecho",
     "30"
    ],
    [
     "Satisfecho",
     "70"
    ],
    [
     "Indiferente",
     "40"
    ],
    [
     "Insatisfecho",
     "45"
    ],
    [
     "Muy insatisfecho",
     "15"
    ]
   ]
  },
  "appliesTo": [
   "GEN-RC-Q25",
   "GEN-RC-Q26",
   "GEN-RC-Q27"
  ]
 },
 {
  "id": "GEN-RC-CTX-10",
  "module": "RC",
  "type": "situacion",
  "title": "Pintar una pared",
  "body": "Una pared rectangular mide 6 metros de largo por 2,5 metros de alto. Sobre ella hay una ventana de 1,5 metros de ancho por 1 metro de alto, que no se pinta. Un galón de pintura rinde 20 m² por mano.",
  "appliesTo": [
   "GEN-RC-Q28",
   "GEN-RC-Q29",
   "GEN-RC-Q30"
  ]
 },
 {
  "id": "GEN-LC-CTX-01",
  "module": "LC",
  "type": "texto",
  "title": "Centros sin carros",
  "body": "Cada vez más ciudades cierran su centro histórico a los automóviles particulares. Los críticos sostienen que la medida asfixia al comercio: si el cliente no puede estacionar en la puerta, se va a otra parte.\n\nLa evidencia, sin embargo, apunta en dirección contraria. En Pontevedra el comercio del centro creció después de la peatonalización, y en Oslo los locales reportaron más visitantes, no menos. La explicación es sencilla: un automóvil ocupa el espacio de diez peatones y transporta, en promedio, a 1,2 personas. Quien camina se detiene en las vitrinas; quien conduce, no.\n\nNada de esto significa que peatonalizar sea gratis. Hay costos reales de transición y hay personas —con movilidad reducida, con mercancía pesada— para quienes el carro no es un capricho sino una necesidad. Pero confundir esas excepciones con un argumento general es, precisamente, el error que conviene evitar.",
  "appliesTo": [
   "GEN-LC-Q01",
   "GEN-LC-Q02",
   "GEN-LC-Q03"
  ]
 },
 {
  "id": "GEN-LC-CTX-02",
  "module": "LC",
  "type": "texto",
  "title": "El cerebro no se apaga",
  "body": "Durante décadas se creyó que dormir era un estado pasivo, una especie de apagón del cerebro. Hoy sabemos que ocurre lo contrario.\n\nMientras dormimos, el cerebro consolida lo aprendido durante el día: las conexiones entre neuronas que se usaron se refuerzan, y las que no, se debilitan. En 2013 un equipo de la Universidad de Rochester describió además el sistema glinfático, una red que durante el sueño profundo aumenta su actividad y arrastra desechos metabólicos acumulados en el tejido cerebral.\n\nDicho de otro modo: el cerebro no se apaga para descansar, se queda despierto para hacer el aseo.",
  "appliesTo": [
   "GEN-LC-Q04",
   "GEN-LC-Q05",
   "GEN-LC-Q06"
  ]
 },
 {
  "id": "GEN-LC-CTX-03",
  "module": "LC",
  "type": "texto",
  "title": "El mar",
  "body": "La primera vez que mi abuela vio el mar tenía setenta y tres años. Llegamos al mediodía y ella se bajó del bus sin soltar la cartera, como si en cualquier momento alguien fuera a pedirle cuentas.\n\nCaminó hasta la orilla con los zapatos puestos. Se quedó mirando el agua un rato largo, sin decir nada. Después se agachó, metió dos dedos y se los llevó a la boca.\n\n—Sí es salada —dijo.\n\nY volvió al bus.",
  "appliesTo": [
   "GEN-LC-Q07",
   "GEN-LC-Q08",
   "GEN-LC-Q09"
  ]
 },
 {
  "id": "GEN-LC-CTX-04",
  "module": "LC",
  "type": "texto-discontinuo",
  "title": "Pieza publicitaria",
  "body": "Descripción de un aviso publicitario de una entidad financiera.\n\nSobre fondo blanco aparece la fotografía de una mujer joven sonriendo frente a un computador portátil.\n\nEn letras grandes y rojas, ocupando el centro del aviso:\n«TU PRIMER CRÉDITO, APROBADO EN 5 MINUTOS»\n\nDebajo, en letra mediana:\n«Sin codeudor. Sin filas. Sin papeleo.»\n\nEn la esquina inferior derecha, en letra muy pequeña y gris claro:\n«Tasa de interés 2,1 % mensual. Sujeto a estudio de crédito. Consulte términos y condiciones.»",
  "appliesTo": [
   "GEN-LC-Q10",
   "GEN-LC-Q11",
   "GEN-LC-Q12"
  ]
 },
 {
  "id": "GEN-LC-CTX-05",
  "module": "LC",
  "type": "texto",
  "title": "La queja de siempre",
  "body": "Cada cierto tiempo reaparece la queja: los jóvenes ya no leen. Quienes la repiten suelen apoyarse en una estadística —el número de libros leídos al año— y en una nostalgia. Convendría revisar las dos.\n\nLa estadística mide libros, no lectura. Un adolescente que pasa cuatro horas diarias entre mensajes, artículos, subtítulos y foros está leyendo, aunque no esté leyendo novelas. Y la nostalgia suele recordar una época dorada que nunca existió: en 1950, en este país, más de un tercio de la población adulta no sabía leer.\n\nEl problema real no es que los jóvenes no lean. Es que leen muchísimo y casi nunca les enseñamos a desconfiar de lo que leen.",
  "appliesTo": [
   "GEN-LC-Q13",
   "GEN-LC-Q14",
   "GEN-LC-Q15"
  ]
 },
 {
  "id": "GEN-LC-CTX-06",
  "module": "LC",
  "type": "texto",
  "title": "El ruido no es una molestia",
  "body": "Durante mucho tiempo el ruido se consideró una molestia, no un riesgo. Eso cambió cuando se empezaron a documentar sus efectos sobre el cuerpo: con exposición sostenida por encima de cierto umbral, el organismo responde como ante una amenaza, con aumento de la presión arterial y liberación de hormonas de estrés, incluso mientras la persona duerme y no es consciente del sonido.\n\nLo contraintuitivo es esto último. Uno puede acostumbrarse al ruido en el sentido de dejar de notarlo, pero el cuerpo no se acostumbra en el sentido de dejar de reaccionar. Quien vive junto a una avenida duerme las mismas horas que quien vive en una calle silenciosa, y aun así descansa menos.\n\nVarias ciudades han empezado a actuar en consecuencia: mapas de ruido, restricciones horarias, pavimentos que absorben sonido. Falta todavía que el ciudadano lo perciba como lo que es: un asunto de salud, y no de cortesía.",
  "appliesTo": [
   "GEN-LC-Q16",
   "GEN-LC-Q17",
   "GEN-LC-Q18"
  ]
 },
 {
  "id": "GEN-LC-CTX-07",
  "module": "LC",
  "type": "texto",
  "title": "El sobre",
  "body": "ESCENA ÚNICA\n\nUna cocina. MARTA, de pie, sostiene un sobre cerrado. ENTRA JULIÁN con una caja.\n\nJULIÁN: ¿Llegó?\nMARTA: Llegó.\nJULIÁN: ¿Y?\nMARTA: No lo he abierto.\nJULIÁN: Son las siete de la noche, Marta. Eso llegó a las diez de la mañana.\nMARTA: (Sin levantar la vista.) Ya sé qué hora es.\n\nJULIÁN deja la caja en el piso. Se sienta. Espera.\n\nJULIÁN: Lo que diga ahí no cambia nada.\nMARTA: Lo cambia todo, y tú lo sabes.\nJULIÁN: Lo que yo sé es que llevas todo el día de pie sobre la misma baldosa.\n\n(MARTA mira el sobre. Lo deja sobre la mesa, sin abrir. Sale.)\n\nTELÓN.",
  "appliesTo": [
   "GEN-LC-Q19",
   "GEN-LC-Q20",
   "GEN-LC-Q21"
  ]
 },
 {
  "id": "GEN-LC-CTX-08",
  "module": "LC",
  "type": "texto-discontinuo",
  "title": "Caricatura de prensa",
  "body": "Descripción de una caricatura publicada en un diario.\n\nViñeta única. En el centro, un hombre de traje y corbata, sonriente, sostiene un megáfono y se dirige a una multitud. Sobre su cabeza, un bocadillo grande dice:\n«¡HAY QUE APRETARSE EL CINTURÓN!»\n\nEl hombre está de pie sobre una tarima. La tarima está hecha de fajos de billetes apilados.\n\nAbajo, en la multitud, varias figuras muy delgadas dibujadas con trazo simple miran hacia arriba. Una de ellas dice, en un bocadillo pequeño y en letra menuda:\n«¿Cuál cinturón?»",
  "appliesTo": [
   "GEN-LC-Q22",
   "GEN-LC-Q23",
   "GEN-LC-Q24"
  ]
 },
 {
  "id": "GEN-LC-CTX-09",
  "module": "LC",
  "type": "texto",
  "title": "La línea de salida",
  "body": "Nos gusta creer que el talento y el esfuerzo bastan. La idea es atractiva porque parece justa: quien llegó lejos lo hizo por mérito propio y quien no llegó, por algo será.\n\nEl problema no es que el mérito no exista. Existe. El problema es que lo medimos desde la línea de llegada, suponiendo que todos arrancaron de la misma línea de salida. Dos estudiantes obtienen el mismo puntaje; uno estudió en una biblioteca y el otro entre turnos de trabajo. El puntaje es el mismo. El mérito, evidentemente, no.\n\nInsistir en esto no es negar el esfuerzo de nadie. Es advertir que una sociedad que confunde resultado con mérito deja de preguntarse por las condiciones en que ese resultado se produjo, y esa pregunta es precisamente la que permite corregir algo.",
  "appliesTo": [
   "GEN-LC-Q25",
   "GEN-LC-Q26",
   "GEN-LC-Q27"
  ]
 },
 {
  "id": "GEN-LC-CTX-10",
  "module": "LC",
  "type": "texto",
  "title": "Catorce cajas",
  "body": "Mi papá guardaba los recibos. Todos. Los del mercado, los del taller, los de la droguería, los de hacía veinte años. Los metía en cajas de zapatos, y las cajas en el clóset, y cuando el clóset se llenó, debajo de la cama.\n\nCuando murió nos tocó sacarlas. Eran catorce cajas. Mi hermana quería botarlas de una vez, y yo le dije que esperara, que mirara, y abrimos una al azar. Era de 2003. Había un recibo de una heladería, de un domingo, por tres helados.\n\nÉramos tres hermanos.\n\nNos quedamos ahí, sentados en el piso, mirando un papelito amarillo que no servía para nada.",
  "appliesTo": [
   "GEN-LC-Q28",
   "GEN-LC-Q29",
   "GEN-LC-Q30"
  ]
 },
 {
  "id": "GEN-IN-CTX-01",
  "module": "IN",
  "type": "cloze",
  "title": "Read the following email and choose the best option for each gap.",
  "body": "Dear Mr. Carter,\n\nI am writing to  (1)  for the position of junior software developer advertised on your website.\n\nI recently  (2)  from university with a degree in systems engineering. During my studies I  (3)  two mobile applications and completed a six-month internship at a local company. I am available to start  (4) .\n\nI look forward to hearing from you.\n\nYours sincerely,\nDaniel Ruiz",
  "appliesTo": [
   "GEN-IN-Q09",
   "GEN-IN-Q10",
   "GEN-IN-Q11",
   "GEN-IN-Q12"
  ]
 },
 {
  "id": "GEN-IN-CTX-02",
  "module": "IN",
  "type": "texto",
  "title": "Why Colombian coffee growers are planting trees",
  "body": "For decades, coffee in Colombia was grown in open fields, under full sun. The method produced larger harvests in the short term, but it also exhausted the soil and left the plants exposed to rising temperatures. Today, a growing number of farmers in Huila and Nariño are returning to an older practice: planting coffee under the shade of native trees.\n\nThe results are mixed but promising. Shade-grown farms produce around 15 % less coffee per hectare, yet their beans sell at a higher price, because buyers associate shade cultivation with better flavour and lower environmental impact. The trees also reduce soil erosion and provide a habitat for birds.\n\nNot everyone is convinced. Smaller producers argue that they cannot afford to wait the four or five years that the trees need to grow before the benefits appear. For them, a 15 % drop in volume is not a trade-off; it is a risk they cannot take.",
  "appliesTo": [
   "GEN-IN-Q13",
   "GEN-IN-Q14",
   "GEN-IN-Q15"
  ]
 },
 {
  "id": "GEN-IN-CTX-03",
  "module": "IN",
  "type": "cloze",
  "title": "Read the following text and choose the best option for each gap.",
  "body": "Last year I  (1)  a job as a junior developer at a small company. At first I found the work difficult, because I was not  (2)  to working in a team: at university I had done almost everything on my own.\n\nOver time, however, I  (3)  to ask for help when I needed it, and things improved a lot. Today I am  (4)  of the product we built together.",
  "appliesTo": [
   "GEN-IN-Q24",
   "GEN-IN-Q25",
   "GEN-IN-Q26",
   "GEN-IN-Q27"
  ]
 },
 {
  "id": "GEN-IN-CTX-04",
  "module": "IN",
  "type": "texto",
  "title": "The quiet return of the bicycle in Bogotá",
  "body": "Bogotá built its first permanent bicycle lanes in the late 1990s. For years they were seen as a curiosity: useful for weekend recreation, but not for getting to work. That perception has changed. The city now has one of the largest bicycle lane networks in Latin America, and on a typical weekday hundreds of thousands of trips are made by bicycle.\n\nThe shift was not only about infrastructure. Surveys suggest that the decisive factor for many new cyclists was time: during rush hour, a bicycle often reaches the destination faster than a car or a bus, and at no cost. Safety, however, remains the main reason people give for not cycling, and theft is a close second.\n\nThe city's response has been to build protected lanes instead of merely painted ones, and to install secure bicycle parking at transit stations. Officials admit that progress is uneven: the network is densest in the areas that needed it least.",
  "appliesTo": [
   "GEN-IN-Q28",
   "GEN-IN-Q29",
   "GEN-IN-Q30"
  ]
 },
 {
  "id": "GEN-IN-CTX-05",
  "module": "IN",
  "type": "vocabulary-matching",
  "title": "Qualities at work (Parte 2 — vocabulario)",
  "body": "Ejercicio de emparejamiento de vocabulario: se debe relacionar cada descripción en inglés de la columna izquierda con la palabra de la columna derecha que mejor la describe. Una palabra de la columna derecha se usa en el ejemplo y sobran dos sin usar.\n\nWord bank: A. careful B. creative C. flexible D. patient E. ambitious F. honest G. reliable H. sociable.\n\nEjemplo (no puntuado): \"She never misses a deadline, and you can always count on her to be there.\" → reliable (G).",
  "wordBank": [
   {
    "key": "A",
    "text": "careful"
   },
   {
    "key": "B",
    "text": "creative"
   },
   {
    "key": "C",
    "text": "flexible"
   },
   {
    "key": "D",
    "text": "patient"
   },
   {
    "key": "E",
    "text": "ambitious"
   },
   {
    "key": "F",
    "text": "honest"
   },
   {
    "key": "G",
    "text": "reliable"
   },
   {
    "key": "H",
    "text": "sociable"
   }
  ],
  "appliesTo": [
   "GEN-IN-Q31",
   "GEN-IN-Q32",
   "GEN-IN-Q33",
   "GEN-IN-Q34",
   "GEN-IN-Q35"
  ]
 },
 {
  "id": "GEN-RC-CTX-11",
  "module": "RC",
  "type": "texto",
  "title": "Idiomas en una empresa de software",
  "body": "Una empresa de software tiene 60 empleados. Al revisar sus hojas de vida se encontró que 34 hablan inglés, 20 hablan portugués y 9 hablan ambos idiomas.",
  "appliesTo": [
   "GEN-RC-Q31",
   "GEN-RC-Q32",
   "GEN-RC-Q33"
  ]
 },
 {
  "id": "GEN-RC-CTX-12",
  "module": "RC",
  "type": "texto",
  "title": "PIN de una aplicación",
  "body": "Una aplicación bancaria pide crear un PIN de 4 dígitos. Cada dígito puede ser cualquier número del 0 al 9.",
  "appliesTo": [
   "GEN-RC-Q34",
   "GEN-RC-Q35",
   "GEN-RC-Q36"
  ]
 },
 {
  "id": "GEN-RC-CTX-13",
  "module": "RC",
  "type": "tabla",
  "title": "Bombillos en una caja",
  "body": "Una ferretería recibió una caja con dos tipos de bombillos. Antes de venderlos los revisó y registró cuántos salieron defectuosos.",
  "table": {
   "headers": [
    "Tipo",
    "Buenos",
    "Defectuosos",
    "Total"
   ],
   "rows": [
    [
     "LED",
     "27",
     "3",
     "30"
    ],
    [
     "Ahorrador",
     "16",
     "4",
     "20"
    ],
    [
     "Total",
     "43",
     "7",
     "50"
    ]
   ]
  },
  "appliesTo": [
   "GEN-RC-Q37",
   "GEN-RC-Q38",
   "GEN-RC-Q39"
  ]
 },
 {
  "id": "GEN-RC-CTX-14",
  "module": "RC",
  "type": "texto",
  "title": "Encuesta de conectividad",
  "body": "Una alcaldía quiere saber cuántos de los 8.000 hogares del municipio tienen internet. Encuestó 400 hogares elegidos al azar en todo el municipio (zona urbana y veredas) y 260 respondieron que sí tienen. La ficha técnica indica un margen de error de ± 5 puntos porcentuales.",
  "appliesTo": [
   "GEN-RC-Q40",
   "GEN-RC-Q41",
   "GEN-RC-Q42"
  ]
 },
 {
  "id": "GEN-RC-CTX-15",
  "module": "RC",
  "type": "texto",
  "title": "Medidas en una obra",
  "body": "En una obra se toman varias medidas con cinta métrica para resolver problemas del día a día: apoyar escaleras, cercar lotes y estimar alturas sin subirse a ellas.",
  "appliesTo": [
   "GEN-RC-Q43",
   "GEN-RC-Q44",
   "GEN-RC-Q45"
  ]
 },
 {
  "id": "GEN-RC-CTX-16",
  "module": "RC",
  "type": "texto",
  "title": "Mapa en cuadrícula",
  "body": "El centro de un pueblo se representa en un plano cartesiano. La plaza está en el origen (0, 0), el eje x apunta al este y el eje y al norte, y cada unidad equivale a una cuadra de 100 m. La biblioteca está en (2, 3), el hospital en (6, 3) y la universidad en (6, 6).",
  "appliesTo": [
   "GEN-RC-Q46",
   "GEN-RC-Q47",
   "GEN-RC-Q48"
  ]
 },
 {
  "id": "GEN-RC-CTX-17",
  "module": "RC",
  "type": "texto",
  "title": "Paseo de fin de semestre",
  "body": "Un grupo de estudiantes organiza un paseo. El alquiler del bus cuesta $1.200.000 en total y se divide en partes iguales entre los que vayan. Además, cada estudiante paga $35.000 por su entrada al parque.",
  "appliesTo": [
   "GEN-RC-Q49",
   "GEN-RC-Q50",
   "GEN-RC-Q51"
  ]
 }
]
