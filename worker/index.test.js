import { describe, it, expect } from 'vitest'
import { grossAmount } from './index.js'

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
