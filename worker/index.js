import { plans, promoCodes } from '../src/data/plans.js'
import { addMonths, generateKey, isValidFormat, normalizeKey } from '../src/composables/useLicense.js'

const SNAP_URL = 'https://app.sandbox.midtrans.com/snap/v1/transactions'
const STATUS_URL = 'https://api.sandbox.midtrans.com/v2'

// Harga dihitung ulang di server supaya total dari browser nggak bisa dimanipulasi.
export function grossAmount(planId, promo = '') {
  const plan = plans[planId]
  if (!plan || plan.price <= 0) return null
  const rate = promoCodes[String(promo).trim().toUpperCase()] || 0
  return plan.price - Math.round(plan.price * rate)
}

// Status lisensi dari baris tabel licenses (null = key tidak ada di database).
export function licenseStatus(row, now = new Date()) {
  if (!row) return 'unknown'
  if (row.status === 'revoked') return 'revoked'
  return new Date(row.expires_at) < now ? 'expired' : 'active'
}

// Aplikasi desktop (Tauri) memanggil /api/license/verify dari origin lain.
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' }

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', ...extra } })

const midtransAuth = (env) => 'Basic ' + btoa(env.MIDTRANS_SERVER_KEY + ':')

async function readBody(request) {
  try {
    return await request.json()
  } catch {
    return null
  }
}

async function checkout(request, env) {
  if (!env.MIDTRANS_SERVER_KEY) return json({ error: 'Server key Midtrans belum diset.' }, 500)
  const body = await readBody(request)
  if (!body) return json({ error: 'Data tidak valid.' }, 400)
  const gross = grossAmount(body.planId, body.promo)
  if (!gross) return json({ error: 'Paket nggak dikenali.' }, 400)
  const plan = plans[body.planId]
  const name = String(body.name || '').trim().slice(0, 50)
  const email = String(body.email || '').trim().slice(0, 100)
  if (!name || !email) return json({ error: 'Nama dan email wajib diisi.' }, 400)
  // UUID supaya order_id tidak bisa ditebak lalu dipakai klaim lisensi orang lain.
  const orderId = 'DAIKAN-' + crypto.randomUUID()

  await env.DB.prepare(
    'INSERT INTO orders (id, plan_id, name, email, gross_amount, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
  ).bind(orderId, plan.id, name, email, gross, 'pending', new Date().toISOString()).run()

  const res = await fetch(SNAP_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: midtransAuth(env) },
    body: JSON.stringify({
      transaction_details: { order_id: orderId, gross_amount: gross },
      customer_details: { first_name: name, email },
      item_details: [{ id: plan.id, price: gross, quantity: 1, name: `${plan.name} ${plan.months} bulan` }],
    }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    await env.DB.prepare("UPDATE orders SET status = 'failed' WHERE id = ?").bind(orderId).run()
    return json({ error: data.error_messages?.join(', ') || 'Gagal membuat transaksi.' }, 502)
  }
  return json({ token: data.token, orderId })
}

const toLicense = (row, order) => ({
  key: row.key,
  planId: row.plan_id,
  months: plans[row.plan_id]?.months ?? 0,
  name: order.name,
  email: row.email,
  activatedAt: row.activated_at,
  expiresAt: row.expires_at,
})

// Dipanggil browser setelah popup Snap sukses. Status pembayaran dicek ulang ke Midtrans,
// bukan dipercaya dari browser. Idempoten: klaim ulang mengembalikan lisensi yang sama.
async function claimLicense(request, env) {
  if (!env.MIDTRANS_SERVER_KEY) return json({ error: 'Server key Midtrans belum diset.' }, 500)
  const body = await readBody(request)
  const orderId = String(body?.orderId || '')
  const order = await env.DB.prepare('SELECT * FROM orders WHERE id = ?').bind(orderId).first()
  if (!order) return json({ error: 'Order tidak ditemukan.' }, 404)

  const existing = await env.DB.prepare('SELECT * FROM licenses WHERE order_id = ?').bind(orderId).first()
  if (existing) return json({ license: toLicense(existing, order) })

  const res = await fetch(`${STATUS_URL}/${encodeURIComponent(orderId)}/status`, {
    headers: { Accept: 'application/json', Authorization: midtransAuth(env) },
  })
  const tx = await res.json().catch(() => ({}))
  const paid = ['settlement', 'capture'].includes(tx.transaction_status) && tx.fraud_status !== 'deny'
  if (!paid) return json({ error: 'Pembayaran belum lunas.', status: tx.transaction_status || 'unknown' }, 402)
  if (Math.round(Number(tx.gross_amount)) !== order.gross_amount) return json({ error: 'Nominal pembayaran tidak cocok.' }, 409)

  const now = new Date()
  const row = {
    key: generateKey(),
    order_id: orderId,
    plan_id: order.plan_id,
    email: order.email,
    status: 'active',
    activated_at: now.toISOString(),
    expires_at: addMonths(now, plans[order.plan_id].months).toISOString(),
  }
  await env.DB.batch([
    env.DB.prepare("UPDATE orders SET status = 'paid', paid_at = ? WHERE id = ?").bind(row.activated_at, orderId),
    env.DB.prepare(
      'INSERT INTO licenses (key, order_id, plan_id, email, status, activated_at, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    ).bind(row.key, row.order_id, row.plan_id, row.email, row.status, row.activated_at, row.expires_at),
  ])
  return json({ license: toLicense(row, order) })
}

// Dipanggil aplikasi desktop DaikanTL saat aktivasi dan cek ulang lisensi.
async function verifyLicense(request, env) {
  const body = await readBody(request)
  const key = normalizeKey(String(body?.key || ''))
  if (!isValidFormat(key)) return json({ status: 'invalid' }, 400, CORS)
  const row = await env.DB.prepare('SELECT plan_id, status, expires_at FROM licenses WHERE key = ?').bind(key).first()
  const status = licenseStatus(row)
  return json(status === 'unknown' ? { status } : { status, planId: row.plan_id, expiresAt: row.expires_at }, 200, CORS)
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (request.method === 'POST' && url.pathname === '/api/checkout') return checkout(request, env)
    if (request.method === 'POST' && url.pathname === '/api/license/claim') return claimLicense(request, env)
    if (url.pathname === '/api/license/verify') {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS })
      if (request.method === 'POST') return verifyLicense(request, env)
    }
    return env.ASSETS.fetch(request)
  },
}
