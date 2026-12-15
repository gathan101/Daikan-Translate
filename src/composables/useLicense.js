// Mode Midtrans: lisensi diterbitkan & disimpan Worker di D1 (lihat worker/index.js).
// shortcut: mode simulasi (tanpa client key) masih membuat lisensi di localStorage, tidak tercatat di D1.
const STORAGE_KEY = 'daikantl_licenses'
const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

function readAll() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

function block() {
  const bytes = crypto.getRandomValues(new Uint8Array(4))
  return Array.from(bytes, (b) => CHARS[b % CHARS.length]).join('')
}

// Dipakai juga oleh Worker saat menerbitkan lisensi ke D1.
export const generateKey = () => `DAIKAN-${block()}-${block()}-${block()}`

export function addMonths(date, months) {
  const d = new Date(date)
  const day = d.getDate()
  d.setMonth(d.getMonth() + months)
  if (d.getDate() !== day) d.setDate(0) // 31 Jan + 1 bulan → 28/29 Feb, bukan 3 Mar
  return d
}

export function normalizeKey(key) {
  return key.trim().toUpperCase()
}

export function isValidFormat(key) {
  return /^DAIKAN-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(normalizeKey(key))
}

export function createLicense({ plan, name, email, now = new Date() }) {
  const license = {
    key: generateKey(),
    planId: plan.id,
    months: plan.months,
    name,
    email,
    activatedAt: now.toISOString(),
    expiresAt: addMonths(now, plan.months).toISOString(),
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify([license, ...readAll()]))
  return license
}

export function checkLicense(key, now = new Date()) {
  if (!isValidFormat(key)) return { status: 'invalid' }
  const license = readAll().find((l) => l.key === normalizeKey(key))
  if (!license) return { status: 'unknown' }
  if (new Date(license.expiresAt) < now) return { status: 'expired', license }
  return { status: 'active', license }
}

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
