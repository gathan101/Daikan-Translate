# DaikanTL — Website

Situs lisensi dan download untuk [DaikanTL](https://github.com/gathan101/PriesstessTL), aplikasi desktop penerjemah manga Jepang → Indonesia.
Dibuat untuk Tugas Besar Desain Web.

- **Alamat:** https://daikantl.my.id
- **Repo:** https://github.com/gathan101/Daikan-Translate
- **Versi aplikasi yang dipromosikan:** v0.3.1 (Windows 10/11)

## Stack

| Bagian | Dipakai untuk |
|---|---|
| Vue 3.5 — `<script setup>` | Semua view dan komponen, Composition API |
| Vue Router 5 | 6 route + redirect, lazy import, `scrollBehavior` |
| Tailwind CSS 4 (plugin Vite) | Seluruh styling, tanpa file CSS per komponen |
| Font Awesome 6 (CDN) | Ikon tombol dan kartu |
| Vite 8 | Dev server dan build |
| Vitest | Test logika lisensi dan perhitungan harga |
| Cloudflare Workers | Hosting static assets + endpoint `/api/checkout`, `/api/license/*` |
| Cloudflare D1 (SQLite) | Database `orders` dan `licenses` |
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
  index.js        endpoint /api/checkout, /api/license/claim, /api/license/verify (+ test)
  index.test.js
migrations/
  0001_init.sql   skema database D1
db/
  seed.sql        data contoh untuk demo lokal
public/           logo.png
```

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # 6 test: lisensi, format key, harga server, status lisensi dari D1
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
  Worker->>D1: INSERT orders (status pending)
  Worker->>Midtrans: POST /snap/v1/transactions
  Midtrans-->>Worker: token
  Worker-->>Browser: { token, orderId }
  Browser->>Midtrans: snap.pay(token) - popup
  Midtrans-->>Browser: onSuccess
  Browser->>Worker: POST /api/license/claim { orderId }
  Worker->>Midtrans: GET /v2/{orderId}/status
  Worker->>D1: UPDATE orders = paid + INSERT licenses
  Worker-->>Browser: { license }
```

Harga **selalu dihitung ulang di Worker**, bukan diambil dari total di browser, supaya `gross_amount` tidak bisa diubah dari devtools.

Callback Snap di browser hanya pemicu. Lisensi baru terbit setelah Worker sendiri menanyakan status ke Midtrans dan nominalnya cocok dengan `orders.gross_amount`. `order_id` berupa UUID supaya tidak bisa ditebak, dan klaim ulang mengembalikan lisensi yang sama.

## Database (Cloudflare D1)

D1 adalah database SQLite milik Cloudflare yang di-bind ke Worker sebagai `env.DB` (lihat `d1_databases` di `wrangler.jsonc`). Website dan aplikasi desktop tidak mengakses database langsung; keduanya lewat endpoint Worker.

```
Website (Vue) ──┐
                ├──> Worker (/api/*) ──> D1: orders, licenses
App DaikanTL ───┘          └──> Midtrans
```

| File | Isi |
|---|---|
| `migrations/0001_init.sql` | `CREATE TABLE orders`, `CREATE TABLE licenses`, index |
| `db/seed.sql` | Data contoh untuk demo (2 lisensi: satu aktif, satu kedaluwarsa) |
| `worker/index.js` | Semua query SQL (`INSERT`, `SELECT`, `UPDATE`) lewat `env.DB.prepare(...).bind(...)` |

### Skema

```mermaid
erDiagram
  orders ||--o| licenses : menerbitkan
  orders {
    TEXT id PK "order_id Midtrans (UUID)"
    TEXT plan_id "pro-1 | pro-3"
    TEXT name
    TEXT email
    INTEGER gross_amount "rupiah"
    TEXT status "pending | paid | failed"
    TEXT created_at
    TEXT paid_at
  }
  licenses {
    TEXT key PK "DAIKAN-XXXX-XXXX-XXXX"
    TEXT order_id FK "UNIQUE"
    TEXT plan_id
    TEXT email
    TEXT status "active | revoked"
    TEXT activated_at
    TEXT expires_at
  }
```

Status `expired` tidak disimpan; dihitung saat dicek dari `expires_at` (`licenseStatus()` di Worker).

### Endpoint

| Endpoint | Dipakai oleh | Query |
|---|---|---|
| `POST /api/checkout` | Website | `INSERT INTO orders` |
| `POST /api/license/claim` | Website, setelah bayar | `SELECT orders`, `SELECT licenses`, `UPDATE orders` + `INSERT INTO licenses` (batch) |
| `POST /api/license/verify` | Aplikasi desktop | `SELECT ... FROM licenses WHERE key = ?` |

Contoh jawaban verify: `{"status":"active","planId":"pro-1","expiresAt":"2027-01-01T08:02:00Z"}`. Status lain: `expired`, `revoked`, `unknown`, atau HTTP 400 untuk format key salah. Endpoint ini mengirim header CORS supaya bisa dipanggil dari aplikasi Tauri.

### Melihat database secara lokal (tanpa internet)

```bash
npx wrangler d1 migrations apply daikantl --local        # buat tabel
npx wrangler d1 execute daikantl --local --file=db/seed.sql
npx wrangler d1 execute daikantl --local --command "SELECT * FROM licenses"
npx wrangler d1 execute daikantl --local --command "SELECT o.name, l.key, l.expires_at FROM licenses l JOIN orders o ON o.id = l.order_id"
```

File SQLite lokalnya ada di `.wrangler/state/v3/d1/` dan bisa dibuka dengan DB Browser for SQLite. Uji endpoint dengan `npm run build && npx wrangler dev`, lalu:

```bash
curl -X POST http://127.0.0.1:8787/api/license/verify -H "Content-Type: application/json" -d "{\"key\":\"DAIKAN-DEMO-AKTF-0001\"}"
```

Database produksi bisa dilihat di Cloudflare Dashboard → Storage & Databases → D1 → `daikantl` → Console, atau dengan flag `--remote` (jangan jalankan `db/seed.sql` ke `--remote`).

Mode simulasi (tanpa `VITE_MIDTRANS_CLIENT_KEY`) tetap membuat lisensi di `localStorage` browser dan **tidak** tercatat di D1.

## Deploy

```bash
npx wrangler d1 migrations apply daikantl --remote   # sekali, atau tiap ada migrasi baru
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
- Belum ada webhook Midtrans: kalau pembeli menutup tab setelah bayar tapi sebelum klaim, lisensi baru terbit saat `/api/license/claim` dipanggil ulang dengan `orderId` yang sama.
- Mode simulasi (tanpa client key) masih membuat lisensi di `localStorage`, bukan di D1.
- Email lisensi baru terkirim kalau variabel `VITE_EMAILJS_*` diisi.
- Aplikasi desktop menyimpan hasil verifikasi di `localStorage`-nya sendiri, jadi bisa diubah lewat devtools. Cukup untuk tugas, bukan DRM.
- Belum ada pembatasan jumlah perangkat per lisensi.
