import { promoCodes } from '../data/plans.js'

// shortcut: pembayaran simulasi (mode demo), belum ada gateway asli.
// Untuk Midtrans: createOrder → minta Snap token ke serverless function, simulatePayment → tunggu callback Snap.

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
