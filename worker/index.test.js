import { describe, it, expect } from 'vitest'
import { grossAmount, licenseStatus } from './index.js'

describe('licenseStatus', () => {
  const now = new Date('2026-12-16T00:00:00Z')
  it('baca status dari baris tabel licenses', () => {
    expect(licenseStatus(null, now)).toBe('unknown')
    expect(licenseStatus({ status: 'active', expires_at: '2027-01-16T00:00:00Z' }, now)).toBe('active')
    expect(licenseStatus({ status: 'active', expires_at: '2026-11-16T00:00:00Z' }, now)).toBe('expired')
    expect(licenseStatus({ status: 'revoked', expires_at: '2027-01-16T00:00:00Z' }, now)).toBe('revoked')
  })
})

describe('grossAmount', () => {
  it('pakai harga server dan promo', () => {
    expect(grossAmount('pro-1')).toBe(20000)
    expect(grossAmount('pro-3', ' demo10 ')).toBe(49500)
    expect(grossAmount('pro-1', 'NGASAL')).toBe(20000)
  })
  it('tolak paket gratis atau asing', () => {
    expect(grossAmount('free')).toBe(null)
    expect(grossAmount('hack')).toBe(null)
  })
})
