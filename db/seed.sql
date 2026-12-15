-- Data contoh untuk demo (JANGAN dijalankan ke --remote).
-- npx wrangler d1 execute daikantl --local --file=db/seed.sql
INSERT INTO orders (id, plan_id, name, email, gross_amount, status, created_at, paid_at) VALUES
  ('DAIKAN-demo-0001', 'pro-1', 'Budi Santoso', 'budi@example.com', 20000, 'paid',    '2026-12-01T08:00:00Z', '2026-12-01T08:02:00Z'),
  ('DAIKAN-demo-0002', 'pro-3', 'Sari Dewi',    'sari@example.com', 49500, 'paid',    '2026-09-01T10:00:00Z', '2026-09-01T10:03:00Z'),
  ('DAIKAN-demo-0003', 'pro-1', 'Andi',         'andi@example.com', 20000, 'pending', '2026-12-15T12:00:00Z', NULL);

INSERT INTO licenses (key, order_id, plan_id, email, status, activated_at, expires_at) VALUES
  ('DAIKAN-DEMO-AKTF-0001', 'DAIKAN-demo-0001', 'pro-1', 'budi@example.com', 'active', '2026-12-01T08:02:00Z', '2027-01-01T08:02:00Z'),
  ('DAIKAN-DEMO-EXPD-0002', 'DAIKAN-demo-0002', 'pro-3', 'sari@example.com', 'active', '2026-09-01T10:03:00Z', '2026-12-01T10:03:00Z');
