# DaikanTL — Website

Situs lisensi dan download untuk [DaikanTL](https://github.com/gathan101/PriesstessTL), aplikasi desktop penerjemah manga Jepang → Indonesia.
Dibuat untuk Tugas Besar Desain Web.

- **Alamat:** https://daikantl.my.id
- **Repo:** https://github.com/gathan101/Daikan-Translate
- **Versi aplikasi yang dipromosikan:** v0.3.0 (Windows 10/11)

## Stack

| Bagian | Dipakai untuk |
|---|---|
| Vue 3.5 — `<script setup>` | Semua view dan komponen, Composition API |
| Vue Router 5 | 6 route + redirect, lazy import, `scrollBehavior` |
| Tailwind CSS 4 (plugin Vite) | Seluruh styling, tanpa file CSS per komponen |
| Font Awesome 6 (CDN) | Ikon tombol dan kartu |
| Vite 8 | Dev server dan build |
| Vitest | Test logika lisensi dan perhitungan harga |
| Cloudflare Workers | Hosting static assets + endpoint `/api/checkout` |
| Midtrans Snap (Sandbox) | Popup pembayaran |

## Halaman

| Route | Isi |
|---|---|
| `/` | Beranda: hero, perbandingan sebelum/sesudah, 3 langkah, alasan desain |
| `/fitur` | Fitur lengkap, bagian privasi, contoh deteksi |
| `/harga` | Free vs Pro (1 / 3 bulan), tabel perbandingan |
| `/checkout` | Form pembeli, promo, Midtrans Snap, lisensi |
| `/download` | Link installer Windows + spesifikasi |
| `/faq` | FAQ per kategori (accordion + filter), tautan Discord |
| `*` | Redirect ke `/` |

## Struktur folder

```
src/
  views/          6 halaman
  components/     13 komponen terpisah
  data/           plans.js, faq.js, download.js
  composables/    useLicense.js (+ test)
  services/       payment.js, email.js
  router/         index.js
worker/
  index.js        endpoint /api/checkout (+ test)
  index.test.js
public/           logo.png
```

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # 5 test: lisensi, format key, perhitungan harga server
npm run build   # hasil di dist/
```

`npm run dev` tidak menyediakan `/api/checkout`, jadi tanpa `VITE_MIDTRANS_CLIENT_KEY` checkout otomatis memakai simulasi (tanpa popup Midtrans).

## Konfigurasi

| Nama | Jenis | Isi |
|---|---|---|
| `MIDTRANS_SERVER_KEY` | Secret (Worker) | `SB-Mid-server-...`, hanya dipakai di server |
| `VITE_MIDTRANS_CLIENT_KEY` | Build variable | `SB-Mid-client-...`, aman tampil di browser |
| `VITE_EMAILJS_SERVICE_ID` | Build variable | Opsional |
| `VITE_EMAILJS_TEMPLATE_ID` | Build variable | Opsional |
| `VITE_EMAILJS_PUBLIC_KEY` | Build variable | Opsional |

Lokal: `VITE_*` di `.env`, server key di `.dev.vars`. Keduanya sudah masuk `.gitignore`.

```bash
npx wrangler secret put MIDTRANS_SERVER_KEY
```

## Alur pembayaran

```mermaid
sequenceDiagram
  Browser->>Worker: POST /api/checkout { planId, promo, name, email }
  Worker->>Worker: hitung ulang harga dari plans.js
  Worker->>Midtrans: POST /snap/v1/transactions
  Midtrans-->>Worker: token
  Worker-->>Browser: { token, orderId }
  Browser->>Midtrans: snap.pay(token) — popup
  Midtrans-->>Browser: onSuccess / onPending / onClose
  Browser->>Browser: buat lisensi + tampilkan
```

Harga **selalu dihitung ulang di Worker**, bukan diambil dari total di browser, supaya `gross_amount` tidak bisa diubah dari devtools.

Lisensi dibuat di browser dengan format `DAIKAN-XXXX-XXXX-XXXX` dan disimpan di `localStorage` (`daikantl_licenses`), lalu ditampilkan dan dikirim lewat email kalau EmailJS diisi.

## Deploy

```bash
npm run build
npx wrangler deploy
```

- `wrangler.jsonc`: `main` = `worker/index.js`, `assets.directory` = `./dist`, `binding` = `ASSETS`.
- `not_found_handling: "single-page-application"` membuat refresh di `/harga` tidak 404.
- Jangan pakai `_redirects` dengan aturan `/* /index.html 200` di Workers — dianggap redirect loop.
- Domain: `daikantl.my.id` lewat Worker route, plus wildcard `*.daikantl.my.id/*`.

## Pemetaan rubrik

| Ketentuan | Implementasi |
|---|---|
| Vue 3 Composition API | Semua view memakai `<script setup>`, `ref`/`computed` |
| Tailwind | Utility class langsung di template, tanpa CSS tambahan |
| ≥5 route | 6 route + redirect |
| ≥8 komponen | 13 komponen, termasuk `AppHeader` dan `AppFooter` |
| Navbar berfungsi | `AppHeader.vue`: menu desktop + drawer mobile, menutup saat pindah halaman |
| Responsif | Breakpoint `sm`/`md`/`lg`; navbar jadi drawer, tabel tetap terbaca |
| ≥2 fitur interaktif | Checkout Midtrans, accordion + filter FAQ, toggle durasi Pro, preview sebelum/sesudah |
| ≥3 gambar/ikon | `logo.png`, ilustrasi SVG `MangaPanel`, Font Awesome |
| Flex/Grid tanpa `<table>` | Semua layout `grid`/`flex`; perbandingan harga pakai `role="table"` dengan div |

## Alur demo

1. Beranda — toggle **Asli / Terjemahan**.
2. Fitur — kotak merah "area yang dikirim keluar".
3. Harga — ganti 1 bulan / 3 bulan.
4. Checkout — isi data, promo `DEMO10`, Bayar, kartu `4811 1111 1111 1114`, CVV `123`, OTP `112233`.
5. Download — tombol GitHub release.
6. FAQ — filter kategori, buka accordion, tombol Discord.
7. Perkecil jendela ke lebar HP — navbar drawer dan scroll kategori.

## Batasan yang diketahui

- Pembayaran memakai **Midtrans Sandbox** (uang uji), bukan produksi.
- Status "berhasil" dibaca dari callback Snap di browser; belum ada verifikasi `GET /v2/{order_id}/status` di server.
- Lisensi disimpan di `localStorage`, jadi bisa dipalsukan lewat devtools. Cukup untuk tugas, bukan untuk jualan.
- Email lisensi baru terkirim kalau variabel `VITE_EMAILJS_*` diisi.
- Aplikasi desktop belum mengecek lisensi; status Pro hanya ada di sisi web.
