import { plans, promoCodes } from '../src/data/plans.js'

const SNAP_URL = 'https://app.sandbox.midtrans.com/snap/v1/transactions'

// Harga dihitung ulang di server supaya total dari browser nggak bisa dimanipulasi.
export function grossAmount(planId, promo = '') {
  const plan = plans[planId]
  if (!plan || plan.price <= 0) return null
  const rate = promoCodes[String(promo).trim().toUpperCase()] || 0
  return plan.price - Math.round(plan.price * rate)
}

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } })

const DISCORD_USER_ID = '336445936865640449'

// Kirim DM lewat bot. Bot harus satu server dengan penerima, kalau tidak Discord menolak (50007).
async function ask(request, env) {
  if (!env.DISCORD_BOT_TOKEN) return json({ error: 'Discord belum diset.' }, 500)
  let message
  try {
    message = String((await request.json()).message || '').trim().slice(0, 1500)
  } catch {
    return json({ error: 'Data tidak valid.' }, 400)
  }
  if (message.length < 5) return json({ error: 'Pertanyaan terlalu pendek.' }, 400)

  const headers = { Authorization: `Bot ${env.DISCORD_BOT_TOKEN}`, 'Content-Type': 'application/json' }
  const dm = await fetch('https://discord.com/api/v10/users/@me/channels', {
    method: 'POST',
    headers,
    body: JSON.stringify({ recipient_id: DISCORD_USER_ID }),
  }).then((r) => r.json())
  if (!dm.id) return json({ error: 'Gagal membuka DM Discord. Pastikan bot satu server denganmu.' }, 502)

  const res = await fetch(`https://discord.com/api/v10/channels/${dm.id}/messages`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ content: `**Pertanyaan dari web DaikanTL**\n${message}` }),
  })
  if (!res.ok) return json({ error: 'Gagal mengirim ke Discord.' }, 502)
  return json({ ok: true })
}

async function checkout(request, env) {
  if (!env.MIDTRANS_SERVER_KEY) return json({ error: 'Server key Midtrans belum diset.' }, 500)
  let body
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Data tidak valid.' }, 400)
  }
  const gross = grossAmount(body.planId, body.promo)
  if (!gross) return json({ error: 'Paket nggak dikenali.' }, 400)
  const plan = plans[body.planId]
  const orderId = 'DAIKAN-' + Date.now().toString(36).toUpperCase()

  const res = await fetch(SNAP_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: 'Basic ' + btoa(env.MIDTRANS_SERVER_KEY + ':'),
    },
    body: JSON.stringify({
      transaction_details: { order_id: orderId, gross_amount: gross },
      customer_details: {
        first_name: String(body.name || '').slice(0, 50),
        email: String(body.email || '').slice(0, 100),
      },
      item_details: [{ id: plan.id, price: gross, quantity: 1, name: `${plan.name} ${plan.months} bulan` }],
    }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) return json({ error: data.error_messages?.join(', ') || 'Gagal membuat transaksi.' }, 502)
  return json({ token: data.token, orderId })
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/checkout' && request.method === 'POST') return checkout(request, env)
    if (url.pathname === '/api/ask' && request.method === 'POST') return ask(request, env)
    return env.ASSETS.fetch(request)
  },
}
