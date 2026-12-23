/** Avisos push y estado de instalación de la PWA, del lado del navegador. */

export const isStandalone = () => globalThis.matchMedia?.('(display-mode: standalone)').matches || globalThis.navigator?.standalone === true
export const isIos = () => /iphone|ipad|ipod/i.test(globalThis.navigator?.userAgent ?? '')

/** `unsupported` | `needs-install` (iPhone fuera de la app instalada) | `denied` | `off` | `on` | `loading`. */
export async function pushStatus() {
  if (!('serviceWorker' in navigator) || !('PushManager' in globalThis) || !('Notification' in globalThis)) {
    return isIos() && !isStandalone() ? 'needs-install' : 'unsupported'
  }
  if (Notification.permission === 'denied') return 'denied'
  const registration = await navigator.serviceWorker.getRegistration()
  const subscription = await registration?.pushManager.getSubscription()
  return subscription && Notification.permission === 'granted' ? 'on' : 'off'
}

function toUint8Array(base64Url) {
  const padded = (base64Url + '='.repeat((4 - (base64Url.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/')
  return Uint8Array.from(atob(padded), (char) => char.charCodeAt(0))
}

async function api(method, body) {
  const response = await fetch('/api/push', {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'No se pudo completar la acción.')
  return data
}

/** Pide permiso, suscribe este navegador y lo registra en el servidor. Lanza un error legible si algo falla. */
export async function enablePush() {
  const config = await (await fetch('/api/push')).json().catch(() => ({}))
  if (!config.configured || !config.publicKey) throw new Error('Los avisos aún no están configurados en el servidor.')
  if ((await Notification.requestPermission()) !== 'granted') throw new Error('Sin permiso del navegador no puedo avisarte.')

  const registration = await navigator.serviceWorker.ready
  const subscription =
    (await registration.pushManager.getSubscription()) ??
    (await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: toUint8Array(config.publicKey) }))
  await api('POST', { subscription: subscription.toJSON(), timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone })
}

export async function disablePush() {
  const registration = await navigator.serviceWorker.getRegistration()
  const subscription = await registration?.pushManager.getSubscription()
  if (!subscription) return
  await api('DELETE', { endpoint: subscription.endpoint }).catch(() => {}) // si el servidor no responde, igual se da de baja aquí
  await subscription.unsubscribe()
}
