import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { holidaysIn } from '../../src/holidays'

const page = readFileSync(new URL('../../index.html', import.meta.url), 'utf8')
const styles = readFileSync(new URL('../../src/style.css', import.meta.url), 'utf8')

describe('every holiday', () => {
  it.each(Object.keys(holidaysIn(2027)))('has colours and an icon for %s', (holiday) => {
    expect(styles).toMatch(
      new RegExp(
        String.raw`html\[data-theme='${holiday}'\] \{[^}]*--background: #[0-9a-f]{6};[^}]*\[data-glyph='${holiday}'\] \{\s*display: inline;`,
      ),
    )
    expect(page).toContain(`<g data-glyph="${holiday}">`)
  })
})
