/** Plantillas de población y muestra al estilo de Saber Pro (elaboración propia, no son del ICFES). */
import { percent, pick, range, shuffled, units } from './helpers.js'

const STUDIES = [
  { place: 'una universidad', people: 'estudiantes', topic: 'el horario de la biblioteca', biased: 'quienes estén en la biblioteca un viernes en la noche', narrow: 'solo a estudiantes de primer semestre', list: 'la lista de matriculados', group: 'jornada' },
  { place: 'una empresa', people: 'empleados', topic: 'el servicio de transporte', biased: 'quienes lleguen en el bus de la empresa', narrow: 'solo a los empleados de la oficina principal', list: 'la nómina', group: 'sede' },
  { place: 'un municipio', people: 'habitantes', topic: 'el estado de las ciclorrutas', biased: 'quienes pasen en bicicleta por el parque', narrow: 'solo a los habitantes del centro', list: 'el censo de hogares', group: 'barrio' },
]

export const MUESTREO = [
  {
    // Cada zona pesa según su población, no según cuántos se encuestaron.
    id: 'estimacion-por-zonas',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const zone = (name, population, sample, share) => ({ name, population, sample, yes: (sample * share) / 100, share })
      const zones = [
        zone('Norte', range(rng, 10, 16) * 1000, 200, range(rng, 60, 80, 5)),
        zone('Centro', range(rng, 3, 5) * 1000, 300, range(rng, 20, 35, 5)),
        zone('Sur', range(rng, 6, 9) * 1000, 100, range(rng, 40, 55, 5)),
      ]
      const sum = (key) => zones.reduce((n, z) => n + z[key], 0)
      const estimate = zones.reduce((n, z) => n + (z.population * z.share) / 100, 0)
      return {
        context: {
          title: 'Encuesta sobre un nuevo parque',
          body: 'En cada zona se encuestó al azar una muestra de adultos.',
          table: {
            headers: ['Zona', 'Adultos en la zona', 'Encuestados', 'Apoyan'],
            rows: zones.map((z) => [z.name, units(z.population), units(z.sample), units(z.yes)]),
          },
        },
        prompt: '¿Cuál es la mejor estimación del número de adultos de las tres zonas que apoyan el parque?',
        correct: units(estimate),
        wrong: [
          { text: units((sum('yes') / sum('sample')) * sum('population')), error: 'juntaste las muestras: así pesa más la zona más encuestada, no la más poblada.' },
          { text: units((sum('share') / 300) * sum('population')), error: 'promediaste los porcentajes como si las zonas fueran iguales.' },
          { text: units(sum('yes')), error: 'esos son solo los encuestados que apoyan.' },
        ],
        steps: zones.map((z) => `${z.name}: ${percent(z.share)} de ${units(z.population)} = ${units((z.population * z.share) / 100)}.`).concat(`Total estimado: ${units(estimate)}.`),
      }
    },
  },
  {
    id: 'muestra-representativa',
    competencia: 'Argumentación',
    build(rng) {
      const study = pick(rng, STUDIES)
      const size = range(rng, 150, 400, 10)
      return {
        context: {
          title: `Consulta en ${study.place}`,
          body: `Se quiere saber qué opinan todos los ${study.people} de ${study.place} sobre ${study.topic}. Solo se puede encuestar a ${size}.`,
        },
        prompt: '¿Cuál forma de elegir la muestra permite generalizar mejor el resultado?',
        correct: `Sortearlos de ${study.list}, en proporción a cada ${study.group}.`,
        wrong: [
          { text: `Encuestar a ${study.biased}.`, error: 'ese grupo usa el servicio de una forma particular: la muestra queda sesgada.' },
          { text: `Publicar un enlace y aceptar las primeras ${size} respuestas.`, error: 'responden quienes más interés tienen, no una muestra al azar.' },
          { text: `Encuestar ${study.narrow}.`, error: 'deja por fuera a parte de la población.' },
        ],
        steps: ['Una muestra representa a la población si cualquiera puede ser elegido.', `El sorteo en ${study.list}, respetando cada ${study.group}, es lo único que lo cumple.`],
      }
    },
  },
  {
    // Con margen de error, la diferencia solo se sostiene si los intervalos no se cruzan.
    id: 'margen-de-error',
    competencia: 'Argumentación',
    build(rng) {
      const margin = range(rng, 2, 4)
      const clear = rng() < 0.5
      const gap = clear ? 2 * margin + range(rng, 1, 4) : range(rng, 1, 2 * margin - 1)
      const second = range(rng, 28, 40)
      const first = second + gap
      const [a, b] = shuffled(rng, ['Opción Verde', 'Opción Azul'])
      const span = (v) => `entre ${v - margin} % y ${v + margin} %`
      const overlapText = `no se sostiene, pues ${a} está ${span(first)} y ${b} ${span(second)}, y los rangos se cruzan.`
      const clearText = `se sostiene, pues ${a} está ${span(first)} y ${b} ${span(second)}, sin cruzarse.`
      return {
        context: {
          title: 'Consulta interna',
          body: `Se encuestó al azar a una parte de los votantes. El margen de error es de ${margin} puntos porcentuales.`,
          table: { headers: ['Alternativa', 'Intención de voto'], rows: [[a, percent(first)], [b, percent(second)]] },
        },
        prompt: `Un analista afirma que, entre todos los votantes, ${a} supera a ${b}. Con estos datos, la afirmación`,
        correct: clear ? clearText : overlapText,
        wrong: [
          { text: `se sostiene, pues en la muestra ${a} tiene ${first - second} puntos más.`, error: 'la diferencia de la muestra no basta: hay que mirar el margen de error.' },
          { text: 'no se sostiene, pues con una muestra nunca se puede concluir nada sobre la población.', error: 'sí se puede estimar, dentro del margen de error.' },
          { text: `no se sostiene, pues ninguna alternativa pasa del ${50} %.`, error: 'se pregunta cuál supera a la otra, no si hay mayoría.' },
        ],
        steps: [`${a}: ${span(first)}.`, `${b}: ${span(second)}.`, clear ? 'Los rangos no se cruzan: la ventaja se mantiene.' : 'Los rangos se cruzan: no se puede asegurar quién va adelante.'],
      }
    },
  },
  {
    id: 'conclusion-valida',
    competencia: 'Interpretación y representación',
    build(rng) {
      const study = pick(rng, STUDIES)
      const population = range(rng, 4, 20) * 1000
      const sample = pick(rng, [200, 400, 500])
      const share = range(rng, 25, 70, 5)
      const yes = (sample * share) / 100
      return {
        context: {
          title: `Consulta en ${study.place}`,
          body: `De los ${units(population)} ${study.people}, se eligieron ${sample} al azar. ${units(yes)} de ellos pidieron cambios en ${study.topic}.`,
        },
        prompt: '¿Cuál de las siguientes conclusiones es válida?',
        correct: `Cerca de ${units((population * share) / 100)} ${study.people} pedirían cambios, con cierto margen de error.`,
        wrong: [
          { text: `Exactamente ${units((population * share) / 100)} ${study.people} piden cambios.`, error: 'una muestra estima; no da cifras exactas.' },
          { text: `Solo ${units(yes)} ${study.people} en total quieren cambios.`, error: 'esos son los de la muestra; falta proyectar a la población.' },
          { text: `No se puede estimar nada sin encuestar a los ${units(population)}.`, error: 'para eso sirve una muestra al azar.' },
        ],
        steps: [`Proporción en la muestra: ${units(yes)} ÷ ${sample} = ${percent(share)}.`, `Estimación: ${percent(share)} de ${units(population)} = ${units((population * share) / 100)}.`],
      }
    },
  },
  {
    id: 'muestra-proporcional',
    competencia: 'Formulación y ejecución',
    build(rng) {
      const parts = [range(rng, 8, 12), range(rng, 4, 7), range(rng, 2, 3)]
      const sum = parts[0] + parts[1] + parts[2]
      const factor = range(rng, 3, 6)
      const sample = sum * factor
      const mine = parts[1] * factor
      return {
        context: { title: 'Encuesta de bienestar', body: `Una institución encuestará a ${sample} estudiantes, repartidos en proporción al número de matriculados de cada sede.`, table: { headers: ['Sede', 'Matriculados'], rows: ['Norte', 'Sur', 'Centro'].map((n, i) => [n, units(parts[i] * 100)]) } },
        prompt: '¿Cuántos estudiantes de la sede Sur deben encuestarse?',
        correct: units(mine),
        wrong: [
          { text: units(sample / 3), error: 'repartiste la muestra en partes iguales.' },
          { text: units((sample * parts[1]) / (parts[0] + parts[2])), error: 'dividiste entre las otras dos sedes, no entre el total.' },
          { text: units(parts[1]), error: 'tomaste el 1 % de la sede, no su parte de la muestra.' },
        ],
        steps: [`Total de matriculados: ${units(sum * 100)}.`, `Sur: ${units(parts[1] * 100)} ÷ ${units(sum * 100)} × ${sample} = ${mine}.`],
      }
    },
  },
]
