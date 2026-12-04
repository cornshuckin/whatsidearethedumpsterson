import '@fontsource/bowlby-one'

import './style.css'
import { type Holiday, themeFor } from './holidays'
import { type Side, sideFor } from './side'

interface Theme {
  label: string
  pun: string
}

const plainNote = 'Flips every Monday.'
const recheckEvery = 60_000
const themes: Partial<Record<Holiday, Theme>> = {
  easter: { label: 'Easter week', pun: 'Hop to it.' },
  july4: { label: 'Fourth of July week', pun: 'Land of the free, home of the dumpsters.' },
  newyear: { label: 'New Year week', pun: 'New year. Same dumpsters.' },
}
const towns: Record<Side, string> = { EAST: 'Grayson', WEST: 'Olive Hill' }

function showThisWeek() {
  const now = new Date()
  const side = sideFor(now)
  const holiday = themeFor(now)
  const theme = holiday ? themes[holiday] : undefined
  const look = theme && holiday ? holiday : 'plain'

  const root = document.documentElement
  root.dataset.theme = look
  root.dataset.week = side

  const texts: [string, string][] = [
    ['[data-label]', theme?.label ?? ''],
    ['[data-note]', theme?.pun ?? plainNote],
    ['[data-side]', side],
    ['[data-town]', towns[side]],
  ]
  for (const [selector, text] of texts) {
    const element = document.querySelector(selector)
    if (element) element.textContent = text
  }

  document.querySelector<HTMLElement>('[data-label]')?.toggleAttribute('hidden', !theme)
  for (const glyph of document.querySelectorAll<SVGGElement>('[data-glyph]')) {
    glyph.style.display = glyph.dataset.glyph === look ? '' : 'none'
  }
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', getComputedStyle(root).getPropertyValue('--background').trim())
}

showThisWeek()
setInterval(showThisWeek, recheckEvery)
