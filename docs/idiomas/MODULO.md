# Módulos de idiomas: un solo formato para inglés y francés

Escrito el 2026-12-25. Define solo la mecánica común de la app: cómo se ve y se construye un tema. **Los planes van por separado**, cada idioma con sus temas y su contenido. Francés: [CONSTRUCCION.md](../mi-frances/CONSTRUCCION.md). Inglés: [PLAN.md](../mi-ingles/PLAN.md).

**Estado (2026-12-25):** la base ya está programada con el plan de inglés, sin commit. Falta lo marcado abajo. El francés tiene su ruta y los temas 0 a 2 completos (2026-12-26, sin commit). Si ese código se descarta, hay que construir primero lo de «Dónde está cada cosa».

## La idea

Entro a un tema, hago sus actividades, veo mi progreso y paso al siguiente. Las actividades cambian: leer, oír, ver, jugar, practicar, hablar y conversar con una IA.

```
Francés · A1                          Tema 2 de 9
Saludar y presentarse                 4 de 8 hechas
Misión: presentarte a alguien

 ✓ Ver       Video corto de saludos
 ✓ Leer      Ficha: tu o vous
 ✓ Oído      ¿Cuál oíste?
 ✓ Jugar     Arma la frase
 → Practicar être y s'appeler         [Seguir]
 ○ Hablar    Grábate y compara
 ○ IA        Conversa sobre el tema
 ○ Misión    Preséntate

Siguiente tema: País, idiomas y profesión
```

## Tipos de actividad

| Tipo | Qué hago | Estado |
|---|---|---|
| `ficha` | Leer la teoría corta y explicarla con mis palabras | Listo |
| `oido` | Oír sin ver el texto y elegir | Listo |
| `juego` | Jugar una ronda del Arcade | Listo; la voz sigue fija en inglés |
| `practica` | Resolver ejercicios de elegir | Listo |
| `hablar` | Oír el modelo, grabarme y comparar | Listo |
| `ia` | Conversar con una IA de voz sobre el tema | Listo; el texto sigue fijo en inglés |
| `mision` | Contar o hacer algo mío y revisarlo | Listo |
| `escribir` | Escribir: `frases` (ver español y escribir), `dictado` (oír y escribir) o `texto` (redacción libre que corrige una IA) | Listo |
| `recurso` | Ver un video u oír un audio, con algo que hacer mientras tanto | Listo |
| `tarjetas` | Repasar vocabulario | Falta |
| `externo` | Hacer algo en otra app y marcarlo | Listo |

**Regla de variedad:** un tema completo tiene de 5 a 13 actividades. Siempre incluye `ficha`, `oido`, `juego`, `hablar` e `ia`, y no van dos del mismo tipo seguidas. Los juegos de un tema usan mecánicas distintas. La validación lo revisa. Un tema con solo la charla se muestra como «en preparación».

## Progreso

- **Actividad:** pendiente o hecha. Las que tienen respuestas se marcan solas al terminar; ver, leer, hablar, la IA y las externas se marcan con un botón.
- **Tema completado:** todas las obligatorias hechas. Aparece «Siguiente tema».
- **Tema dominado:** 80 % al primer intento en las actividades con respuesta, en dos días distintos. Es un sello aparte y no impide avanzar.
- **Al volver:** la ruta se abre en la próxima actividad pendiente. Se puede entrar a cualquier tema; nada queda bloqueado.
- **Sin** horarios, fechas, cronómetros ni XP. Suma a la racha única.

## Practicar con la IA

Apropia dice qué practicar y la conversación se hace en una IA de voz (Gemini Live, ChatGPT u otra). Cada tema trae su tarjeta:

- **De qué hablar:** 3 o 4 preguntas del tema, de fácil a difícil.
- **Qué usar:** la gramática y las palabras del tema.
- **Qué sonido cuidar:** 1 o 2, con palabras de ejemplo.
- **Botón «Copiar instrucción»:** el texto listo para pegarle a la IA, con el nivel, el tema y cómo corregir.
- **Al terminar:** anotar hasta 3 errores. Quedan guardados en el tema y vuelven a salir en la tarjeta la próxima vez.

La IA de voz puede entender por contexto algo mal pronunciado, así que su opinión orienta, no califica. Para los sonidos se combina con Oído y con grabarse.

Los datos salen de `talk` (situación, qué usar y 3 puntos) y `sound` del tema; la instrucción la arma `aiPrompt` en `src/core/languages/topic.js`.

Conversar con una IA **dentro** de Apropia sería otra pieza: necesita un servicio de voz que puede costar. No entra por ahora.

## Contenido de otros recursos

- Se **enlaza o se inserta** desde su sitio; no se descarga ni se copia.
- `recurso`: `{ url, by, tasks }` (enlace, autor y qué hacer al verlo). `externo`: `{ intro, links: [{ name, url }] }`. Se ven con `Watch` y `Elsewhere` en `src/features/languages/activities.jsx`.
- YouTube y Drive se ven dentro de Apropia. Las páginas que no se pueden insertar se abren en otra pestaña.
- Duolingo, Busuu y TV5MONDE entran como `externo`: Apropia abre el enlace y yo marco «Ya lo hice». Apropia no lee mi avance en esas apps.
- Todo recurso dice qué hacer con él («mira hasta el minuto 2 y anota tres saludos») y se prueba antes de publicarlo.
- Puedo pegar mis propios enlaces en un tema, como ya se hace en Aplika.

## Cómo se escribe un tema

El contenido va dentro del tema, en `src/content/languages/<idioma>/`. Modelo completo: `src/content/languages/en/pastStory.js`.

```js
{
  id, n, language, level, title,
  source: 'de qué programa sale',
  sound: { es: 'sonido a cuidar', en: 'lo mismo, para la IA' },
  talk: { scene: 'situación', focus: 'qué usar', points: ['…', '…', '…'] },
  activities: [
    { id, kind: 'ficha', title, blocks: [{ title, body, examples, table }], ask },
    { id, kind: 'oido', title, items: [{ id, options: ['a', 'b'], why }] },
    { id, kind: 'juego', title, game: { id, titulo, mecanica, mision, banco } },
    { id, kind: 'practica', title, items: [{ id, prompt, answer, options, why }] },
    { id, kind: 'hablar', title, lines: [{ text, es, tip }] },
    { id, kind: 'ia', title },
    { id, kind: 'mision', title, intro, steps, checks },
  ],
}
```

## Dónde está cada cosa

| Pieza | Archivo |
|---|---|
| Formato, validación e instrucción para la IA | `src/core/languages/topic.js` |
| Progreso (clave `apropia.rutas`, separada por idioma) | `src/core/languages/progress.js` |
| Pruebas | `src/core/languages/languages.test.js` |
| Ruta, tema y actividades | `src/features/languages/` |
| Página de inglés, modelo para otro idioma | `src/features/languages/EnglishPlanPage.jsx` |

## Lo que falta en la parte común

- [x] `aiPrompt`: que el idioma y el tipo de ayuda dependan de `topic.language`
- [x] `activities.jsx`: cambiar los `lang="en"` fijos por el idioma del tema
- [x] Arcade: la voz viene del juego (`idioma`, inglés si falta). Fuera del inglés, la guía habla solo en español
- [x] Actividad `recurso`
- [x] Actividad `externo`, con botón «Ya lo hice»
- [ ] Actividad `tarjetas`

Celular primero, a 360 px. Cada pieza lleva pruebas. Antes de entregar: `npm test`, `npm run lint` y `npm run build`.
