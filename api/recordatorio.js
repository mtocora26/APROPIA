import { timingSafeEqual } from 'node:crypto'
import { PushRequestError, sendDailyReminders } from '../server/push.js'

// GET /api/recordatorio: lo llama el cron de Vercel (vercel.json) con `Authorization: Bearer $CRON_SECRET`.
function authorized(request) {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  const given = Buffer.from(request.headers.get('authorization') ?? '')
  const expected = Buffer.from(`Bearer ${secret}`)
  return given.length === expected.length && timingSafeEqual(given, expected)
}

export async function GET(request) {
  if (!authorized(request)) return Response.json({ error: 'No autorizado.' }, { status: 401 })
  try {
    return Response.json(await sendDailyReminders(), { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    if (error instanceof PushRequestError) return Response.json({ error: error.message }, { status: 503 })
    console.error('recordatorio:', error.message)
    return Response.json({ error: 'No se pudo enviar.' }, { status: 503 })
  }
}
