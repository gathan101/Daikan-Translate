-- Database lisensi DaikanTL (Cloudflare D1 / SQLite).
-- Terapkan: npx wrangler d1 migrations apply daikantl --local   (atau --remote)

-- Satu baris per transaksi checkout. Dibuat saat /api/checkout, jadi 'paid' saat Midtrans settlement.
CREATE TABLE orders (
  id           TEXT PRIMARY KEY,                  -- order_id yang dikirim ke Midtrans
  plan_id      TEXT NOT NULL,                     -- pro-1 | pro-3
  name         TEXT NOT NULL,
  email        TEXT NOT NULL,
  gross_amount INTEGER NOT NULL,                  -- rupiah, dihitung ulang di server
  status       TEXT NOT NULL DEFAULT 'pending'
               CHECK (status IN ('pending', 'paid', 'failed')),
  created_at   TEXT NOT NULL,
  paid_at      TEXT
);

-- Satu lisensi per order yang lunas. Dicek oleh aplikasi desktop lewat /api/license/verify.
CREATE TABLE licenses (
  key          TEXT PRIMARY KEY,                  -- DAIKAN-XXXX-XXXX-XXXX
  order_id     TEXT NOT NULL UNIQUE REFERENCES orders(id),
  plan_id      TEXT NOT NULL,
  email        TEXT NOT NULL,
  status       TEXT NOT NULL DEFAULT 'active'
               CHECK (status IN ('active', 'revoked')),
  activated_at TEXT NOT NULL,
  expires_at   TEXT NOT NULL
);

CREATE INDEX idx_licenses_email ON licenses(email);
