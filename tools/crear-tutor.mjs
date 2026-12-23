// Crea (o cambia la contraseña de) la cuenta de tutor en la base de `.env.local`.
// La contraseña se pide aquí en la terminal, sin mostrarla; no se escribe en ningún archivo ni en el chat.
//   npm run crear-tutor              crea la cuenta
//   npm run crear-tutor -- --cambiar cambia la contraseña de una cuenta existente (y cierra sus sesiones)
import fs from 'node:fs'
import readline from 'node:readline'

if (!process.stdin.isTTY) {
  console.error('Este comando pide la contraseña y necesita una terminal interactiva.')
  console.error('Ábrelo en tu propia terminal (PowerShell o la terminal de VS Code), no desde el chat:  npm run crear-tutor')
  process.exit(1)
}

const line = fs.readFileSync('.env.local', 'utf8').split(/\r?\n/).find((item) => item.startsWith('MONGODB_URI='))
if (!line) throw new Error('Falta MONGODB_URI en .env.local')
process.env.MONGODB_URI = line.slice(12).trim().replace(/^["']|["']$/g, '')
const { createUser, setPassword, MIN_PASSWORD_LENGTH } = await import('../server/auth.js')

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true })
const ask = (question) => new Promise((resolve) => rl.question(question, resolve))
function askHidden(question) {
  return new Promise((resolve) => {
    const write = rl._writeToOutput
    process.stdout.write(question)
    rl._writeToOutput = () => {}
    rl.question('', (answer) => {
      rl._writeToOutput = write
      process.stdout.write('\n')
      resolve(answer)
    })
  })
}

try {
  const change = process.argv.includes('--cambiar')
  const usuario = (await ask('Usuario (por ejemplo tu correo): ')).trim()
  const password = await askHidden(`Contraseña (mínimo ${MIN_PASSWORD_LENGTH} caracteres): `)
  const repeat = await askHidden('Repite la contraseña: ')
  if (password !== repeat) throw new Error('Las contraseñas no coinciden.')
  if (change) {
    await setPassword({ usuario, password })
    console.log('Contraseña cambiada. Se cerraron sus sesiones abiertas.')
  } else {
    const user = await createUser({ usuario, password })
    console.log(`Cuenta de ${user.rol} creada: ${user.usuario}`)
  }
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
} finally {
  rl.close()
  process.exit()
}
