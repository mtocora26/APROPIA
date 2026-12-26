# Mi francés: ruta de cero a A2

Aprobado por Manuel el 2026-12-25. Nada de esto está construido; se empieza más adelante, por el piloto.

## Punto de partida
- Manuel empieza de cero. Meta: A1 y después A2.
- Quiere práctica, interacción y juego por encima de teoría.
- Referencia: Cambridge IGCSE French 0520, [programa 2028-2030](https://www.cambridgeinternational.org/Images/743340-2028-2030-syllabus.pdf).

## Qué aporta Cambridge 0520 (resumen propio)
- **Nivel:** A2 con algunos elementos de B1. Es la meta final, no un curso para empezar: no separa A1 de A2 ni da un orden de unidades. La división de abajo es propuesta propia.
- **Cinco áreas:** actividades diarias, vida personal y social, el mundo que nos rodea, trabajo, mundo internacional.
- **Cuatro habilidades, 25 % cada una:** escuchar, leer, hablar y escribir. La ruta las reparte parejo.
- **Oral:** un juego de roles con cinco intervenciones y dos conversaciones por tema.
- **Escritura:** formulario, texto de 80-90 palabras y correo o artículo de 130-140.
- **Vocabulario:** hay una lista oficial en Excel, sin revisar todavía. Cambridge la presenta como guía, no como lista cerrada.
- **Derechos:** Cambridge conserva los derechos. Se usa para decidir qué temas cubrir; textos, ejercicios y audios son elaboración propia, sin copiar la lista ni los exámenes.

## Ruta
Cada unidad termina en una misión: algo que se puede hacer en francés.

### Arranque: oído y sonidos
| Unidad | Contenido | Misión |
|---|---|---|
| 0 | Alfabeto, acentos, *u/ou*, *é/è*, *r*, nasales (*an, on, in*), letras finales mudas | Deletrear tu nombre y tu correo |

### A1
| Unidad | Situación | Gramática | Sonido | Misión |
|---|---|---|---|---|
| 1 | Saludar y presentarse | *être*, *s'appeler*, *tu/vous* | Entonación de pregunta | Presentarte a alguien |
| 2 | País, idiomas, profesión | Género, *-er* en presente, *ne… pas* | Femenino que se oye (*français/française*) | Llenar un formulario |
| 3 | Familia y descripción | *avoir*, posesivos, concordancia | Enlace (*les‿amis*) | Describir a tu familia |
| 4 | Números, hora y rutina | Reflexivos, *à* + hora | Números con enlace | Contar tu día |
| 5 | Comida y restaurante | *du, de la, des*; *pas de*; *je voudrais* | *un / une* | Pedir en un café |
| 6 | Ciudad y transporte | *aller*, *au/à la*, imperativo, lugar | *u / ou* | Llegar a un sitio |
| 7 | Compras y ropa | *ce/cette/ces*, *combien*, colores | *e* muda | Comprar y pagar |
| 8 | Tiempo libre y planes | *faire*, *aimer* + infinitivo, *aller* + infinitivo | Nasales | Invitar y acordar un plan |

**Cierre A1:** prueba corta de las cuatro habilidades, con preguntas nuevas.

### A2
| Unidad | Situación | Gramática | Sonido | Misión |
|---|---|---|---|---|
| 9 | El fin de semana pasado | Passé composé con *avoir* | *je / j'ai* | Contar qué hiciste |
| 10 | Viajes | Passé composé con *être*, *y* | Enlace con *est, sont* | Contar un viaje |
| 11 | Infancia y recuerdos | Imparfait; contraste con passé composé | *-é / -ais* | Comparar antes y ahora |
| 12 | Salud | *avoir mal à*, *devoir, pouvoir, il faut* | *eu / œu* | Hablar con el médico |
| 13 | Casa y barrio | Comparativos y superlativos, *qui, que, où* | *plus*: cuándo suena la *s* | Elegir un apartamento |
| 14 | Estudio y trabajo | *depuis*, *venir de*, *parce que, donc* | Ritmo por grupos | Responder una entrevista |
| 15 | Planes, clima y ambiente | Futuro simple, *si* + presente | *-rai / -rons* | Explicar tus planes |
| 16 | Tecnología, cultura y opinión | *le, la, lui, leur, en*; condicional de cortesía | Entonación al opinar | Dar y defender una opinión |

**Cierre A2:** simulacro propio con el formato de Cambridge (escuchar, leer, juego de roles y correo).

**Después, si se quiere B1:** pluscuamperfecto, *dont, lequel, le mien*, participio presente, pasiva y subjuntivo frecuente. Cambridge los incluye, pero no hacen falta para cerrar el A2 de esta ruta.

## Cómo es una unidad
Sesiones de unos 15 minutos, pensadas primero para el celular:
1. **Escucha:** un diálogo corto, antes de ver el texto.
2. **Descubre:** eliges el patrón en ejemplos; luego sale la ficha breve en español.
3. **Juega:** rondas de reconocer, construir y producir.
4. **Dilo:** oyes el modelo, te grabas y comparas.
5. **Misión:** conversación con respuestas propias; al final, un texto corto.

Lo fallado vuelve con repaso espaciado (FSRS), siempre dentro de frases y con el artículo: *la table*, no *table*.

## Juego
Mecánicas del Arcade que ya existen y su uso en francés:

| Mecánica | Uso |
|---|---|
| `clasifica` | *le/la*, *avoir/être*, passé composé/imparfait |
| `mostrador` | Café, tienda, médico |
| `ordena` | Negación, pronombres, preguntas |
| `chat` | Invitaciones y mensajes |
| `linea` | Pasado, presente y futuro |
| `cartel` | Avisos y letreros |
| `arbol` | Familia y posesivos |
| `puertas`, `ruleta` | Repaso mezclado |

Una sola mecánica nueva al principio, **Oído:** suena una palabra y eliges cuál fue (*vu / vous*, *je / j'ai*). Sirve también para la pronunciación de inglés.

**Progreso:** sin XP. Mapa de unidades con "Estudiada" y "Dominada" (80 % en preguntas nuevas, primer intento, y confirmada días después). Suma a la racha única con `recordActivity` y emite `progress:saved`.

## Qué hay que ajustar en la app
- Sirve tal cual: formato de cursos (`src/content/courses/`), tipos de ejercicio, flashcards y FSRS.
- Voz: agregar `fr-FR` a `src/core/speech/speech.js` y una voz francesa a `tools/kokoro-server/server.py`; hoy, sin ella, ese servidor leería francés con voz inglesa. En producción se usa la voz del dispositivo: hay que probar el celular.
- Escritura: aceptar el apóstrofo curvo (*j’ai / j'ai*), botones para *é è ê ç œ* y avisar "falta el acento" en vez de solo marcar mal.
- Arcade: la voz está fija en `en-US` y las instrucciones son inglés/español; debe recibir el idioma del juego. Tampoco suma aún a la racha.
- Menú: grupo **Francés** en Aprendo con Ruta y Vocabulario, cuando el menú nuevo esté publicado.

## Límites
- El dictado del navegador indica si te entendió, no si pronunciaste bien: adivina por contexto.
- Como Manuel no puede detectar aún errores en francés, cada unidad se contrasta con una fuente confiable (diccionario y conjugador) antes de publicarla. Conviene que un hablante revise al menos la unidad piloto.
- Terminar la ruta no certifica un nivel.

## Orden de trabajo
1. Terminar y publicar el menú nuevo.
2. **Piloto:** voz en francés, acentos, unidades 0 y 1, y la mecánica Oído.
3. Usarlo una semana y corregir la sesión antes de producir más contenido.
4. Unidades 2 a 8 y cierre A1.
5. Unidades 9 a 16 y cierre A2.
