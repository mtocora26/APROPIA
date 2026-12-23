// Metadatos de los módulos Saber Pro (competencias, pesos y tiempo objetivo por pregunta). Fuente: guías ICFES; ver docs/saber/FUENTES.md.
export const MODULES = [
 {
  "id": "RC",
  "name": "Razonamiento Cuantitativo",
  "color": "#2563eb",
  "kind": "single-select",
  "targetSeconds": 100,
  "competencias": [
   {
    "name": "Interpretación y representación",
    "weight": 0.33
   },
   {
    "name": "Formulación y ejecución",
    "weight": 0.33
   },
   {
    "name": "Argumentación",
    "weight": 0.34
   }
  ]
 },
 {
  "id": "LC",
  "name": "Lectura Crítica",
  "color": "#7c3aed",
  "kind": "single-select",
  "targetSeconds": 100,
  "competencias": [
   {
    "name": "Identifica contenidos locales",
    "weight": 0.26
   },
   {
    "name": "Comprende articulación y sentido global",
    "weight": 0.4
   },
   {
    "name": "Reflexiona y evalúa el contenido",
    "weight": 0.34
   }
  ]
 },
 {
  "id": "CC",
  "name": "Competencias Ciudadanas",
  "color": "#059669",
  "kind": "single-select",
  "targetSeconds": 90,
  "competencias": [
   {
    "name": "Conocimientos",
    "weight": 0.3
   },
   {
    "name": "Argumentación",
    "weight": 0.2
   },
   {
    "name": "Multiperspectivismo",
    "weight": 0.3
   },
   {
    "name": "Pensamiento sistémico",
    "weight": 0.2
   }
  ]
 },
 {
  "id": "IN",
  "name": "Inglés",
  "color": "#d97706",
  "kind": "single-select",
  "targetSeconds": 90,
  "parts": [
   {
    "name": "Parte 1",
    "weight": 0.11
   },
   {
    "name": "Parte 2",
    "weight": 0.11
   },
   {
    "name": "Parte 3",
    "weight": 0.11
   },
   {
    "name": "Parte 4",
    "weight": 0.18
   },
   {
    "name": "Parte 5",
    "weight": 0.16
   },
   {
    "name": "Parte 6",
    "weight": 0.11
   },
   {
    "name": "Parte 7",
    "weight": 0.22
   }
  ]
 },
 {
  "id": "CE",
  "name": "Comunicación Escrita",
  "color": "#dc2626",
  "kind": "essay",
  "essayScaling": {
   "15": {
    "planningMinutes": 4,
    "writingMinutes": 11
   },
   "30": {
    "planningMinutes": 8,
    "writingMinutes": 22
   },
   "60": {
    "planningMinutes": 10,
    "writingMinutes": 30
   }
  },
  "rubricCriteria": [
   "planteamiento",
   "organizacion",
   "formaExpresion"
  ]
 },
 {
  "id": "FP",
  "name": "Formulación de Proyectos de Ingeniería",
  "color": "#0d9488",
  "kind": "single-select",
  "targetSeconds": 105,
  "competencias": [
   {
    "name": "Reconoce e identifica condiciones políticas, legislativas, socioeconómicas, técnicas y ambientales del entorno, relevantes para la caracterización y formulación de proyectos.",
    "weight": 0.4
   },
   {
    "name": "Formula y evalúa el proyecto, apoyándose en un marco metodológico pertinente, a partir de las consideraciones del entorno y del análisis de alternativas.",
    "weight": 0.4
   },
   {
    "name": "Reconoce su papel y responsabilidad disciplinar, social y ética como ingeniero en un contexto de desempeño profesional.",
    "weight": 0.2
   }
  ]
 },
 {
  "id": "DS",
  "name": "Diseño de Software",
  "color": "#db2777",
  "kind": "single-select",
  "targetSeconds": 100,
  "competencias": [
   {
    "name": "Analizar alternativas de solución y selecciona la más adecuada, teniendo en cuenta criterios técnicos, económicos, financieros, sociales, éticos y ambientales.",
    "weight": 0.34
   },
   {
    "name": "Identificar y formular un problema de diseño a partir del análisis de una situación contextualizada, basado en información que puede ser incompleta, sobrante o incierta.",
    "weight": 0.33
   },
   {
    "name": "Aplicar los conocimientos de las matemáticas, las ciencias, la tecnología y las ciencias de la ingeniería, para especificar de forma detallada un producto tecnológico.",
    "weight": 0.33
   }
  ]
 },
 {
  "id": "PC",
  "name": "Pensamiento Científico",
  "color": "#65a30d",
  "kind": "single-select",
  "targetSeconds": 105,
  "competencias": [
   {
    "name": "Adquirir e interpretar información para abordar y entender una situación problema",
    "weight": 0.2
   },
   {
    "name": "Analizar críticamente los resultados y derivar conclusiones",
    "weight": 0.2
   },
   {
    "name": "Comprender, comparar, utilizar o proponer modelos que permiten describir, explicar y predecir fenómenos o sistemas",
    "weight": 0.2
   },
   {
    "name": "Establecer estrategias adecuadas para abordar y resolver problemas",
    "weight": 0.2
   },
   {
    "name": "Plantear preguntas y proponer explicaciones o conjeturas que puedan ser abordadas con rigor científico",
    "weight": 0.2
   }
  ]
 }
]
