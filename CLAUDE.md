# Apropia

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
