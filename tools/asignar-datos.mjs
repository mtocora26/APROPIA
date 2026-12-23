// Pasa a una cuenta los datos guardados antes de que existieran las cuentas (documentos de `store` sin dueño).
// Idempotente: si no queda nada sin dueño, no hace nada.
//   npm run asignar-datos -- <usuario>
import fs from 'node:fs'

const usuario = String(process.argv[2] ?? '').trim().toLowerCase()
if (!usuario) throw new Error('Uso: npm run asignar-datos -- <usuario>')
const line = fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).find((item) => item.startsWith('MONGODB_URI='))
if (!line) throw new Error('Falta MONGODB_URI en .env.local')
process.env.MONGODB_URI = line.slice(12).trim().replace(/^["']|["']$/g, '')

const { getDb } = await import('../server/db.js')
const { adoptLegacy } = await import('../server/almacen.js')
const db = await getDb()
if (!(await db.collection('users').findOne({ _id: usuario }))) throw new Error(`No existe el usuario ${usuario}. Créalo primero con npm run crear-tutor.`)
console.log(`Datos asignados a ${usuario}: ${await adoptLegacy(usuario)}`)
process.exit(0)
