# Fuentes

Todas las preguntas de este proyecto son reales, tomadas de cuadernillos oficiales del ICFES publicados para consulta y uso académico. Ninguna pregunta fue inventada ni generada por el modelo.

## Cuadernillos de preguntas (Saber Pro, aplicación 2018)


| Módulo | Cuadernillo | Publicador | Año | URL |
|---|---|---|---|---|
| Razonamiento Cuantitativo (RC) | Cuadernillo de preguntas — Módulo de razonamiento cuantitativo, Saber Pro | ICFES | 2018 | https://www.icfes.gov.co/wp-content/uploads/2024/12/02_02_Cuadernillo_de_preguntas_razonamiento_cuantitativo_saber_pro_2018.pdf |
| Lectura Crítica (LC) | Cuadernillo de preguntas — Módulo de lectura crítica, Saber Pro | ICFES | 2018 | https://www.icfes.gov.co/wp-content/uploads/2024/12/01_02_Cuadernillo_de_preguntas_Lectura_Critica-_Saber-Pro.pdf |
| Competencias Ciudadanas (CC) | Cuadernillo de preguntas — Módulo de competencias ciudadanas, Saber Pro | ICFES | 2018 | https://www.icfes.gov.co/wp-content/uploads/2025/01/03_02_Cuadernillo_de_preguntas_competencias_ciudadanas_Saber_Pro_2018.pdf |
| Inglés (IN) | Cuadernillo de preguntas — Módulo de inglés, Saber Pro | ICFES | 2018 | https://www.icfes.gov.co/wp-content/uploads/2025/01/05_02_Cuadernillo_de_preguntas_ingles_Saber_Pro.pdf |
| Comunicación Escrita (CE) | Cuadernillo de preguntas — Módulo de comunicación escrita, Saber Pro | ICFES | 2018 | https://www.icfes.gov.co/wp-content/uploads/2025/01/04_02_Cuadernillo_de_preguntas_comunicacion_escrita_Saber_Pro_2018.pdf |

Cada pregunta en `app/data/questions.*.js` incluye además su propio objeto `source` (cuadernillo, año, publicador, URL y número original en el cuadernillo), para trazabilidad puntual dentro de la propia app.

## Módulos de competencias específicas (Ingeniería de Sistemas)

Según el documento "Oferta de combinatorias" (ver abajo), el NBC "Ingeniería de sistemas, telemática y afines" solo ofrece estos tres módulos específicos. Se construyeron los tres bancos para no depender de que el usuario confirme a tiempo cuál le aplica (ver `docs/PLAN.md`).

| Módulo | Cuadernillo | Publicador | Año | URL |
|---|---|---|---|---|
| Formulación de Proyectos de Ingeniería (FP) | Cuadernillo de preguntas — Módulo de formulación de proyectos de ingeniería, Saber Pro | ICFES | 2018 | https://www.icfes.gov.co/wp-content/uploads/2025/01/20_02_Cuadernillo_de_preguntas-formulacion_de_proyectos_de_ingenieria_Saber_Pro_2018.pdf |
| Diseño de Software (DS) | Cuadernillo de preguntas — Módulo de diseño de software, Saber Pro | ICFES | 2018 | https://www.icfes.gov.co/wp-content/uploads/2025/01/14_02_diseno_software_Cuadernillo_de_preguntas_diseno_de_software_saber_pro_2018.pdf |
| Pensamiento Científico (PC), núcleo común | Cuadernillo de preguntas — Módulo de pensamiento científico, Saber Pro | ICFES | 2026 | https://www.icfes.gov.co/wp-content/uploads/2026/06/20-mayo-cuadernillo-pensamiento-cientifico-saber-pro-2026.pdf |

- **FP**: pesos oficiales de sus 3 competencias tomados del Marco de Referencia (https://www.icfes.gov.co/wp-content/uploads/2024/12/MR-Formulacion-de-proyectos-de-ingenieria-Saber-Pro.pdf) y la Guía de Orientación 2023-2 (https://www.icfes.gov.co/wp-content/uploads/2024/11/07-Septiembre_GDO-Modulo-Formulacion-de-Proyectos-de-Ingenieria-Saber-Pro-2023-2.pdf), que coinciden.
- **DS**: 3 competencias tomadas de la Guía de Orientación 2024-2 (https://www.icfes.gov.co/wp-content/uploads/2024/11/10-Mayo_Disen%CC%83o-de-Software-Saber-Pro-2024-2.pdf); no existe un marco de referencia separado ni pesos porcentuales oficiales publicados para este módulo.
- **PC**: el banco de 24 preguntas es de **núcleo común** (compartido por las 5 áreas posibles), no del núcleo específico de Matemáticas y Estadística — ICFES no publica un cuadernillo de práctica para esa área específica. Competencias y la proporción oficial núcleo común/específico (25/15 preguntas) tomadas del Marco de Referencia: https://www.icfes.gov.co/wp-content/uploads/2024/11/Descargue-AQUI-el-marco-de-referencia-Pensamiento-cientifico-Saber-Pro.pdf

## Banco de entrenamiento (contenido NO oficial)

Además de los cuadernillos, el proyecto incluye un banco propio de 130 preguntas en
`app/data/questions.gen.*.js`: 125 de opción múltiple (30 de RC, 30 de LC, 30 de CC y 35 de IN)
más 5 temas de ensayo argumentativo para CE. **Estas preguntas no son del ICFES**: fueron
redactadas para este proyecto imitando el formato, el nivel, las competencias y los tipos de
contexto de los cuadernillos oficiales.

Divergencia deliberada de formato, declarada aquí para que no se lea como un error: en las Partes 3, 4 y 5
del banco propio de Inglés hay 4 opciones (A-D) donde el examen real ofrece 3. Se dejó así
porque el banco de entrenamiento no es material de examen y cuatro opciones permiten
comprobar el razonamiento de cada distractor. El emparejamiento de vocabulario (Parte 2) sí
reproduce el formato real de 8 opciones A-H, con ocho palabras, una usada como ejemplo y dos sin usar.

Separación explícita, para que la afirmación de arriba ("ninguna pregunta fue inventada")
siga siendo cierta del material oficial:

- Viven en `window.SESP.data.questions.GEN`, no en los bancos por módulo.
- Llevan `generated: true` y un `source` que dice que no son del ICFES.
- Solo las usa el **Modo Entrenamiento**. Práctica, Simulacro, Exprés y Repaso siguen
  corriendo exclusivamente sobre material oficial (verificado: cero preguntas generadas en
  las colas de esos modos).
- En pantalla, cada una muestra el distintivo "No oficial".

Qué aportan sobre el banco oficial: cada pregunta trae `explanation` con el razonamiento
resuelto. Los cuadernillos del ICFES publican la clave de respuesta pero no el porqué, y sin
el porqué repetir preguntas entrena memoria en vez de competencia.

Los pasajes de Lectura Crítica son textos originales escritos para el proyecto, no fragmentos
de obras de terceros. El contenido jurídico de Competencias Ciudadanas cita la norma aplicable
(Constitución Política, Ley 1755 de 2015, Ley 1757 de 2015, Convenio 169 de la OIT); si alguna
cambia, manda la norma y no esta app.

La letra de la respuesta correcta está repartida de forma homogénea entre A, B, C y D en RC, LC
y CC, sin rachas de tres ni ciclos regulares — un banco sesgado hacia una letra enseña a adivinar
la letra. En IN el reparto incluye además E, F, G y H, que son las claves que usan los cinco
ítems de emparejamiento de la Parte 2. Los módulos FP, DS y PC no se rebalancearon: su clave es
la oficial del ICFES y no se toca.

## Modo Entrenamiento por temas (RC) — diciembre 2026

- **Hallazgo**: el ICFES no ha publicado un cuadernillo de Razonamiento Cuantitativo de Saber Pro posterior al de 2018. La caja de herramientas (https://www.icfes.gov.co/caja-de-herramientas-saber-pro/) sigue sirviendo ese mismo, y las guías de orientación 2025-2, 2026-1 y 2026-2 no traen preguntas de RC, solo el temario.
- **Mapa de temas** (`app/data/topics.rc.js`): categorías y temas del Marco de referencia de RC (https://www.icfes.gov.co/wp-content/uploads/2024/11/Marco-de-referencia-Modulo-Razonamiento-Cuantitativo-Saber-Pro.pdf, Tabla 1) y de la Guía de orientación de módulos genéricos 2026-2 (https://www.icfes.gov.co/wp-content/uploads/2026/05/guia-de-orientacion-modulos-genericos-saber-pro-2026-2.pdf). Niveles citados: "Niveles de desempeño RC Saber Pro 2023" (ICFES). El reparto aproximado Estadística 49 % / Álgebra y cálculo 40 % / Geometría 11 % viene de la presentación del curso de competencias genéricas de la UPC, no de un documento del ICFES. **Las fichas de repaso son elaboración propia.**
- **Tema y pista por pregunta** (`trainingMeta`): análisis propio, guardado aparte de la transcripción oficial. Las 25 preguntas oficiales de RC 2018 entran al Entrenamiento con su clave oficial y la etiqueta "Oficial ICFES · año · #n".
- **Banco propio RC parte 2** (`app/data/questions.gen.rc2.js`): 23 preguntas NO oficiales (GEN-RC-Q31 a Q53) escritas para cubrir temas sin preguntas: conjuntos, conteo, probabilidad, población y muestra, triángulos, plano cartesiano, ecuaciones y notación científica. Sus 23 claves se recalculan en `tools/auditar.js` (bloque 2b).
- **Saber TyT — Razonamiento cuantitativo** (`app/data/questions.tyt.rc.js`, banco `TYT`): 25 preguntas oficiales del "Cuadernillo de preguntas Saber TyT — Módulo de razonamiento cuantitativo" (ICFES), https://www.icfes.gov.co/wp-content/uploads/2025/07/cuadernillo_de_Preguntas_Razonamiento_Cuantitativo_Saber_TyT.pdf. Clave de la tabla de respuestas del cuadernillo, verificada en `tools/auditar.js`. Gráficas recortadas del PDF (`TYT-RC-CTX-*.png`). Solo en Modo Entrenamiento: TyT comparte marco con RC de Saber Pro pero es algo más fácil.
- **Saber 11 — Matemáticas 2026** (`app/data/questions.s11.rc.js`, banco `S11`): 50 preguntas oficiales del "Prueba Matemáticas. Cuadernillo de preguntas Saber 11.º" (ICFES, marzo de 2026), https://www.icfes.gov.co/wp-content/uploads/2026/04/09-Marzo_Cuadernillo-de-Preguntas-Matematicas-Saber-11-2026.pdf. Clave de la "Tabla de respuestas correctas" (págs. 33-34), verificada en `tools/auditar.js`. Figuras recortadas del PDF (`S11-RC-Q*.png`); tablas y fórmulas transcritas como texto. Es el material oficial de matemáticas más reciente y usa las mismas tres competencias que RC; solo entra al Modo Entrenamiento.
- En TyT y Saber 11, **la competencia, el tema, la pista y la explicación de cada pregunta son elaboración propia**; el enunciado, las opciones y la clave son los oficiales.

## Lectura Crítica y Comunicación Escrita en Entrenamiento — diciembre 2026

- **Lectura Crítica, Saber Pro 2026** (`banks/lc26.js`, banco `LC26`): 24 preguntas oficiales. https://www.icfes.gov.co/wp-content/uploads/2026/10/cuadernillo-lectura-critica-saber-pro-2026.pdf
- **Lectura Crítica, Saber TyT 2026** (`banks/tytlc.js`, banco `TYTLC`): 24 preguntas oficiales. https://www.icfes.gov.co/wp-content/uploads/2026/10/cuadernillo-lectura-critica-saber-tyt-2026.pdf
- **Lectura Crítica, Saber 11 2026** (`banks/s11lc.js`, banco `S11LC`): 49 preguntas oficiales. https://www.icfes.gov.co/wp-content/uploads/2026/03/16-feb-cuadernillo-de-preguntas-lectura-critica-saber-11-2026.pdf
- En los tres, el enunciado, las opciones, la clave y **la competencia** son los del cuadernillo («Tabla de respuestas correctas»), y `lectura.test.js` compara las claves. El tema, la pista, el tipo de trampa y la explicación son elaboración propia. Las figuras son recortes del PDF. Solo entran al Entrenamiento: Práctica y Simulacro siguen con las 25 de 2018.
- Diferencias con el PDF: en TYTLC-Q21 el ícono dibujado dentro del enunciado se escribió como «el ícono de la hamburguesa»; en TYTLC-Q04 se corrigió «no es es tan fácil»; las infografías llevan además una transcripción o descripción en texto.
- **Claves discutibles**: se conserva siempre la del ICFES y la explicación lo dice (LC26-Q07 y S11LC-Q46).
- **Repetidas**: TYTLC-Q19, TYTLC-Q20, LC26-Q11 y LC26-Q10 son las mismas LC-2018-Q17, Q19, Q23 y Q24. En Entrenamiento sale solo la de 2018 (`REPEATED_LC` en `src/content/saber/index.js`), así se conserva lo ya respondido.
- **Banco propio LC parte 2** (`banks/gen-lc.js`): 17 preguntas NO oficiales (GEN-LC-Q31 a Q47) con textos, ciudades y cifras inventados.
- **Mapa de 10 temas y fichas** (`topicsLc.js`), **plantilla de lectura y lecturas modelo** (`reading.js`) y **plantillas** (`templates/lc*.js`): elaboración propia sobre las afirmaciones y evidencias de la guía de orientación del ICFES.
- **Temas de ensayo**: además de los dos de Saber Pro 2018, dos oficiales de Saber TyT (`banks/ce-extra.js`), https://www.icfes.gov.co/wp-content/uploads/2025/07/cuadernillo_de_preguntas_comunicacion_escrita_tyt.pdf, y uno del curso de Comunicación Escrita de la UPC (GEN-CE-T06, no oficial).
- **Comunicación Escrita por etapas** (`writing.js`): los niveles y rangos son de «Niveles de desempeño, módulo Comunicación Escrita» (ICFES, 2023); los descriptores por aspecto son una adaptación. La estructura de 4 párrafos, los conectores y la lista rápida vienen del material del curso de la UPC. Los ejercicios son propios.

## Guía de orientación del examen

- **Guía de orientación del Examen Saber Pro, Aplicación 2026-1** — ICFES. Usada para la estructura del examen (módulos, tiempos, puntaje) y las competencias/pesos por módulo (ver `docs/PLAN.md`, sección "Investigación realizada"). URL: https://www.icfes.gov.co/wp-content/uploads/2026/03/guia-orientacion-examen-saber-pro-2026-1.pdf
- **Oferta de combinatorias para el Examen Saber Pro, Aplicación 2026-2** — ICFES. Usada para confirmar qué módulos de competencias específicas ofrece el NBC "Ingeniería de sistemas, telemática y afines". URL: https://www.icfes.gov.co/wp-content/uploads/2026/09/16-marzo-oferta-combinatorias-saber-pro-2026-2.pdf

## Exclusiones documentadas (contenido no incluido y por qué)

- **LC, pregunta 15** (de 26): pasaje periodístico real sobre trata de personas, considerado sensible — excluida del banco. Ver `docs/PLAN.md`, sección "Manejo de bloqueos de seguridad de contenido", para el detalle completo del proceso usado para identificarla y excluirla sin exponer el contenido.
- **Licencia de uso**: los cuadernillos del ICFES usados están publicados por la propia entidad para consulta pública; este proyecto es de uso académico/personal, sin fines comerciales, y cada pregunta cita su fuente exacta.
