/** Plantillas de promedio y mediana al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { decimal, range, shuffled, units } from './helpers.js'

export const PROMEDIO = [
  {
    id: 'promedio-de-grupos',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const small = range(rng, 1, 2) * 10
      const big = small * range(rng, 3, 4)
      const low = range(rng, 55, 70)
      const high = low + range(rng, 2, 4) * 5
      const total = (small * high + big * low) / (small + big)
      return {
        context: { title: 'Resultados de una prueba', body: 'La tabla resume el puntaje de dos grupos sobre 100.', table: { headers: ['Grupo', 'Estudiantes', 'Promedio'], rows: [['A', String(small), String(high)], ['B', String(big), String(low)]] } },
        prompt: '¿Cuál es el promedio de todos los estudiantes juntos?',
        correct: decimal(total),
        wrong: [
          { text: decimal((low + high) / 2), error: 'promediaste los promedios, como si los grupos fueran del mismo tamaño.' },
          { text: decimal((small * low + big * high) / (small + big)), error: 'cruzaste los tamaños de los grupos.' },
          { text: decimal(high), error: 'ese es solo el promedio del grupo A.' },
        ],
        steps: [`Puntos totales: ${small} × ${high} + ${big} × ${low} = ${units(small * high + big * low)}.`, `Se divide entre ${small + big} estudiantes: ${decimal(total)}.`],
      }
    },
  },
  {
    id: 'nota-que-falta',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const goal = range(rng, 70, 80)
      const need = goal + range(rng, 6, 15)
      const avg = goal - (need - goal) / 3
      const sum = goal * 4 - need
      const a = Math.floor(sum / 3) - range(rng, 1, 5)
      const b = Math.floor(sum / 3) + range(rng, 1, 5)
      const marks = [a, b, sum - a - b]
      return {
        context: { title: 'Beca', body: `Para conservar su beca, una estudiante necesita un promedio de al menos ${goal} en cuatro exámenes del mismo peso, calificados sobre 100.`, table: { headers: ['Examen', 'Nota'], rows: marks.map((m, i) => [String(i + 1), String(m)]) } },
        prompt: '¿Cuál es la nota mínima que necesita en el cuarto examen?',
        correct: units(need),
        wrong: [
          { text: units(goal), error: 'con esa nota no compensa lo que le falta en los anteriores.' },
          { text: decimal(2 * goal - avg), error: 'trataste los tres primeros como un solo examen.' },
          { text: decimal(avg), error: 'ese es el promedio que lleva, no la nota que necesita.' },
        ],
        steps: [`Puntos necesarios: ${goal} × 4 = ${goal * 4}.`, `Lleva ${marks.join(' + ')} = ${sum}.`, `Le faltan ${goal * 4} − ${sum} = ${need}.`],
      }
    },
  },
  {
    id: 'medida-representativa',
    competencia: 'Argumentación',
    build(rng) {
      const base = range(rng, 13, 18)
      const salaries = [base, base, base + 2, base + range(rng, 3, 5), base * range(rng, 6, 9)].map((v) => v * 100000)
      const mean = salaries.reduce((a, b) => a + b, 0) / 5
      const median = salaries[2]
      const money = (v) => `$${units(v)}`
      return {
        context: { title: 'Salarios de una empresa', body: 'Una empresa de cinco personas quiere informar el salario típico de su equipo.', table: { headers: ['Persona', 'Salario mensual'], rows: shuffled(rng, salaries).map((s, i) => [String(i + 1), money(s)]) } },
        prompt: '¿Qué medida describe mejor el salario típico?',
        correct: `La mediana, ${money(median)}, porque no la arrastra el salario mucho más alto.`,
        wrong: [
          { text: `El promedio, ${money(mean)}, porque tiene en cuenta todos los salarios.`, error: 'un solo valor extremo lo sube: casi nadie gana eso.' },
          { text: `El rango, ${money(salaries[4] - salaries[0])}, porque resume todos los salarios.`, error: 'el rango mide dispersión, no un valor típico.' },
          { text: `La mitad del mayor, ${money(salaries[4] / 2)}, porque queda en el centro.`, error: 'esa no es una medida de tendencia central.' },
        ],
        steps: [`Ordenados: ${salaries.map(money).join(', ')}.`, `La mediana es el del centro: ${money(median)}. El promedio, ${money(mean)}, supera a cuatro de las cinco personas.`],
      }
    },
  },
  {
    id: 'sale-un-dato',
    competencia: 'Interpretación y representación',
    build(rng) {
      const n = range(rng, 5, 9)
      const after = range(rng, 30, 45)
      const drop = range(rng, 2, 5)
      const mean = after + drop
      const out = mean * n - after * (n - 1)
      return {
        context: { title: 'Edades de un equipo', body: `El promedio de edad de un equipo de ${n} personas es ${mean} años. Sale una persona de ${out} años.` },
        prompt: '¿Cuál es el nuevo promedio de edad del equipo?',
        correct: `${units(after)} años`,
        wrong: [
          { text: `${decimal(mean - (out - mean) / n)} años`, error: `repartiste la diferencia entre ${n} personas, pero ya quedan ${n - 1}.` },
          { text: `${decimal((mean * n - out) / n)} años`, error: `dividiste entre ${n}, pero ya quedan ${n - 1}.` },
          { text: `${units(mean)} años`, error: 'el promedio cambia si sale alguien que no tiene la edad promedio.' },
        ],
        steps: [`Suma inicial: ${mean} × ${n} = ${mean * n}.`, `Sin esa persona: ${mean * n} − ${out} = ${mean * n - out}.`, `Entre ${n - 1}: ${after} años.`],
      }
    },
  },
  {
    // La mediana se cuenta sobre los estudiantes, no sobre la columna de valores.
    id: 'mediana-con-frecuencias',
    competencia: 'Interpretación y representación',
    build(rng) {
      const counts = [range(rng, 10, 12), range(rng, 7, 9), range(rng, 3, 5), range(rng, 6, 8), range(rng, 1, 3)]
      const least = range(rng, 3, 5)
      const data = counts.flatMap((n, i) => Array(n).fill(least + i))
      const n = data.length
      const median = (data[Math.floor((n - 1) / 2)] + data[Math.floor(n / 2)]) / 2
      const mean = data.reduce((a, b) => a + b, 0) / n
      return {
        context: { title: 'Materias inscritas', body: 'La tabla muestra cuántos estudiantes de un grupo inscribieron cada número de materias.', table: { headers: ['Materias', 'Estudiantes'], rows: counts.map((c, i) => [String(least + i), String(c)]) } },
        prompt: '¿Cuál es la mediana del número de materias inscritas?',
        correct: decimal(median),
        wrong: [
          { text: String(least + 2), error: 'tomaste el centro de la primera columna sin contar cuántos estudiantes hay en cada fila.' },
          { text: String(least), error: 'ese es el dato más repetido: la moda.' },
          { text: decimal(mean), error: 'ese es el promedio.' },
        ],
        steps: [`Hay ${n} estudiantes.`, `Al ordenarlos, los ${counts[0]} primeros tienen ${least} materias y los ${counts[1]} siguientes, ${least + 1}.`, `El centro cae en ${decimal(median)}.`],
      }
    },
  },
]
