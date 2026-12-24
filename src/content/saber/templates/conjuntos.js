/** Plantillas de conjuntos al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { percent, pick, range, shuffled, units } from './helpers.js'

const PAIRS = [
  ['una empresa', 'empleados', 'transporte de la empresa', 'servicio de alimentación'],
  ['una universidad', 'estudiantes', 'la biblioteca', 'el gimnasio'],
  ['un conjunto residencial', 'residentes', 'el parqueadero', 'el salón comunal'],
]

export const CONJUNTOS = [
  {
    id: 'ambos-con-ninguno',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const [place, people, a, b] = pick(rng, PAIRS)
      const none = range(rng, 10, 40, 5)
      const both = range(rng, 45, 80, 5)
      const onlyA = range(rng, 50, 140, 5)
      const onlyB = range(rng, 30, 110, 5)
      const total = onlyA + onlyB + both + none
      const usesA = onlyA + both
      const usesB = onlyB + both
      return {
        context: {
          title: `Uso de servicios en ${place}`,
          body: `Se preguntó a los ${total} ${people} de ${place} qué servicios usan. Algunos usan los dos.`,
          table: { headers: ['Respuesta', 'Personas'], rows: [[`Usa ${a}`, units(usesA)], [`Usa ${b}`, units(usesB)], ['No usa ninguno', units(none)]] },
        },
        prompt: '¿Cuántas personas usan los dos servicios?',
        correct: units(both),
        wrong: [
          { text: units(usesA + usesB - total), error: 'no descontaste del total a quienes no usan ninguno.' },
          { text: units(total - none), error: 'esos son los que usan al menos uno.' },
          { text: units(onlyA), error: 'esos usan solo el primero.' },
        ],
        steps: [`Usan al menos uno: ${total} − ${none} = ${total - none}.`, `Ambos = ${usesA} + ${usesB} − ${total - none} = ${both}.`],
      }
    },
  },
  {
    id: 'exactamente-uno',
    competencia: 'Interpretación y representación',
    build(rng) {
      const [place, people, a, b] = pick(rng, PAIRS)
      const onlyA = range(rng, 40, 120, 5)
      const onlyB = range(rng, 25, 90, 5)
      const both = range(rng, 15, 60, 5)
      return {
        context: {
          title: `Uso de servicios en ${place}`,
          body: `La tabla resume una encuesta a ${people} de ${place}. Quien usa los dos servicios aparece contado en las tres filas.`,
          table: { headers: ['Grupo', 'Personas'], rows: [[`Usan ${a}`, units(onlyA + both)], [`Usan ${b}`, units(onlyB + both)], ['Usan los dos', units(both)]] },
        },
        prompt: '¿Cuántas personas usan exactamente uno de los dos servicios?',
        correct: units(onlyA + onlyB),
        wrong: [
          { text: units(onlyA + onlyB + both), error: 'eso es la unión: incluye a quienes usan los dos.' },
          { text: units(onlyA + onlyB + 2 * both), error: 'sumaste las dos filas y contaste dos veces a quienes usan ambos.' },
          { text: units(onlyA + onlyB + 3 * both), error: 'sumaste las tres filas.' },
        ],
        steps: [`Solo el primero: ${onlyA + both} − ${both} = ${onlyA}.`, `Solo el segundo: ${onlyB + both} − ${both} = ${onlyB}.`, `Exactamente uno: ${onlyA} + ${onlyB} = ${onlyA + onlyB}.`],
      }
    },
  },
  {
    id: 'suman-mas-de-cien',
    competencia: 'Argumentación',
    build(rng) {
      const [place, people, a, b] = pick(rng, PAIRS)
      const first = range(rng, 55, 80)
      const second = range(rng, 110 - first, 75)
      const min = first + second - 100
      return {
        context: {
          title: `Informe de ${place}`,
          body: `El informe dice que ${percent(first)} de los ${people} usa ${a} y ${percent(second)} usa ${b}. No informa cuántos no usan ninguno.`,
        },
        prompt: `Un lector afirma que el informe está mal, porque ${percent(first)} más ${percent(second)} supera el 100 %. La afirmación es`,
        correct: `incorrecta, pues se puede usar los dos: al menos ${percent(min)} los usa.`,
        wrong: [
          { text: `incorrecta, pues exactamente ${percent(min)} usa los dos.`, error: 'solo sería exacto si nadie se quedara sin usar ninguno, y eso no se informa.' },
          { text: 'correcta, pues los porcentajes de un informe nunca pueden sumar más de 100 %.', error: 'eso solo vale para grupos que no se cruzan.' },
          { text: 'incorrecta, pues cada porcentaje se calcula sobre un grupo distinto de personas.', error: `los dos se calculan sobre los mismos ${people}.` },
        ],
        steps: [`${first} + ${second} = ${first + second}, que supera 100 en ${min}.`, `Ese exceso está contado dos veces: al menos ${percent(min)} usa los dos.`],
      }
    },
  },
  {
    id: 'tres-cursos',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const [x, y, z] = shuffled(rng, ['Inglés', 'Excel', 'Finanzas'])
      const [a, b, c, xy, xz, yz, all] = Array.from({ length: 7 }, () => range(rng, 4, 38))
      const answer = xy + xz + all
      return {
        context: {
          title: 'Cursos libres',
          body: 'Cada estudiante aparece en una sola fila, según la combinación exacta de cursos que tomó.',
          table: {
            headers: ['Cursos tomados', 'Estudiantes'],
            rows: [[`Solo ${x}`, a], [`Solo ${y}`, b], [`Solo ${z}`, c], [`${x} y ${y}`, xy], [`${x} y ${z}`, xz], [`${y} y ${z}`, yz], ['Los tres', all]].map(([k, v]) => [k, String(v)]),
          },
        },
        prompt: `¿Cuántos estudiantes tomaron ${x} y al menos otro curso?`,
        correct: units(answer),
        wrong: [
          { text: units(xy + xz), error: 'dejaste por fuera a quienes tomaron los tres.' },
          { text: units(answer + yz), error: `contaste a quienes tomaron dos cursos sin ${x}.` },
          { text: units(answer + a), error: `ese es el total de ${x}, incluidos quienes no tomaron otro.` },
        ],
        steps: [`Filas con ${x} y algo más: ${x} y ${y}, ${x} y ${z}, y los tres.`, `${xy} + ${xz} + ${all} = ${answer}.`],
      }
    },
  },
  {
    id: 'ninguno-desde-solo',
    competencia: 'Interpretación y representación',
    build(rng) {
      const [place, people, a, b] = pick(rng, PAIRS)
      const onlyA = range(rng, 30, 80)
      const both = range(rng, 20, 40)
      const onlyB = range(rng, 25, 70)
      const none = 2 * both + range(rng, 5, 40)
      const total = onlyA + onlyB + both + none
      const [usesA, usesB] = [onlyA + both, onlyB + both]
      return {
        context: {
          title: `Encuesta en ${place}`,
          body: `Se preguntó a ${total} ${people} de ${place} qué servicios usan.`,
          table: { headers: ['Respuesta', 'Personas'], rows: [[`Usa ${a}`, units(usesA)], [`Usa ${b}`, units(usesB)], [`Usa solo ${a}`, units(onlyA)]] },
        },
        prompt: '¿Cuántas personas no usan ninguno de los dos servicios?',
        correct: units(none),
        wrong: [
          { text: units(total - usesA - usesB), error: 'restaste dos veces a quienes usan los dos.' },
          { text: units(total - usesA), error: 'eso incluye a quienes usan solo el segundo.' },
          { text: units(both), error: 'esos usan los dos servicios.' },
        ],
        steps: [`Usan los dos: ${usesA} − ${onlyA} = ${both}.`, `Usan al menos uno: ${usesA} + ${usesB} − ${both} = ${usesA + onlyB}.`, `Ninguno: ${total} − ${usesA + onlyB} = ${none}.`],
      }
    },
  },
]
