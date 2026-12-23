---
name: "clase-aplika-ingles"
description: "Preparar una clase de inglés para Aplika: leer la hoja CEFR, planear los 90 minutos, armar la presentación visual con marca Aplika, el guion con juegos de Apropia y la nota en Obsidian."
---

# Preparar una clase para Aplika (Manuel, tutor freelance)

Usa esto cuando Manuel pase el enlace de la hoja CEFR de un estudiante o pida preparar una clase.

## 0. Primero, el calendario
Cada vez que Manuel pida preparar clases (hoy, mañana o "las pendientes"), antes de preguntar nada revisa su Google Calendar con el conector (list_events):
- Las clases están en el calendario "MANUEL Tocora- Ingles" (solo lectura), no en el calendario principal, que sale vacío. Usa list_calendars para resolver el id y list_events con ese calendarId y el rango del día pedido, orden por hora de inicio.
- El título del evento trae el nombre del estudiante o estudiantes (una clase puede ser de 2); la descripción trae el enlace de la hoja CEFR de cada uno, así que úsalos directamente con el conector de Google Sheets (get_values). Si un evento no trae enlace, pídeselo a Manuel solo para ese estudiante.
- Las clases son de 90 minutos. Lista el día en una tabla corta (hora, estudiantes, si hay hoja) y marca cuáles ya pasaron según la hora actual; prepara solo las pendientes.
- Si el calendario no está conectado, busca el conector (SearchMcpRegistry → SuggestConnectors) en vez de pedirle el horario a mano.
- El calendario también sirve para el reporte posterior: confirma quiénes estaban agendados (por ejemplo si una persona ya no aparece en el evento, no la reportes como ausente sin confirmarlo).

## Reglas fijas (Manuel las pidió para no repetir errores)
- Contenido real, práctico y natural: nada de preguntas incómodas, forzadas o sin sentido. El contenido pasa por aprobación de la academia.
- Warm-up conversacional y abierto (romper el hielo): el profesor cuenta algo corto y real, luego una pregunta abierta y seguimientos (Really? Why? Tell me more). Sin cuestionario de preguntas cerradas y sin corregir en ese bloque.
- No se asigna tarea ni homework en ningún lugar (ni en el wrap-up, ni en el guion, ni en el reporte). El cierre es una tarjeta "Today you can".
- Integrar las cuatro habilidades (speaking, listening, reading, writing) y gramática, usando el chat y las herramientas de Zoom, no todo en Apropia. El modelo de clase se va perfeccionando clase a clase.
- Mucha interacción y análisis de los propios errores del estudiante (Error detective, frases que dijo hoy). Ayudar a Manuel con qué decir y cómo decirlo (frases en inglés por paso), porque se pone nervioso o se queda sin palabras.
- Varias respuestas correctas: enseñar por qué una encaja mejor en ese caso (mejor / también correcta / no correcta, con el porqué de cada opción).
- Cada diapositiva de gramática y vocabulario trae la traducción simple al español y los usos de cada modal o verbo, más una diapositiva de referencia con la tabla de significados. Las notas del orador traen la misma chuleta, porque Manuel no alcanza a prepararla ni recordarla.
- No mostrar el tiempo en las diapositivas (nada de "5 minutes" en etiquetas ni títulos). Los minutos van solo en las notas del orador y en el guion; Manuel lleva el tiempo.

## 1. Leer la hoja y decidir contenido
- Lee la hoja con el conector de Google Drive. Filas = paquetes (Topics and Vocabulary, Grammar, Cultural Content, Skills Work), con Check, Estado y comentario del profesor.
- Estados: 100-80% Learnt, 70-50% Reinforce this, 40-10% Reinforce, 0% To be learned.
- Elige 1 o 2 temas relacionados que NO estén aprendidos y que se conecten entre sí (vocabulario + la gramática que lo usa). No repitas lo que ya está en Learnt.
- Clase individual de 90 minutos: unos 5 de espera al inicio y 5 de descanso hacia el minuto 45. Metodología scaffolding de la academia.
- Define 3 o 4 objetivos medibles ("podrá decir 5 frases con...").

### Lectura de exportes CSV
Si las hojas llegan como archivos subidos (CSV en texto), léelos con el módulo csv: el nombre del nivel está en la columna 0 y hay grupos de 4 columnas (ítem, check, estado, comentario) para Topics, Grammar, Cultural Content y Skills. No hace falta leer los enlaces de Google si ya vienen los archivos.

### Clase para dos estudiantes (niveles mezclados)
La clase es de las dos personas, no de una con la otra de acompañante.
- Cruza las dos hojas y busca ítems que NINGUNA tenga en Learnt: ideal uno en 0% para la más atrasada y 70-50% para la más avanzada. Confirma el cruce y dilo en el guion.
- Mismo tema para las dos, dos niveles de reto en la misma actividad: tarjeta A con frases de apoyo y tarjeta B sin frases hechas (rótulos neutros, no "fácil/difícil").
- Los papeles se intercambian (por ejemplo tendera y clienta); la más avanzada modela y guía en lo que domina, la otra repite y luego al revés.
- Alterna quién responde primero; notas del orador con guía por estudiante.
- Juegos de Apropia con campo nivel (1 o 2) y turnos alternados con los nombres de las dos.

## 2. Presentación (tipo Slides, no archivo .pptx salvo que lo pida)
Identidad Aplika, no el sistema de diseño de Apropia: logo en portada y pie, franja de 4 colores arriba, azul de marca #0b5fc4, acento #f0a000, tinta #0a1033, tipografías Poppins (títulos) e Inter (texto), diapositivas de 1920x1080. Contenido en inglés con traducción al español en texto pequeño donde ayude; notas del orador en español con la marca de minutos.

Visual, no seco. Reglas:
- Cada diapositiva de contenido lleva un elemento visual propio: ilustración, bandera, icono o esquema. Nunca solo texto y tablas.
- Vocabulario: un icono por palabra, en cuadrícula, con su traducción al español debajo. Países y nacionalidades: bandera dibujada en SVG (los emojis de bandera no se ven en Windows). Hora y fechas: reloj o calendario dibujado. Gramática: diagramas de flechas y colores por función (sujeto, verbo, s).
- Prefiere SVG propio en la paleta de Aplika (sin derechos de autor y siempre se ven). Fotos reales solo si Manuel las descarga de Pexels, Unsplash o Wikimedia y las sube; desde el entorno de la sesión esos sitios están bloqueados. No copies fotos de Facebook ni de la web de Aplika.
- Texto corto: una idea por diapositiva, máximo 3 o 4 líneas. Revelado por clic (fragmentos) para que el estudiante responda antes de ver la respuesta.
- Estructura de 90 minutos: portada, goals, warm-up, bloques de enseñanza, práctica, break (azul, centrado), bloques 2, cultura, speaking, juego, wrap-up (tarjeta "Today you can", sin tarea).
- Reparte los minutos antes de escribir y verifica que sumen 90.
- En la portada siempre va el nombre del profesor: "Teacher Manuel Tocora", bajo la línea de Aplika Digital School y el nivel.
- Una deck nueva no tiene el logo ni la franja: usa copy_asset desde un deck anterior y los ids nuevos de /_blob/.
- Revisa cada diapositiva visualmente con el emulador (skill artifact-emulator): textos que se salen, iconos pequeños, espacios vacíos. El emulador muestra el logo y la franja subidos como marcadores; es normal.

### Juegos en la presentación: sin plan B
- Cada actividad está en un solo lugar: o es un juego de Apropia o es una actividad de diapositiva. Nunca las dos, y no hay planes B en diapositivas (si Apropia no funciona, tampoco hay internet y no hay clase).
- Cada juego de Apropia tiene en la presentación una diapositiva-aviso (azul, centrada) con el número y el nombre del juego y "Now we play. / Ahora jugamos.", sin contenido ni minutos visibles, para que Manuel vea en qué momento se juega. Sus notas dicen "SOLO APROPIA".
- Las actividades de diapositiva (Error detective, Best answer, speaking, role-play, colegio ideal) no repiten ejercicios de Apropia, y viceversa.

## 3. Guion con juegos de Apropia (documento)
- Un doc con: resumen (tabla de bloques de la hoja y qué se hace), tabla "Dónde va cada juego" (juego, dónde se juega: Apropia o diapositiva, minuto, diapositiva-aviso), tabla de paso a paso (minutos y diapositiva, qué haces, juego en Apropia, frases clave en inglés), corrección y silencios, chuleta en español de modales y vocabulario, "si el tiempo cambia" (vas rápido / vas lento), prompt para Claude Code y lista de después de la clase. Sin sección de planes B y sin tarea.
- Regla: la diapositiva explica, el juego practica. Máximo 5 juegos dentro de la clase.

### Juegos de Apropia (motor Arcade): cantidad y contenido
- Manuel comparte pantalla y maneja todo; los estudiantes dicen la respuesta en voz alta y él la elige. Todo por turnos, sin cronómetro (Manuel mide el tiempo) y sin guardar nada del estudiante; los nombres son opcionales y solo rotan los turnos.
- Estética 8-bit con Apo (la mascota de Apropia) en pixel art: presenta la misión, reacciona a cada respuesta y explica el porqué cuando se falla. Cada juego trae una `mision` corta {en, es} para que Apo la presente.
- Cada juego usa una mecánica que ya existe en Apropia:
  - `puertas`: una puerta por opción (2 a 4); la correcta se abre, la equivocada se cierra.
  - `mostrador`: un cliente pixel en una tienda o restaurante dice una frase; se elige la respuesta y luego se dice en voz alta.
  - Constructor de frases, detective y jefe de clase todavía no existen: no los propongas como juego de Apropia hasta que Manuel diga que están listos (mientras, esas dinámicas van en diapositiva).
- Tres rondas de dificultad creciente en cada juego, en este orden:
  - `reconocer`: elegir entre 2 o 3 opciones, frases cortas.
  - `construir`: elegir entre 3 o 4 opciones, frases más largas o con más contexto.
  - `producir`: sin opciones; el estudiante lo dice en voz alta, Manuel marca bien o no, y después se muestra la frase modelo (por ejemplo, corregir una frase y decirla bien).
- Carga 1,5 a 2 veces lo que se alcanza, repartido en las tres rondas, sin repetirse entre sí ni con las diapositivas. Incluye una tabla: juego, minutos, ritmo, cargados, cuántos se alcanzan.
- Cada ejercicio trae: la frase en inglés con traducción simple al español, el porqué en inglés con traducción (una o dos frases, sin teoría ni listas de reglas), una `etiqueta` y el dibujo de las diapositivas de esa clase (`imagen`, nombre de un icono de Apropia; si hace falta uno nuevo, lista los dibujos al final de la nota para que se agreguen). Pista opcional {en, es}. Campo `nivel` 1 o 2 como apoyo dentro de la ronda.
- Una sola respuesta posible por ejercicio. Si dos opciones pueden ser correctas, no va en Apropia: va en la diapositiva Best answer (mejor / también correcta / no correcta, con el porqué).
- Al final Apropia muestra las 3 respuestas más falladas; el guion dice cómo reforzarlas hablando (frase clave en inglés).
- Interfaz en frases cortas de clase en inglés con su traducción simple (Choose one. / Correct. / Not quite. / Now tell me why.). Tuteo, sin emojis ni exclamaciones de celebración.
- Formato de datos: un bloque JSON por juego, con este molde (sin campos de más):

```json
{
  "juego": "Doors: Join the ideas",
  "mecanica": "puertas",
  "mision": {"en": "Open the right door. Join the two ideas.", "es": "Abre la puerta correcta. Une las dos ideas."},
  "ejercicios": [
    {"id": "j1-01", "ronda": "reconocer", "nivel": 1, "frase": "I was tired, ___ I went to bed early.", "frase_es": "Estaba cansada, ___ me fui a dormir temprano.", "opciones": ["so", "because"], "respuesta": "so", "porque": {"en": "So gives the result: you went to bed.", "es": "So da el resultado: te fuiste a dormir."}, "etiqueta": "so", "imagen": "dislikeface"},
    {"id": "j1-15", "ronda": "producir", "frase": "I quit my job because so I was tired.", "frase_es": "Renuncié a mi trabajo porque así que estaba cansada.", "respuesta": "I quit my job because I was tired.", "instruccion": {"en": "Fix it and say it.", "es": "Corrígela y dila."}, "porque": {"en": "Use because or so, not both.", "es": "Usa because o so, no los dos."}, "etiqueta": "because"}
  ]
}
```

- Manuel construye los juegos en Apropia con Claude Code leyendo la nota de Obsidian directamente (el vault está conectado); no se copia y pega. Los bloques JSON de la nota son la única fuente de datos de los ejercicios. El prompt para Claude Code es una línea: `/juegos-clase <nombre de la nota>`.

## 4. Obsidian
Guarda el guion COMPLETO (no un resumen) como nota en el vault: 02_Areas/Personal/Aplika/Clase <Estudiante> - <Tema>.md, con frontmatter (tags, fecha, estudiante, duración), los enlaces a la presentación y al documento, la chuleta en español, las reglas de los juegos y los bloques JSON de todos los ejercicios.

## 5. Después de la clase
No se registra la sesión en Apropia; el reporte de la academia se llena a mano o con ayuda. Cuando Manuel escriba "clase terminada" y cuente qué pasó (qué vio, errores, participación, cámara), haz esto por estudiante, sin inventar nada que él no dijo:
1. Lee la hoja CEFR del estudiante con el enlace (Drive). Ubica los ítems vistos, incluso los que no estaban en el plan (por ejemplo números), con su estado y comentarios actuales.
2. Propón, para aprobación de Manuel y ANTES de escribir: Check, Estado (100-80% Learnt si hubo pocos errores y se autocorrigió; 70-50% o 40-10% Reforzar con el error repetido) y comentario por ítem. Manuel decide el estado final.
3. Formato del comentario, en español, agregado al final del comentario existente de la celda, separado por una coma: `dd/mm/aaaa Teacher Manuel Tocora: comentario`. Nunca borres los comentarios de otros profesores.
4. Si hay un conector de Google Sheets con permiso de edición, escribe los cambios aprobados; si no, entrega las celdas listas para pegar y sugiere conectar Google Sheets (el conector de Drive no edita celdas).
5. Class Report Form, en español salvo CEFR Topics. Al final de cada reporte, por estudiante, siempre incluye estos campos extra, cada uno en UNA sola línea lista para pegar, porque Manuel no recuerda los nombres:
   - Nombre del estudiante en una sola línea: solo el primer nombre y el primer apellido, tomados del título de la hoja CEFR (por ejemplo "Yireth Valeria Ortiz Mogollón CEFR Inglés A1-C2" → `Yireth Ortiz`). Sin el nombre completo. Si hay duda de dónde corta el apellido, dilo en una línea aparte.
   - Student's perceived level (opciones del formulario: Pre A1, A1, A1+, A2, A2+, B1, B1+). Dalo en una sola línea: el nivel propuesto y una justificación corta (por ejemplo `A2+ - gramática firme, fluidez limitada`); Manuel decide. Cómo percibirlo: pesa más lo que se ve hablando (fluidez, pronunciación, rapidez para armar frases) que lo que sabe de reglas; usa la hoja solo de referencia (Elementary 1-3 ≈ A1 a A2+, Intermediate 1 ≈ B1; mira cuántos ítems de cada nivel están en Learnt); si la gramática y el vocabulario van un nivel más arriba que la fluidez, baja medio nivel (por ejemplo A2+ en lugar de B1) y dilo.
   Demás campos: CEFR Topics en una sola línea separada por comas (vocabulario, gramática y cultura vistos; extras al final); Tips for the next class (obligatorio, nunca vacío ni "no"): para el próximo profesor, con cómo trabajar con la persona, errores a reforzar y un tema siguiente sugerido de la hoja. Si el estudiante no se presentó, no reportes temas como revisados: avisa y pregunta a soporte académico.

## Tono
Responde en español. Sé breve; avisa lo que quedó listo con una línea y los enlaces, sin recapitular los pasos.