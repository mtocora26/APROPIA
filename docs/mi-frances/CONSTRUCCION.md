# Francés en Apropia: qué se construye

Escrito el 2026-12-25 para trabajarlo desde la Terminal. Es solo de francés; el inglés tiene su propio plan aparte. La ruta aprobada (unidades 0 a 16) está en [PLAN.md](PLAN.md) y el formato de los temas, en [MODULO.md](../idiomas/MODULO.md). **Estado (2026-12-26): pasos 1 a 5 y el tema 2 programados, sin commit. Cada tema completo trae dictado, frases y redacción; los temas 3 a 16, la redacción.** Falta oír la voz en el computador y el celular, y que alguien que hable francés revise los temas 0 a 2. Los videos se eligieron por título y canal: hay que verlos.

## Resultado esperado

En Aprendo → Idiomas aparece **Francés**, con su ruta de 17 temas. Los temas 0 y 1 están completos; los demás muestran solo la charla con la IA hasta que se escriban. El avance se guarda aparte del inglés.

## Para empezar desde la Terminal

Pega esto en Claude Code, dentro de la carpeta de Apropia:

> Lee CLAUDE.md, docs/idiomas/MODULO.md, docs/mi-frances/PLAN.md y docs/mi-frances/CONSTRUCCION.md. Construye solo el tema 3 de francés y muéstrame cómo probarlo. No pases al siguiente tema ni hagas commit hasta que te lo diga.

## Pasos, en orden

### 1. Voz en francés (hecho, falta oírla)
- `src/core/speech/speech.js`: agregar `fr: 'fr-FR'` a `SPEECH_LANGS`.
- `tools/kokoro-server/server.py`: agregar `fr` a `VOICE_FOR`. Candidata: `ff_siwis` con el código `fr-fr`; confirmar que esté en el archivo de voces instalado. Hoy el servidor leería el francés con voz inglesa.
- **Listo cuando** *tu* y *tout* se oyen distintas en el computador y en el celular. En producción se usa la voz del dispositivo.

### 2. Quitar el inglés fijo de la parte común (hecho)
- Los tres primeros puntos de «Lo que falta en la parte común» de MODULO.md.
- **Listo cuando** el plan de inglés sigue igual y sus pruebas pasan.

### 3. Ruta y página de francés (hecho)
- `src/content/languages/fr/route.js`: los 17 temas de PLAN.md, con `language: 'fr'`. Modelo: `en/route.js`.
- `src/features/languages/FrenchPlanPage.jsx`, en `/frances/plan`. Modelo: `EnglishPlanPage.jsx`, sin `EnglishNav`, con `useRouteProgress('fr')`.
- Ruta en `src/app/App.jsx`, y tarjeta en `src/app/MenuPages.jsx`. En `src/app/navigation.js`, que `/frances` cuente como Idiomas.
- **Listo cuando** se ve la ruta a 360 px y marcar algo en francés no cambia el inglés.

### 4. Tema 0 y tema 1 (hecho)
- Un tema nuevo se arma con `topicActivities` de `src/content/languages/fr/build.js` y se agrega a `READY` en `route.js`.
- `src/content/languages/fr/sonidos.js` y `presentarse.js`, con el contenido de abajo.
- **Listo cuando** pasan la validación y se completan de principio a fin en el celular.

### 5. Más actividades
- (Hecho) `recurso` (videos y audios) y `externo` (Duolingo, Busuu, TV5MONDE), según MODULO.md.
- (Hecho, con la actividad `escribir`) Escritura con acentos, cuando haya ejercicios de escribir: en `src/features/exercises/text-answer/`, aceptar `’` y `'` como iguales, avisar «Falta el acento» y mostrar botones *é è ê à ç œ*. En `TypedAnswer.jsx`, agregar `fr: 'francés'`.

### 6. Temas 2 a 8, cierre A1 y después A2
- Usar primero los temas 0 y 1 y corregir lo que canse o falte. Luego, un tema a la vez con la plantilla.

## Tema 0. Sonidos y alfabeto

**Misión:** deletrear tu nombre y tu correo.

| Actividad | Contenido |
|---|---|
| `ficha` | *u* (lengua de «i», labios de «u») y *ou* (nuestra «u»); nasales; finales mudas; *é* cerrada y *è* abierta |
| `oido` | tu / tout · vu / vous · rue / roue · vent / vin · bon / bain · long / lent · petit / petite · grand / grande · pré / près |
| `practica` | Nombre de las letras que confunden |
| `juego` | Clasificar palabras: la última letra suena o no suena |
| `hablar` | Repetir los pares y grabarse |
| `ia` | Repetir sonidos y deletrear |
| `mision` | Deletrear nombre y correo |

**Letras que confunden:** **E** (*e*) e **I** (*i*); **G** (*gé*) y **J** (*ji*); **H** (*ache*); **W** (*double vé*); **Y** (*i grec*). Para el correo: *arobase* (@) y *point* (.).

**Charla con la IA.** De qué hablar: repetir los pares, deletrear el nombre y deletrear el correo. Se puede usar desde ya:

> Eres mi profesor de francés y yo empiezo de cero. Háblame en español y usa el francés solo para los ejemplos. Primero di una palabra y yo la repito: tu, tout, vu, vous, vent, vin, bon, bain. Ve de una en una y, si no me entiendes, dime cómo poner la boca. Después pídeme que deletree mi nombre en francés y corrige una letra a la vez.

## Tema 1. Saludar y presentarse

**Misión:** presentarte a alguien, primero con *vous* y luego con *tu*.

| Actividad | Contenido |
|---|---|
| `ficha` | *tu* con confianza y *vous* con respeto o con varias personas; *être*; *s'appeler* |
| `oido` | il est / elle est · tu es / vous êtes · étudiant / étudiante |
| `juego` | Arma la frase, con la mecánica `ordena` |
| `practica` | Completar con *être* y *s'appeler* |
| `hablar` | Las líneas del diálogo, una por una |
| `ia` | Conocer a alguien |
| `mision` | Presentarse con *vous* y con *tu* |

**Diálogo**

| Francés | Español |
|---|---|
| Bonjour ! Je m'appelle Claire. Et vous, comment vous appelez-vous ? | ¡Buenos días! Me llamo Claire. ¿Y usted, cómo se llama? |
| Je m'appelle Daniel. Enchanté. | Me llamo Daniel. Encantado. |
| Enchantée. Vous êtes étudiant ? | Encantada. ¿Es estudiante? |
| Oui, je suis étudiant. Et vous ? | Sí, soy estudiante. ¿Y usted? |
| Moi, je suis professeure. | Yo soy profesora. |

**Formas**

| | être | s'appeler |
|---|---|---|
| je | suis | m'appelle |
| tu | es | t'appelles |
| il / elle | est | s'appelle |
| nous | sommes | nous appelons |
| vous | êtes | vous appelez |
| ils / elles | sont | s'appellent |

**Errores a trabajar:** el sujeto no se omite (*je suis étudiant*, no *suis étudiant*); la profesión va sin artículo (*je suis professeur*); *enchanté* se escribe *enchantée* si habla una mujer, pero suena igual.

**Charla con la IA.** De qué hablar: el nombre, si se estudia o se trabaja, y devolver la pregunta. Se puede usar desde ya:

> Eres mi compañero de conversación en francés. Soy principiante absoluto. Nos acabamos de conocer: salúdame y hazme una pregunta corta a la vez, despacio, sobre mi nombre y si estudio o trabajo. Trátame primero de vous. Si me equivoco, di la frase correcta y pídeme repetirla. Si me bloqueo, ayúdame en español. Después de seis turnos, repitamos todo con tu. Al final dime en español mis tres errores principales.

## Plantilla para cada tema nuevo

Copiar, llenar y aprobar **antes** de programarlo.

```md
## Tema N. Título
**Quiero poder decir:** (3 a 5 frases en español, las pone Manuel)
**Misión:**
**Gramática y sonido:** (de PLAN.md)

| Actividad | Contenido |
|---|---|
| ficha | |
| oido | |
| juego | |
| practica | |
| hablar | |
| ia | situación, qué usar y 3 puntos |
| mision | |

**Video o audio y qué hacer con él:**
**Diálogo, con traducción:**
**Vocabulario:** 12 a 15 palabras, siempre con artículo (*la table*)
**Errores a trabajar:**
**Fuente con la que se verificó el francés:**
```

## Reglas
- El francés se contrasta con un diccionario y un conjugador antes de publicarlo. Conviene que alguien que lo hable revise los temas 0 y 1; este borrador todavía no tiene esa revisión.
- Los ejercicios son propios. Cambridge, Duolingo, Busuu y TV5MONDE se enlazan, no se copian.
- Nadie califica la pronunciación: Oído, grabarse y la IA orientan.
- Sin XP, horarios ni cronómetros.
