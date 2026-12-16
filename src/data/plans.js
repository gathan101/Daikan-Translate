export const plans = {
  free: { id: 'free', name: 'DaikanTL Free', tagline: 'Buat nyoba dulu.', price: 0, months: 0 },
  'pro-1': { id: 'pro-1', name: 'DaikanTL Pro', tagline: 'Buat yang rutin nerjemahin.', price: 20000, months: 1 },
  'pro-3': { id: 'pro-3', name: 'DaikanTL Pro', tagline: 'Buat yang rutin nerjemahin.', price: 55000, months: 3 },
}

export const freeBenefits = [
  'Deteksi bubble text lokal',
  'Terjemahan AI: Gemini, OpenAI, atau Custom',
  'Mode Single Page',
  'Edit teks inline & kotak manual',
  'Export PNG, JPEG, dan WebP',
  'Update versi stabil',
]

export const proBenefits = [
  'Semua fitur Free',
  'Mode Multi-Page (banyak halaman sekaligus)',
  'Export semua halaman ke ZIP (PNG)',
  'Deteksi otomatis halaman yang belum punya bubble',
  'Update selama masa aktif',
]

export const comparison = [
  { label: 'Halaman per sesi', free: 'Tanpa batas (Single Page)', pro: 'Tanpa batas (Multi-Page)' },
  { label: 'Deteksi bubble text lokal', free: true, pro: true },
  { label: 'Provider AI (bawa key sendiri)', free: 'Gemini, OpenAI, Custom', pro: 'Gemini, OpenAI, Custom' },
  { label: 'Edit teks & kotak manual', free: true, pro: true },
  { label: 'Format export', free: 'PNG, JPEG, WebP', pro: 'PNG, JPEG, WebP' },
  { label: 'Mode Multi-Page', free: false, pro: true },
  { label: 'Export ZIP semua halaman', free: false, pro: true },
  { label: 'Update', free: 'Versi stabil', pro: 'Selama aktif' },
]

export const promoCodes = { DEMO10: 0.1 }

export const formatRupiah = (n) => 'Rp' + n.toLocaleString('id-ID')
