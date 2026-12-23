# Juegos de práctica: cómo se organizan

Los juegos no pertenecen a una clase. Se organizan por **bloque del sílabo / hoja CEFR** (`bloque`), y el contenido, el motor y la pantalla están separados.

| Capa | Dónde | Qué hace |
|---|---|---|
| Contenido | `src/content/games/banks/*.js` | Preguntas en el formato común (una lista por tema). |
| Catálogo | `src/content/games/catalog.js` | Une banco + mecánica + bloque + cuándo usarlo. |
| Motor | `src/core/games/` | Validar preguntas, rondas con reintento, resumen por etiqueta, guardado. Sin React. |
| Pantalla | `src/features/games/practice/` | `PracticeGame` y una mecánica por forma de jugar. |

Los juegos de la hora (reloj, ruleta, mímica…) siguen en `src/features/games/` como un bloque más; usan su propio contenido.

## Formato de pregunta

```js
{ id: 'g1-001', juego: 'conjugador', enunciado: 'My brother ___ (love) pasta.',
  opciones: ['loves', 'love', 'loveses'], respuesta: 'loves',
  etiqueta: 'ps-s', explicacion: 'He, she, it: add s.' }
```

`tambien: ['otra-etiqueta']` (opcional) hace que una respuesta cuente en dos temas (el juego «Do, does» mide por auxiliar y por persona).

## Mecánicas

| `mecanica` | Cómo es la pregunta |
|---|---|
| `eleccion` | `opciones` incluye `respuesta`. |
| `unir` | Sin `opciones`: se arman con la respuesta y otras del banco. |
| `fichas` | `opciones` son las fichas (con una de más); `respuesta` es la frase completa. |
| `posicion` | `enunciado` sin adverbio, `opciones: [adverbio]`, `respuesta` la frase con el adverbio puesto. |

## Agregar contenido

- **Más frases a un juego:** una línea en su banco. El test de contenido valida formato, ids únicos y que cada etiqueta tenga nombre legible.
- **Juego nuevo con mecánica existente:** un banco en `banks/` + una entrada en `PRACTICE_GAMES`. Aparece solo en el menú, bajo su `bloque`.
- **Clase nueva del sílabo:** agregar el nombre en `BLOQUES` (orden del sílabo) y usarlo como `bloque`.
- **Mecánica nueva:** un componente en `practice/` + una entrada en `MECHANICS` + su regla en `validateQuestion`.

## Resumen y hoja CEFR

Al terminar cada ronda se agrupa por etiqueta: **80 % o más = Dominio**, menos = **Reforzar**, con el error que más se repitió. Los segundos intentos (preguntas falladas que vuelven al final) no cuentan. «Copiar para la hoja CEFR» deja el texto listo. Las rondas se guardan en `localStorage` (`apropia.gameResults`) vía `GameResultsRepository`.

## Quién juega

El tutor maneja los juegos compartiendo pantalla. En `/juegos` escribe quiénes juegan hoy (se guarda en `apropia.gamePlayers`): una persona es 1 a 1, dos es pareja, más es grupo. En los juegos de práctica la app rota el turno entre ellos (el tutor puede cambiarlo con un toque) y cada respuesta guarda `quien`. Sin nombres responde la clase en conjunto. El resumen se puede ver de toda la clase o de cada estudiante, y «Copiar para la hoja CEFR» copia lo que se esté viendo.

Pantalla: `/juegos` es una galería de tarjetas por bloque; `/juegos/:id` abre el juego. No hay guion de clase: el orden lo decide el tutor.
