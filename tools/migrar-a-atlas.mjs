// Copia las colecciones de la base `apropia` de un MongoDB origen a otro destino (por defecto, Mongo local de Docker
// → la MONGODB_URI de .env.local). Es idempotente (upsert por _id), no borra nada del destino ni toca el origen y
// no imprime cadenas de conexión.
//   node tools/migrar-a-atlas.mjs [origen]      origen por defecto: mongodb://127.0.0.1:27018
import dns from 'node:dns'
import fs from 'node:fs'
import { MongoClient } from 'mongodb'

const DB = 'apropia'
const source = process.argv[2] || `mongodb://127.0.0.1:${process.env.APROPIA_MONGO_PORT || '27018'}`

function envLocal(name) {
  const line = fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).find((item) => item.startsWith(`${name}=`))
  return line?.slice(name.length + 1).trim().replace(/^["']|["']$/g, '')
}

const target = envLocal('MONGODB_URI')
if (!target) throw new Error('Falta MONGODB_URI en .env.local')
if (target === source) throw new Error('El origen y el destino son la misma base')
if (target.startsWith('mongodb+srv://') && dns.getServers().every((address) => address === '127.0.0.1' || address === '::1')) {
  dns.setServers(['1.1.1.1', '8.8.8.8'])
}

const from = await new MongoClient(source, { serverSelectionTimeoutMS: 5000 }).connect()
const to = await new MongoClient(target, { serverSelectionTimeoutMS: 10000 }).connect()
try {
  const names = (await from.db(DB).listCollections().toArray()).map((item) => item.name).filter((name) => !name.startsWith('system.'))
  for (const name of names) {
    const docs = await from.db(DB).collection(name).find().toArray()
    if (docs.length > 0) {
      await to.db(DB).collection(name).bulkWrite(docs.map((doc) => ({ replaceOne: { filter: { _id: doc._id }, replacement: doc, upsert: true } })))
    }
    const [a, b] = [docs.length, await to.db(DB).collection(name).countDocuments()]
    console.log(`${name}: origen ${a} → destino ${b} ${b >= a ? 'OK' : 'FALTAN'}`)
  }
} finally {
  await from.close()
  await to.close()
}
