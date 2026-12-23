import dns from 'node:dns'
import { MongoClient } from 'mongodb'

const DEFAULT_URI = 'mongodb://127.0.0.1:27017'
const DB_NAME = 'apropia'

let clientPromise

/**
 * Atlas (`mongodb+srv://`) needs an SRV lookup. On some machines Node's resolver points at a local stub
 * (127.0.0.1) that refuses SRV queries (querySrv ECONNREFUSED), so locally we ask public DNS. Vercel is untouched.
 */
function pointDnsAtPublicResolvers(uri) {
  if (!uri.startsWith('mongodb+srv://') || process.env.VERCEL) return
  if (dns.getServers().some((address) => address !== '127.0.0.1' && address !== '::1')) return
  dns.setServers(['1.1.1.1', '8.8.8.8'])
}

/** Shared connection (reused across requests and serverless invocations). */
export function getDb() {
  const uri = process.env.MONGODB_URI || DEFAULT_URI
  pointDnsAtPublicResolvers(uri)
  clientPromise ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 2000,
  })
    .connect()
    .catch((error) => {
      clientPromise = undefined
      throw error
    })

  return clientPromise.then((client) => client.db(DB_NAME))
}
