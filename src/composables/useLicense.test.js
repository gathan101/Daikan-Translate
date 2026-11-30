import { describe, it, expect, beforeEach } from 'vitest'
import { addMonths, createLicense, checkLicense, isValidFormat } from './useLicense.js'
import { calcTotal } from '../services/payment.js'
import { plans } from '../data/plans.js'

beforeEach(() => {
  const store = {}
  globalThis.localStorage = {
    getItem: (k) => store[k] ?? null,
    setItem: (k, v) => (store[k] = v),
  }
})

describe('license', () => {
  it('addMonths clamps end of month', () => {
    expect(addMonths(new Date(2026, 0, 31), 1).getDate()).toBe(28)
    expect(addMonths(new Date(2026, 10, 30), 3).getMonth()).toBe(1)
  })

  it('creates and checks a license through its lifecycle', () => {
    const now = new Date(2026, 10, 30)
    const lic = createLicense({ plan: plans['pro-3'], name: 'A', email: 'a@b.c', now })
    expect(isValidFormat(lic.key)).toBe(true)
    expect(checkLicense(lic.key.toLowerCase(), now).status).toBe('active')
    expect(checkLicense(lic.key, new Date(2027, 2, 1)).status).toBe('expired')
    expect(checkLicense('DAIKAN-AAAA-BBBB-CCCC', now).status).toBe('unknown')
    expect(checkLicense('asal', now).status).toBe('invalid')
  })

  it('applies promo codes', () => {
    expect(calcTotal(plans['pro-1']).total).toBe(20000)
    expect(calcTotal(plans['pro-1'], ' demo10 ').total).toBe(18000)
    expect(calcTotal(plans['pro-3'], 'NOPE').total).toBe(55000)
  })
})
