import { promoCodes } from '../data/plans.js'

const CLIENT_KEY = import.meta.env.VITE_MIDTRANS_CLIENT_KEY
export const midtransEnabled = Boolean(CLIENT_KEY)

export function calcTotal(plan, promoCode = '') {
  const rate = promoCodes[promoCode.trim().toUpperCase()] || 0
  const discount = Math.round(plan.price * rate)
  return { subtotal: plan.price, discount, total: plan.price - discount }
}

export function createOrder({ plan, method, total }) {
  return {
    id: 'INV-' + Date.now().toString(36).toUpperCase(),
    planId: plan.id,
    method,
    total,
    payCode: method === 'va' ? '8808' + String(Date.now()).slice(-8) : null,
    expiresAt: Date.now() + 15 * 60 * 1000,
  }
}

export function simulatePayment() {
  return new Promise((resolve) => setTimeout(resolve, 1500))
}

let snapLoaded
function loadSnap() {
  snapLoaded ??= new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://app.sandbox.midtrans.com/snap/snap.js'
    s.dataset.clientKey = CLIENT_KEY
    s.onload = resolve
    s.onerror = () => {
      snapLoaded = null
      reject(new Error('Gagal memuat Midtrans.'))
    }
    document.head.appendChild(s)
  })
  return snapLoaded
}

// Resolve 'paid' | 'pending' | 'closed'. Harga dihitung ulang di Worker (/api/checkout).
// shortcut: status diambil dari callback Snap di browser, belum diverifikasi server; tambahkan cek /v2/{order_id}/status kalau lisensi dipakai serius.
export async function payWithMidtrans({ planId, promo, name, email }) {
  const [res] = await Promise.all([
    fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ planId, promo, name, email }),
    }),
    loadSnap(),
  ])
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'Gagal membuat transaksi.')
  return new Promise((resolve, reject) => {
    window.snap.pay(data.token, {
      onSuccess: () => resolve('paid'),
      onPending: () => resolve('pending'),
      onError: () => reject(new Error('Pembayaran gagal.')),
      onClose: () => resolve('closed'),
    })
  })
}
