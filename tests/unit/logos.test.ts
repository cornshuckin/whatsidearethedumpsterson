import { statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const maxBytes = 100 * 1024

describe('school logos', () => {
  it.each(['east-carter.webp', 'west-carter.webp'])('keeps %s under 100 KB', (file) => {
    expect(statSync(new URL(`../../src/assets/${file}`, import.meta.url)).size).toBeLessThan(maxBytes)
  })
})
