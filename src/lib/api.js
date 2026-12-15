import { ORDER_API_URL } from '../config'
import { isTelegram, tg } from './telegram'

// Buyurtmani bot backendiga yuboradi. ORDER_API_URL bo'sh bo'lsa — demo rejim.
// Backend `initData`ni bot tokeni bilan tekshirishi shart (HMAC-SHA256).
export async function submitOrder(payload) {
  if (!ORDER_API_URL) {
    await new Promise((r) => setTimeout(r, 900))
    return { ok: true, demo: true }
  }
  const res = await fetch(ORDER_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, initData: isTelegram ? tg.initData : '' }),
  })
  if (!res.ok) throw new Error(`Server xatosi: ${res.status}`)
  return res.json()
}
