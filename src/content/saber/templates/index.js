/** Temas de cada módulo que tienen preguntas con datos variables. */
import { AREAS } from './areas.js'
import { CONJUNTOS } from './conjuntos.js'
import { CONTEO } from './conteo.js'
import { ECUACIONES } from './ecuaciones.js'
import { FRACCIONES } from './fracciones.js'
import { DISCONTINUO, FUNCION, TESIS, VOCES } from './lcGlobal.js'
import { CONTEXTO, EXPLICITO } from './lcLocales.js'
import { ESTRATEGIAS, INTENCION, RELACION, VALIDEZ } from './lcReflexion.js'
import { LINEALES } from './lineales.js'
import { MUESTREO } from './muestreo.js'
import { PORCENTAJES } from './porcentajes.js'
import { PROBABILIDAD } from './probabilidad.js'
import { PLANO } from './plano.js'
import { PROMEDIO } from './promedio.js'
import { TABLAS } from './tablas.js'
import { TASAS } from './tasas.js'
import { TRIANGULOS } from './triangulos.js'
import { UNIDADES } from './unidades.js'
import { VOLUMENES } from './volumenes.js'

export const TEMPLATES = {
  RC: {
    tablas: TABLAS,
    promedio: PROMEDIO,
    conjuntos: CONJUNTOS,
    conteo: CONTEO,
    probabilidad: PROBABILIDAD,
    muestreo: MUESTREO,
    fracciones: FRACCIONES,
    porcentajes: PORCENTAJES,
    ecuaciones: ECUACIONES,
    lineales: LINEALES,
    tasas: TASAS,
    unidades: UNIDADES,
    areas: AREAS,
    volumenes: VOLUMENES,
    plano: PLANO,
    triangulos: TRIANGULOS,
  },
  LC: {
    contexto: CONTEXTO,
    explicito: EXPLICITO,
    tesis: TESIS,
    funcion: FUNCION,
    voces: VOCES,
    discontinuo: DISCONTINUO,
    validez: VALIDEZ,
    estrategias: ESTRATEGIAS,
    relacion: RELACION,
    intencion: INTENCION,
  },
}
