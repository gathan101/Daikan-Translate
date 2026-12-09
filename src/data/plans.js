export const plans = {
  free: { id: 'free', name: 'DaikanTL Free', tagline: 'Buat nyoba dulu.', price: 0, months: 0 },
  'pro-1': { id: 'pro-1', name: 'DaikanTL Pro', tagline: 'Buat yang rutin nerjemahin.', price: 20000, months: 1 },
  'pro-3': { id: 'pro-3', name: 'DaikanTL Pro', tagline: 'Buat yang rutin nerjemahin.', price: 55000, months: 3 },
}

export const freeBenefits = [
  'Deteksi bubble text lokal',
  'Terjemahan AI (bawa key sendiri)',
  'Maksimal 10 halaman per sesi',
  'Export PNG',
]

export const proBenefits = [
  'Halaman per sesi tanpa batas',
  'Batch satu chapter sekaligus',
  'Export PNG, JPEG, dan WebP',
  'Gaya terjemahan & prompt custom',
  'Update selama masa aktif',
]

export const comparison = [
  { label: 'Halaman per sesi', free: '10 halaman', pro: 'Tanpa batas' },
  { label: 'Deteksi bubble text lokal', free: true, pro: true },
  { label: 'Terjemahan AI (bawa key sendiri)', free: true, pro: true },
  { label: 'Batch satu chapter', free: false, pro: true },
  { label: 'Format export', free: 'PNG', pro: 'PNG, JPEG, WebP' },
  { label: 'Prompt & gaya custom', free: false, pro: true },
  { label: 'Update', free: 'Versi stabil', pro: 'Selama aktif' },
]

export const promoCodes = { DEMO10: 0.1 }

export const formatRupiah = (n) => 'Rp' + n.toLocaleString('id-ID')
