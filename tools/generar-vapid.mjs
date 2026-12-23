// Genera un par de claves VAPID para los avisos push. Uso: node tools/generar-vapid.mjs
// Guárdalas como variables de entorno (Vercel y .env.local); la privada no se comparte ni se sube a git.
import { generateVAPIDKeys } from 'web-push'

const { publicKey, privateKey } = generateVAPIDKeys()
console.log(`VAPID_PUBLIC_KEY=${publicKey}`)
console.log(`VAPID_PRIVATE_KEY=${privateKey}`)
console.log('VAPID_SUBJECT=mailto:TU_CORREO   # o https://tu-dominio; los servicios push lo usan para contactarte')
console.log('CRON_SECRET=<una cadena larga al azar; Vercel la manda al cron>')
