import assert from 'node:assert/strict'
import test from 'node:test'
import { lastVisit, rememberVisit } from './lastVisit.js'
import { SECTIONS } from './navigation.js'

const lit = (path) => SECTIONS.filter((section) => section.match(path)).map((section) => [section.id, ...section.items.filter((item) => item.match(path)).map((item) => item.label)].join(' '))

test('cada dirección enciende una sección y a lo sumo un enlace', () => {
  const cases = {
    '/hoy': 'hoy',
    '/aprendo': 'aprendo',
    '/idiomas': 'aprendo Idiomas',
    '/curso/english-tenses/leccion/x': 'aprendo Idiomas',
    '/curso/italian-a1': 'aprendo Idiomas',
    '/ingles/plan/en-1': 'aprendo Idiomas',
    '/frances/plan/fr-0': 'aprendo Idiomas',
    '/practica': 'aprendo Idiomas',
    '/verbos': 'aprendo Idiomas',
    '/saber/ruta/a/b': 'aprendo Saber',
    '/aplika': 'enseno',
    '/recap': 'enseno Clases',
    '/aplika/arcade/x': 'enseno Juegos',
    '/curso/otro': 'biblioteca Cursos',
    '/ruta/x': 'biblioteca Apuntes',
    '/reto': 'biblioteca Reto',
  }
  for (const [path, expected] of Object.entries(cases)) assert.deepEqual(lit(path), [expected], path)
})

test('solo se recuerda lo que se estudia', () => {
  const data = new Map()
  const storage = { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }
  assert.equal(lastVisit(storage), null)
  rememberVisit('/saber/ruta/a', storage)
  rememberVisit('/aplika/clases', storage)
  rememberVisit('/idiomas', storage)
  rememberVisit('/hoy', storage)
  assert.equal(lastVisit(storage), '/saber/ruta/a')
})
