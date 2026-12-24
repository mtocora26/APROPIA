/** Plantillas de volúmenes al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { figure, label, rect } from './figures.js'
import { decimal, pick, range, shuffled, units } from './helpers.js'

export const VOLUMENES = [
  {
    id: 'cajas-en-bodega',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const box = [range(rng, 4, 6) * 10, range(rng, 3, 4) * 10, 30]
      const n = [range(rng, 4, 8), range(rng, 3, 6), range(rng, 3, 5)]
      const space = box.map((s, i) => (n[i] * s + pick(rng, [10, 20])) / 100)
      const fit = n[0] * n[1] * n[2]
      const byVolume = Math.floor((space[0] * space[1] * space[2] * 1e6) / (box[0] * box[1] * box[2]) + 1e-9)
      return {
        context: { title: 'Carga de un furgón', body: `El espacio de carga mide ${decimal(space[0])} m de largo, ${decimal(space[1])} m de ancho y ${decimal(space[2])} m de alto. Las cajas miden ${box[0]} cm de largo, ${box[1]} cm de ancho y ${box[2]} cm de alto. Todas se acomodan en la misma posición: largo con largo, ancho con ancho y alto con alto.` },
        prompt: '¿Cuántas cajas completas caben como máximo?',
        correct: units(fit),
        wrong: [
          { text: units(byVolume > fit ? byVolume : fit + n[0] * n[1]), error: 'dividiste los volúmenes: los huecos que sobran no sirven para una caja entera.' },
          { text: units(n[0] * n[1]), error: 'contaste solo la primera capa.' },
          { text: units((n[0] + 1) * n[1] * n[2]), error: 'redondeaste hacia arriba a lo largo: esa caja no cabe.' },
        ],
        steps: [`A lo largo caben ${n[0]}, a lo ancho ${n[1]} y a lo alto ${n[2]}.`, `${n[0]} × ${n[1]} × ${n[2]} = ${fit}.`],
      }
    },
  },
  {
    id: 'radio-contra-altura',
    competencia: 'Argumentación',
    build(rng) {
      const r = range(rng, 2, 6) * 10
      const h = range(rng, 5, 12) * 10
      const names = shuffled(rng, ['M', 'N'])
      const image = figure('Dos tarros cilíndricos, uno alto y uno ancho', [rect(60, 30, 50, 140), rect(180, 100, 100, 70), label(85, 190, names[0]), label(230, 190, names[1])], 200)
      return {
        context: { title: 'Dos envases cilíndricos', body: `El envase ${names[0]} tiene radio ${r} mm y altura ${2 * h} mm. El envase ${names[1]} tiene radio ${2 * r} mm y altura ${h} mm.`, image },
        prompt: 'Un vendedor afirma que en los dos cabe lo mismo, porque uno duplica la altura y el otro duplica el radio. La afirmación es',
        correct: `incorrecta: en ${names[1]} cabe el doble, porque el radio va al cuadrado.`,
        wrong: [
          { text: 'correcta: duplicar el radio o la altura aumenta igual el volumen.', error: 'la altura multiplica por 2; el radio, por 4.' },
          { text: `incorrecta: en ${names[0]} cabe el doble, porque es más alto.`, error: 'la altura pesa menos que el radio.' },
          { text: `incorrecta: en ${names[1]} cabe cuatro veces más.`, error: `${names[1]} además tiene la mitad de la altura.` },
        ],
        steps: [`${names[0]}: π × ${r}² × ${2 * h} = ${units(2 * r * r * h)}π mm³.`, `${names[1]}: π × ${2 * r}² × ${h} = ${units(4 * r * r * h)}π mm³.`],
      }
    },
  },
  {
    id: 'completar-el-tanque',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const a = range(rng, 2, 5)
      const b = range(rng, 2, 4)
      const h = range(rng, 2, 3)
      const filled = pick(rng, [20, 25, 40, 60])
      const flow = pick(rng, [50, 100, 200])
      const capacity = a * b * h * 1000
      const missing = (capacity * (100 - filled)) / 100
      return {
        context: { title: 'Tanque de reserva', body: `Un tanque en forma de caja mide ${a} m de largo, ${b} m de ancho y ${h} m de alto, y ya tiene agua hasta el ${filled} % de su altura. Se completa con una llave que entrega ${flow} litros por minuto.` },
        prompt: '¿Cuántos minutos faltan para llenarlo?',
        correct: decimal(missing / flow),
        wrong: [
          { text: decimal(capacity / flow), error: 'llenaste el tanque desde cero.' },
          { text: decimal((capacity * filled) / 100 / flow), error: 'calculaste lo que ya tiene, no lo que falta.' },
          { text: decimal(missing / 10 / flow), error: 'usaste 100 litros por metro cúbico; son 1.000.' },
        ],
        steps: [`Capacidad: ${a * b * h} m³ = ${units(capacity)} L.`, `Falta el ${100 - filled} %: ${units(missing)} L.`, `${units(missing)} ÷ ${flow} = ${decimal(missing / flow)} minutos.`],
      }
    },
  },
  {
    id: 'vasos-de-un-dispensador',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const [a, b, h] = [range(rng, 20, 40, 5), range(rng, 20, 30, 5), range(rng, 30, 50, 5)]
      const filled = pick(rng, [60, 70, 80])
      const glass = pick(rng, [200, 250, 300])
      const water = (a * b * h * filled) / 100
      const glasses = Math.floor(water / glass)
      return {
        context: { title: 'Bebida para una reunión', body: `Un dispensador en forma de caja mide ${a} cm de largo, ${b} cm de ancho y ${h} cm de alto, y está lleno hasta el ${filled} % de su altura. Se sirven vasos de ${glass} mL. Recuerda que 1 cm³ equivale a 1 mL.` },
        prompt: '¿Cuántos vasos completos se pueden servir?',
        correct: units(glasses),
        wrong: [
          { text: units(Math.floor((a * b * h) / glass)), error: 'supusiste que el dispensador está lleno.' },
          { text: units(Math.floor((a * b * h - water) / glass)), error: 'calculaste con el espacio vacío.' },
          { text: units(Math.floor(water / 1000)), error: 'esos son los litros que hay, no los vasos.' },
        ],
        steps: [`Bebida: ${a} × ${b} × ${h} × ${filled} % = ${units(water)} cm³.`, `${units(water)} ÷ ${glass}, sin contar el vaso incompleto = ${glasses}.`],
      }
    },
  },
  {
    // El volumen de lo sumergido es lo que sube el agua.
    id: 'piedras-en-un-acuario',
    competencia: 'Interpretación y representación',
    build(rng) {
      const a = range(rng, 40, 80, 10)
      const b = range(rng, 20, 40, 10)
      const n = pick(rng, [4, 5, 10])
      const before = range(rng, 20, 30)
      const rise = range(rng, 2, 4)
      const each = (a * b * rise) / n
      return {
        context: { title: 'Decoración de un acuario', body: `La base de un acuario mide ${a} cm por ${b} cm y el agua llega a ${before} cm de altura. Al meter ${n} piedras iguales, que quedan cubiertas, el agua sube hasta ${before + rise} cm sin derramarse.` },
        prompt: '¿Cuál es el volumen de cada piedra?',
        correct: `${units(each)} cm³`,
        wrong: [
          { text: `${units(a * b * rise)} cm³`, error: 'ese es el volumen de todas las piedras juntas.' },
          { text: `${units((a * b * (before + rise)) / n)} cm³`, error: 'usaste toda la altura del agua, no lo que subió.' },
          { text: `${units((a * b * before) / n)} cm³`, error: 'repartiste el volumen del agua que ya estaba.' },
        ],
        steps: [`El agua sube ${rise} cm.`, `Volumen desplazado: ${a} × ${b} × ${rise} = ${units(a * b * rise)} cm³.`, `Entre ${n} piedras: ${units(each)} cm³.`],
      }
    },
  },
]
