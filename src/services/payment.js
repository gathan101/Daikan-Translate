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

// Worker mengecek status ke Midtrans lalu menerbitkan lisensi di D1. Idempoten.
export async function claimLicense(orderId) {
  const res = await fetch('/api/license/claim', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orderId }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'Gagal mengambil lisensi.')
  return data.license
}

// Resolve { result: 'paid' | 'pending' | 'closed', orderId }. Harga dihitung ulang di Worker (/api/checkout).
// Callback Snap hanya pemicu; lisensi baru terbit setelah Worker memverifikasi status ke Midtrans.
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
      onSuccess: () => resolve({ result: 'paid', orderId: data.orderId }),
      onPending: () => resolve({ result: 'pending', orderId: data.orderId }),
      onError: () => reject(new Error('Pembayaran gagal.')),
      onClose: () => resolve({ result: 'closed', orderId: data.orderId }),
    })
  })
}
