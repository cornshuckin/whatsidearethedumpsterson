import { describe, expect, it } from 'vitest'

import { anchorWeek } from '../../src/anchor'
import { anchorWeek as testAnchor } from '../anchor'

describe('anchorWeek', () => {
  it('is the test anchor in unit tests, so moving the live anchor changes no test', () => {
    expect(anchorWeek).toBe(testAnchor)
  })
})
