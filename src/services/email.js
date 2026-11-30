import { formatDate } from '../composables/useLicense.js'
import { release } from '../data/download.js'

const env = import.meta.env

export const emailEnabled = Boolean(
  env.VITE_EMAILJS_SERVICE_ID && env.VITE_EMAILJS_TEMPLATE_ID && env.VITE_EMAILJS_PUBLIC_KEY,
)

// Template EmailJS: To Email = {{to_email}}, lalu pakai {{to_name}}, {{plan}}, {{license_key}}, {{expires}}, {{download_url}}.
export async function sendLicenseEmail(license) {
  if (!emailEnabled) throw new Error('Pengiriman email belum dikonfigurasi.')
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: env.VITE_EMAILJS_SERVICE_ID,
      template_id: env.VITE_EMAILJS_TEMPLATE_ID,
      user_id: env.VITE_EMAILJS_PUBLIC_KEY,
      template_params: {
        to_email: license.email,
        to_name: license.name,
        plan: `DaikanTL Pro · ${license.months} bulan`,
        license_key: license.key,
        expires: formatDate(license.expiresAt),
        download_url: release.installer,
      },
    }),
  })
  if (!res.ok) throw new Error(`Email gagal terkirim (${res.status}).`)
}
