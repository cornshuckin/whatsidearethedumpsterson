import { describe, expect, it } from 'vitest'

import { closureFor } from '../../src/closures'

describe('closureFor', () => {
  it('names the reason for every moment of a closed week, Eastern', () => {
    expect(closureFor(new Date('2026-12-21T00:00:00-05:00'))).toBe('Christmas')
    expect(closureFor(new Date('2026-12-23T12:00:00-05:00'))).toBe('Christmas')
    expect(closureFor(new Date('2026-12-27T23:59:59-05:00'))).toBe('Christmas')
  })

  it('names nothing for the weeks either side', () => {
    expect(closureFor(new Date('2026-12-20T23:59:59-05:00'))).toBeUndefined()
    expect(closureFor(new Date('2026-12-28T00:00:00-05:00'))).toBeUndefined()
  })
})
