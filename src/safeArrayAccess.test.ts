// safe-access/src/safeArrayAccess.test.ts

import { describe, it, expect } from 'vitest'
import { safeArrayAccess } from './safeArrayAccess'

describe('safeArrayAccess', () => {
  it('returns the value at a valid index', () => {
    expect(safeArrayAccess([10, 20, 30], 0)).toBe(10)
    expect(safeArrayAccess([10, 20, 30], 2)).toBe(30)
  })

  it('works with array-like objects', () => {
    const arrayLike = { length: 2, 0: 'a', 1: 'b' }
    expect(safeArrayAccess(arrayLike, 1)).toBe('b')
  })

  it('throws RangeError when the index is out of bounds', () => {
    expect(() => safeArrayAccess([1, 2], 2)).toThrow(RangeError)
    expect(() => safeArrayAccess([1, 2], 2)).toThrow('index 2 out of bounds')
  })

  it('throws when the value at the index is undefined', () => {
    const sparse: Array<number | undefined> = []
    sparse[0] = undefined
    expect(() => safeArrayAccess(sparse, 0)).toThrow(RangeError)
  })
})
