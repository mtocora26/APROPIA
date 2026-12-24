/** Plantillas de conteo al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { pick, range, units } from './helpers.js'

export const CONTEO = [
  {
    id: 'menu-con-restriccion',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const [e, p, b] = [range(rng, 2, 4), range(rng, 3, 6), range(rng, 2, 4)]
      return {
        context: { title: 'Menú del día', body: 'Cada almuerzo lleva una entrada, un plato fuerte y una bebida. El pescado, que es uno de los platos fuertes, no se sirve con limonada, que es una de las bebidas.', table: { headers: ['Parte', 'Opciones'], rows: [['Entradas', String(e)], ['Platos fuertes', String(p)], ['Bebidas', String(b)]] } },
        prompt: '¿Cuántos almuerzos diferentes se pueden pedir?',
        correct: units(e * (p * b - 1)),
        wrong: [
          { text: units(e * p * b), error: 'no quitaste las combinaciones prohibidas.' },
          { text: units(e * p * b - 1), error: 'quitaste una sola: el pescado con limonada se repite con cada entrada.' },
          { text: units(e + p + b), error: 'sumaste; las tres elecciones van juntas y se multiplican.' },
        ],
        steps: [`Sin restricción: ${e} × ${p} × ${b} = ${e * p * b}.`, `Prohibidas: una por cada entrada, ${e}.`, `Quedan ${e * p * b - e}.`],
      }
    },
  },
  {
    id: 'codigo-sin-repetir',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const k = range(rng, 4, 9)
      return {
        context: { title: 'Códigos de inventario', body: `Cada código tiene una letra, escogida entre ${k} disponibles, seguida de dos dígitos (del 0 al 9) que deben ser diferentes entre sí.` },
        prompt: '¿Cuántos códigos distintos se pueden formar?',
        correct: units(k * 90),
        wrong: [
          { text: units(k * 100), error: 'permitiste que los dos dígitos se repitieran.' },
          { text: units(k * 45), error: 'no tuviste en cuenta el orden de los dígitos.' },
          { text: units(k + 19), error: 'sumaste las opciones en vez de multiplicarlas.' },
        ],
        steps: [`Letra: ${k} opciones. Primer dígito: 10. Segundo: 9.`, `${k} × 10 × 9 = ${units(k * 90)}.`],
      }
    },
  },
  {
    id: 'cargos-o-pareja',
    competencia: 'Argumentación',
    build(rng) {
      const n = range(rng, 7, 15)
      const ordered = rng() < 0.5
      const task = ordered ? 'un presidente y un secretario' : 'dos representantes con las mismas funciones'
      const right = ordered ? n * (n - 1) : (n * (n - 1)) / 2
      return {
        context: { title: 'Elección en un grupo', body: `De un grupo de ${n} personas se van a escoger ${task}. Nadie puede ocupar dos puestos.` },
        prompt: '¿De cuántas maneras se puede hacer la elección?',
        correct: units(right),
        wrong: [
          { text: units(ordered ? right / 2 : right * 2), error: ordered ? 'los cargos son distintos: intercambiarlos da otra elección.' : 'contaste dos veces cada pareja: no hay diferencia de cargos.' },
          { text: units(n * n), error: 'permitiste escoger dos veces a la misma persona.' },
          { text: units(2 * n - 1), error: 'sumaste las opciones de cada puesto.' },
        ],
        steps: [`Primer puesto: ${n}. Segundo: ${n - 1}.`, ordered ? `Los cargos son distintos: ${n} × ${n - 1} = ${right}.` : `El orden no importa: ${n} × ${n - 1} ÷ 2 = ${right}.`],
      }
    },
  },
  {
    id: 'al-menos-uno-repetido',
    competencia: 'Interpretación y representación',
    build(rng) {
      const k = pick(rng, [5, 6, 7, 8, 9])
      const distinct = k * (k - 1) * (k - 2)
      return {
        context: { title: 'Claves de un casillero', body: `Cada clave tiene tres posiciones y en cada una se usa un número del 1 al ${k}. Los números se pueden repetir.` },
        prompt: '¿Cuántas claves tienen al menos un número repetido?',
        correct: units(k ** 3 - distinct),
        wrong: [
          { text: units(distinct), error: 'esas son las claves sin ningún número repetido.' },
          { text: units(k ** 3), error: 'ese es el total de claves.' },
          { text: units(k), error: 'solo contaste las que repiten el mismo número tres veces.' },
        ],
        steps: [`Total: ${k} × ${k} × ${k} = ${k ** 3}.`, `Sin repetir: ${k} × ${k - 1} × ${k - 2} = ${distinct}.`, `Al menos un repetido: ${k ** 3} − ${distinct} = ${k ** 3 - distinct}.`],
      }
    },
  },
  {
    // Suma entre alternativas, multiplica entre tramos y vuelve a multiplicar para el regreso.
    id: 'ida-y-regreso',
    competencia: 'Interpretación y representación',
    build(rng) {
      const [ab, bc, direct] = [range(rng, 2, 4), range(rng, 2, 4), range(rng, 1, 3)]
      const ways = ab * bc + direct
      return {
        context: { title: 'Rutas entre tres pueblos', body: 'Para ir del pueblo A al pueblo C se puede pasar por B o tomar una ruta directa. Todas las rutas se pueden recorrer en los dos sentidos.', table: { headers: ['Tramo', 'Rutas disponibles'], rows: [['A a B', String(ab)], ['B a C', String(bc)], ['A a C (directa)', String(direct)]] } },
        prompt: '¿De cuántas formas se puede ir de A a C y regresar, sin repetir en el regreso el mismo recorrido de la ida?',
        correct: units(ways * (ways - 1)),
        wrong: [
          { text: units(ways * ways), error: 'permitiste regresar por el mismo recorrido.' },
          { text: units(ab * bc * (ab * bc - 1)), error: 'dejaste por fuera las rutas directas.' },
          { text: units(2 * ways), error: 'sumaste la ida y el regreso: cada ida se combina con cada regreso.' },
        ],
        steps: [`Formas de ir: ${ab} × ${bc} + ${direct} = ${ways}.`, `El regreso tiene una menos: ${ways - 1}.`, `${ways} × ${ways - 1} = ${ways * (ways - 1)}.`],
      }
    },
  },
]
