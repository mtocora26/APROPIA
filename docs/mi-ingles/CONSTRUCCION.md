# Mi plan de inglés: cómo quedó y cómo seguir

Escrito el 2026-12-25 para continuar desde Terminal. Pantalla: `/ingles/plan`. Está en la rama `menu-nuevo`, sin commit.

## Qué hay

- 37 temas de B1 a C1. Todos tienen su charla para la IA de voz.
- Los 37 temas están completos, con 11 actividades cada uno (tres son de escritura, en `writing.js`) (actualizado el 2026-12-26). Del 2 en adelante usan `build.js`, que arma las actividades a partir del contenido. Dos temas seguidos no repiten mecánica de juego (hay una prueba).
- Progreso por actividad y por tema, guardado en `apropia.rutas`. Suma a la racha.

## Dónde está cada cosa

| Parte | Archivo |
|---|---|
| Lista de temas, con su situación, gramática, puntos y sonido | `src/content/languages/en/route.js` |
| Contenido del tema 1 | `src/content/languages/en/pastStory.js` |
| Armado de un tema | `src/content/languages/en/build.js` |
| Temas 2 a 5 | `prepositions.js`, `connectors.js`, `articles.js`, `presentPerfect.js` en esa carpeta |
| Temas 6 a 37 | `b1a.js`, `b1b.js`, `b1c.js`, `b2.js`, `c1.js` |
| Tipos de actividad, validación e instrucción para la IA | `src/core/languages/topic.js` |
| Hecha, completado, dominado y siguiente | `src/core/languages/progress.js` |
| Pruebas | `src/core/languages/languages.test.js` |
| Pantallas | `src/features/languages/` |

**Archivos que ya existían y cambiaron:**
- `src/app/`: `App.jsx` (dirección nueva), `MenuPages.jsx` y `TodayPage.jsx` (enlaces al plan) y `navigation.test.js`.
- `src/features/arcade/`: `ArcadeGame.jsx` (jugar solo, avisar el resultado y volver al tema) y `arcade.css` (la barra del celular tapaba los botones).
- `src/core/arcade/bank.js`: al comparar frases ya no borra las letras con acento.
- Pronunciación: 24 irregulares por sonido y modo «Solo oír», en `src/content/english/` y `src/features/english/`.
- `EnglishNav.jsx` («Mi plan») y `CLAUDE.md`.

## Cambiar o agregar un tema

1. Cambiar el contenido en su archivo. `build.js` pone los identificadores y el orden.
2. En `route.js`, la tabla `READY` une cada número de tema con sus actividades.
3. Correr `npm test`, `npm run lint` y `npm run build`, y revisarlo a 360 px.

Cada tema trae ficha, oído (pares de frases), juego, preguntas, segundo juego, frases para grabarse, charla con la IA y misión, más dictado, frases para traducir y redacción. Las mecánicas son `puertas`, `mostrador`, `clasifica`, `cartel`, `ordena`, `chat`, `ruleta`, `linea` y `arbol`.

## Qué falta

- [ ] Probar cómo suenan las voces en el computador y en el celular
- [ ] Usar el tema 1 y anotar qué cansa o falta
- [ ] Actividades de video y de flashcards dentro de un tema
- [ ] Más mecánicas de juego, si hacen falta
