// safe-access/src/safeObjectAccess.test.ts

import { describe, it, expect } from 'vitest'
import { safeObjectAccess } from './safeObjectAccess'

describe('safeObjectAccess', () => {
  it('returns the value for a present key', () => {
    const record = { a: 1, b: 2 }
    expect(safeObjectAccess(record, 'a')).toBe(1)
  })

  it('works with symbol keys', () => {
    const sym = Symbol('key')
    const record: Record<typeof sym, string> = { [sym]: 'value' }
    expect(safeObjectAccess(record, sym)).toBe('value')
  })

  it('throws RangeError when the key is missing', () => {
    const record = { a: 1 }
    expect(() => safeObjectAccess(record, 'b' as 'a')).toThrow(RangeError)
    expect(() => safeObjectAccess(record, 'b' as 'a')).toThrow('missing key: b')
  })

  it('throws when the key is present but the value is undefined', () => {
    const sym = Symbol('key')
    const record: Record<typeof sym, number | undefined> = { [sym]: undefined }
    expect(() => safeObjectAccess(record, sym)).toThrow(RangeError)
  })
})
