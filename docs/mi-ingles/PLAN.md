# Mi inglés y menú nuevo

Documento de traspaso para continuar en otra sesión (escrito el 2026-12-25).

## Estado
- En `main`: avance guardado por pregunta y teoría en la práctica de Saber (PR #30).
- En `racha-unica` (subida, sin PR): racha única. 483 pruebas, lint y build pasaron. En el navegador se probó Saber; lecciones y flashcards no.
- Esta rama (`mi-ingles-plan`) sale de `racha-unica` y solo agrega documentos.
- En `menu-nuevo`: menú nuevo (secciones arriba, columna que se oculta; barra abajo en celular) y pronunciación de -ed y *the* en `/ingles/pronunciacion`. Ruta B1 (semanas 1 a 10 y proyecto oral) en `/ingles/ruta`. Faltan B2 y C1.

## Lo que se quiere (palabras de Manuel, resumidas)
- Plan de estudio de B1 a C1 con el sílabo de Aplika **y** Cambridge, sin descartar ninguno.
- Speaking enfocado en pronunciación: es lo principal. También fluidez y vocabulario.
- Regulares en pasado (-ed), *the* según el sonido siguiente, preposiciones de tiempo y lugar.
- Saber si se dijo bien; repasar hasta aprenderlo.
- Ordenar la app, quizá con menú lateral, sin perder lo que hoy está en «Rutas».
- Test de nivel gratuito antes de empezar (EF SET o el de Cambridge).

## Menú (propuesto, falta aprobación)
Ordenar por para qué se entra, no por herramienta.
- **Hoy:** racha, meta y continuar donde quedé.
- **Aprendo → Inglés:** Ruta, Pronunciación, Vocabulario (flashcards y verbos).
- **Aprendo → Saber:** Ruta, Practicar, Progreso.
- **Enseño (Aplika):** Panel, Clases, Juegos, Estudiantes, Recap y tutoría.
- **Biblioteca** (plegada): otros cursos, apuntes y sus rutas, reto.
- Celular: barra abajo con Hoy, Aprendo, Enseño y Más.
- «Rutas» deja de ser sección; «Ruta» es la vista de cada materia. No se borra nada.

## Ruta de inglés
Orden: semanas del plan de estudios de Aplika (hoja «Plan de estudios», en Drive). Cambridge completa: ver `CAMBRIDGE.md`.

**B1:** 1 pasado simple y continuo (aquí entra -ed) · 2 superlativos y conectores · 3 can, must, have to · 4 primer condicional · 5 phrasal verbs · 6 estilo indirecto · 7 going to, will, might · 8 pasiva presente y pasada · 9 segundo condicional · 10 opinar y debatir · 11-12 proyecto y evaluación.

**B2:** conectores narrativos · pasiva avanzada · tercer condicional · estilo indirecto completo · modales de deducción · causa (due to, because of) · gerundio e infinitivo · argumentar · phrasal verbs e idioms.

**C1:** el plan de Aplika llega hasta B2. Sale del bloque «Advanced» de la hoja CEFR: argumentar y rebatir, opinar con cautela, resumir, deducir, condicionales mixtos, pasiva y reporte, relativas y participios, énfasis, marcadores del discurso, evitar repeticiones.

**Vocabulario por nivel (hoja CEFR):** B1 = Intermediate 1-3; B2 = Upper Intermediate. La equivalencia es una suposición por confirmar.

## Pronunciación (en paralelo)
1. -ed: /ɪd/ tras t o d; /t/ tras sonido sordo; /d/ en el resto.
2. *The*: /ðə/ antes de consonante, /ði/ antes de vocal (sonido, no letra).
3. -s y -es finales, *th*, vocales parecidas.
4. Acento de palabra, acento de frase y entonación.

Los puntos 3 y 4 son propuesta propia a partir de los criterios de Cambridge.

## Sesión (unos 15 minutos)
Escuchar, clasificar o elegir, decirlo, usarlo en una frase. Lo fallado vuelve hasta acertarlo en tres días distintos. Suma a la racha con `recordActivity` y emite `progress:saved`.

**Voz:** primero audio modelo + grabarse y comparar, y el dictado del navegador (`src/ui/useDictation.js`; adivina por contexto, no evalúa sonidos). Un servicio de evaluación fonética solo si eso se queda corto; puede costar.

## Qué se puede reutilizar
Verbos (`src/content/decks/`), audio (`src/core/speech/`), repaso FSRS (`src/core/fsrs/`), curso `english-tenses`, mecánica de cestas del Arcade, temas de `src/content/aplika/topics.js`. Verbos, práctica y cuestionarios aún no suman a la racha.

## Orden de trabajo
1. PR y merge de `racha-unica`.
2. Menú nuevo, moviendo lo que ya existe.
3. Pronunciación: -ed y *the*.
4. B1 semana por semana; después B2 y C1.

## Reglas
- Explicaciones y ejercicios son elaboración propia; no copiar texto de manuales ni inventar que vienen de Cambridge o Aplika.
- El repositorio es público: sin nombres de estudiantes ni enlaces a sus hojas.
