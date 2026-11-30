# DaikanTL — Website

Website untuk [DaikanTL](https://github.com/gathan101/PriesstessTL), aplikasi desktop penerjemah manga Jepang → Indonesia.
Dibuat untuk Tugas Besar Desain Web.

**Stack:** Vue 3 (Composition API) · Vue Router · Tailwind CSS v4 · Font Awesome · Vite

## Halaman

| Route | Isi |
|---|---|
| `/` | Beranda: hero, mockup aplikasi, alasan, 3 langkah |
| `/fitur` | Fitur lengkap & privasi |
| `/harga` | Free vs Pro (1 bulan / 3 bulan) + perbandingan |
| `/checkout` | Form pembeli, metode bayar, promo, pembayaran simulasi, lisensi |
| `/download` | Link installer Windows + aktivasi lisensi |
| `/faq` | FAQ per kategori (accordion) + form pertanyaan |

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # tes logika lisensi & harga
npm run build   # hasil di dist/
```

## Email lisensi (opsional)

Lisensi dikirim ke email pembeli lewat [EmailJS](https://www.emailjs.com/).
Salin `.env.example` ke `.env`, isi tiga variabel `VITE_EMAILJS_*`.
Di template EmailJS, set **To Email** = `{{to_email}}` dan pakai
`{{to_name}}`, `{{plan}}`, `{{license_key}}`, `{{expires}}`, `{{download_url}}` di isi email.
Kalau variabel kosong, pengiriman email dilewati dan key tetap tampil di halaman.

## Deploy (Cloudflare Workers)

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Environment variables: `NODE_VERSION=22` (+ `VITE_EMAILJS_*` kalau dipakai)

`wrangler.jsonc` menyajikan `dist/` sebagai static assets dengan
`not_found_handling: "single-page-application"`, jadi refresh di `/harga` dll tidak 404.
Jangan pakai `_redirects` untuk SPA di Workers — aturan `/* /index.html 200` dianggap loop.

## Catatan

Pembayaran masih **mode demo** (simulasi) dan lisensi disimpan di `localStorage` browser.
Belum ada verifikasi server, jadi jangan dipakai untuk jualan sungguhan.
