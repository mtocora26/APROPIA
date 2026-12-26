# Apropia

## El proyecto

- Apropia reúne en una sola app el estudio y el trabajo de Manuel como tutor. El menú (`src/app/navigation.js`) va por para qué se entra: Hoy, Aprendo (Idiomas, Saber), Enseño (Aplika: clases, juegos, estudiantes) y Biblioteca (cursos, apuntes, reto). Desde 1024 px las secciones van arriba y sus lugares en una columna que se puede ocultar; en pantallas menores, barra abajo.
- React + Vite. API en `api/` (funciones de Vercel) sobre la lógica de `server/`; reglas sin DOM en `src/core/`, contenido en `src/content/`, pantallas en `src/features/`. El README todavía dice que no hay backend: está desactualizado.
- Datos: MongoDB Atlas (`MONGODB_URI` en `.env.local` y en Vercel). Las claves de `localStorage` que empiezan por `apropia.` se sincronizan con la base. Acceso con cuenta de tutor (`npm run crear-tutor`).
- Producción: https://apropia.vercel.app, se publica con cada merge a `main`. Trabajo en rama y PR; el preview usa la misma base que producción. Commit, push y merge solo cuando Manuel lo pida.
- `npm run dev` para probar en local. Antes de entregar: `npm test`, `npm run lint` y `npm run build`.
- Celular: la vista móvil es prioridad, no una adaptación del escritorio. Revisa a 360 px: sin desbordes de lado, acciones al alcance del pulgar y poco desplazamiento. (Las clases de Aplika se dan compartiendo pantalla desde el computador.)

## Saber Pro

Preparación para el examen Saber Pro, el de universitarios (`/saber`). La meta es pulir primero Razonamiento Cuantitativo (RC).

- Bancos en `src/content/saber/banks/`, fichas por tema en `topics.js`, plantillas en `templates/`, lógica en `src/core/saber/`, pantallas en `src/features/saber/`. Fuentes documentadas en `docs/saber/FUENTES.md`.
- Las preguntas oficiales se transcriben de cuadernillos del ICFES, con su clave. No las inventes ni las cambies. Lo propio (banco `GEN`, fichas, pistas, plantillas) va marcado como elaboración propia, nunca como material del ICFES.
- El nivel es Saber Pro: Saber 11 y TyT sirven para practicar, pero no cuentan para dominar un tema.
- Ruta (`/saber/ruta`): área → tema → ficha → práctica. Cada tema tiene "Estudiado" (lo marca Manuel) y "Dominado" (80 % en las últimas 10 preguntas nuevas, mínimo 5 o las que haya). Solo cuenta el primer intento: repetir una pregunta mide memoria, no conocimiento. Cada respuesta se guarda al momento; la práctica de un tema continúa con las que faltan, y la teoría se puede abrir desde la pregunta (no en modos contra el reloj).
- Plantillas (datos variables): un caso al estilo del examen (contexto, tabla, datos que sobran, varios pasos o juzgar una afirmación), respuesta calculada por el código, opciones falsas sacadas de errores típicos y explicación de cada una. Todo el azar sale de `rng`, para poder reconstruir la pregunta por su id. Cada plantilla nueva lleva una prueba que recalcule la respuesta y compruebe que las otras opciones son falsas.
- Los 16 temas de RC tienen plantillas (registro en `templates/index.js`; las figuras salen de `templates/figures.js`; las pruebas en `templates.test.js` y `route.test.js`). Faltan más casos por tema, una prueba mixta de todo RC, confirmar "Dominado" días después y las fichas de Competencias Ciudadanas e Inglés.
- Lectura Crítica: 10 temas (`topicsLc.js`), trampa de cada opción en `trainingMetaLc.js` y plantillas en `templates/lc*.js`. Sus plantillas reutilizan textos, así que son solo práctica: no cuentan para "Dominado". `/saber/ruta/LC/leer`: leer con plantilla (`reading.js`).
- Comunicación Escrita (`/saber/ruta/CE`): seis etapas (`writing.js`, lógica en `src/core/saber/writing.js`). La revisión automática y el nivel son orientación, nunca un puntaje.
- IA (`/api/comentar-saber`): lo que se le pide está en `src/core/saber/tutorPrompts.js`, igual para el servidor y para «Copiar para otra IA». Nunca escribe el ensayo.

## Inglés

- Plan en `docs/mi-ingles/PLAN.md`. Pronunciación (`/ingles/pronunciacion`): contenido propio en `src/content/english/pronunciation.js`, reglas en `src/core/english/`. Se aprende al acertar en tres días distintos; la grabación no se guarda.
- Mi plan (`/ingles/plan`): 37 temas de B1 a C1 en `src/content/languages/en/route.js`; formato en `docs/idiomas/MODULO.md`, reglas en `src/core/languages/`, pantallas en `src/features/languages/`. Cada tema trae su charla para la IA de voz; el tema 1 (`pastStory.js`) está completo y es el modelo para los demás. Los juegos de un tema van en su archivo, no en el catálogo de Aplika. El plan de francés va aparte: `/frances/plan`, 17 temas (0 a 16) en `src/content/languages/fr/`, con la guía solo en español; un juego con `idioma: 'fr'` suena en francés.
- Ruta B1 (`/ingles/ruta`): semanas en `src/content/english/route-b1.js` (teoría, preguntas y consignas propias; no presentarlas como de Cambridge ni de Aplika). Cuenta el primer intento; dominada con todas respondidas y 80 %.

## Racha y progreso

- Una sola racha, del tutor: cuentan las respuestas de Saber y, vía `recordActivity` (`src/core/gamification/activity.js`), las lecciones y flashcards de los perfiles propios (`yo`, `admin`). Un día cuenta al cumplir la meta. Toda práctica nueva (idiomas incluido) debe registrar ahí su actividad y emitir `progress:saved`.
- No hay niveles por XP: el avance se muestra como temas dominados.

## Clases de Aplika

- Las notas de clase están en la carpeta adicional de Aplika (`E:/Obsidian Vault/02_Areas/Personal/Aplika`). Cada nota trae al final los bloques JSON de los juegos ("Datos para Apropia (JSON)" o "Ejercicios JSON"); son la única fuente de datos.
- Manuel comparte pantalla por Zoom y maneja todo con mouse y teclado; los estudiantes no entran a Apropia: dicen la respuesta en voz alta y él la elige. La diapositiva explica y solo avisa cuándo jugar; el juego practica. Sin plan B en diapositivas.
- Usa solo el contenido de la nota; no inventes ítems ni cambies respuestas. Si falta algo (traducción, porqué, dibujo), dilo en vez de inventarlo.
- No borres ni sobrescribas juegos existentes. Al terminar, lista los juegos creados y los que ya existían.
- Verifica con `npm test` y `npm run lint`.

### Clases nuevas: motor Arcade (por defecto)

Tres capas separadas: banco (qué se pregunta), mecánica (cómo se juega) y skin 8-bit (cómo se ve). Ruta `/arcade`.

- Banco: `src/content/arcade/banks/<clase>.js`, un arreglo de ejercicios con el contrato de `src/core/arcade/bank.js`:
  - `id` (único en el banco), `ronda` = `reconocer` | `construir` | `producir` (dificultad creciente), `frase` (inglés) y `frase_es` (traducción simple), `opciones` (2 a 4; no en `producir`, donde el estudiante lo dice y Manuel marca bien o no), `respuesta` (en `producir`, la frase modelo), `porque` `{en, es}` en una o dos frases sin teoría, `etiqueta`.
  - Opcionales: `instruccion` `{en, es}`, `pista` `{en, es}`, `imagen` (icono de las diapositivas de esa clase, existente en `src/ui/aplika-icons.js`; si no existe, se dibuja allí en la paleta Aplika), `nivel` 1 | 2 (apoyo dentro de la ronda: 1 con más ayuda).
  - Muchos ejercicios por clase, sin repetirse entre sí (la validación lo revisa) ni con las diapositivas.
- Catálogo: una entrada en `ARCADE_GAMES` de `src/content/arcade/games.js` con `id`, `titulo`, `bloque`, `mecanica`, `icono`, `mision` `{en, es}` (lo que Apo presenta), `banco` y `estricto: true` (las clases nuevas exigen `frase_es` y el porqué en inglés y español).
- Tema: todo juego nuevo (Arcade o de práctica) lleva su entrada en `GAME_TOPICS` de `src/content/aplika/topics.js` con `tema` (uno de `TOPICS`, en el orden del plan de estudios) y `foco` (el punto exacto que practica; es el título de la tarjeta). El catálogo `/aplika/juegos` ordena por tema, no por clase ni por estudiante. Si el tema no existe, agrégalo a `TOPICS`.
- Mecánicas construidas: `puertas` (una puerta por opción) y `mostrador` (cliente pixel en una tienda o restaurante; después de elegir, "Now say it aloud."). Pendientes, una a la vez y solo cuando Manuel lo pida: constructor de frases, detective, jefe de clase. Si la nota pide una mecánica que no existe, avisa antes de construirla.
- El motor ya hace, para cualquier mecánica: tres rondas en orden, orden mezclado sin repetir, turnos con nombres opcionales (no se guardan), atajos (1–4 elegir, Espacio avanzar, H pista, R revelar, S saltar, Z deshacer, M sonido), Apo pixel que presenta la misión y reacciona con el porqué, sonido chiptune con interruptor y pantalla final con las 3 respuestas más falladas. Sin cronómetros: Manuel mide el tiempo. No se registra nada del estudiante.
- Interfaz en inglés corto con traducción simple al español debajo (Choose one. / Correct. / Not quite. / Now tell me why.). Tuteo, sin emojis ni exclamaciones de celebración.
- Pruebas: `src/core/arcade/arcade.test.js` valida todos los bancos del catálogo.

### Juegos anteriores (motor de práctica, `/juegos`)

Siguen funcionando hasta que Manuel diga cuándo reemplazarlos por el Arcade; no los migres por tu cuenta.

- Bancos en `src/content/games/banks/<tema>.js` con el formato de `src/core/games/question.js`; catálogo en `src/content/games/catalog.js` (`BLOQUES`, `mecanica`, `etiquetas`, `ronda`, `momento`, `como`...). Ids únicos entre todos los juegos.
- Mecánicas (`MECANICAS`): `eleccion`, `fichas`, `posicion`, `unir`, `mejor`, `corregir`, `pares` y `mixta` (cada pregunta según su `tipo`: `una`→`eleccion`, `corregir`→`eleccion`, `mejor`→`mejor`, `ordenar`→`fichas`, `unir`→`pares`).
- Banderas útiles: `bilingue`, `terminar`, `sinRepetir`, `resumenAparte` (el resumen se ve en `/juegos/historial`, no en la pantalla compartida).
