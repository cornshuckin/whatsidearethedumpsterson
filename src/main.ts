import '@fontsource/bowlby-one'

import './style.css'
import { closureFor } from './closures'
import { type Holiday, themeFor } from './holidays'
import { hoursFor } from './hours'
import { quipFor } from './quips'
import { type Side, sideFor } from './side'

interface Theme {
  label: string
  pun: string
}

const recheckEvery = 60_000
const themes: Record<Holiday, Theme> = {
  christmas: { label: 'Christmas week', pun: 'All that wrapping paper has to go somewhere.' },
  easter: { label: 'Easter week', pun: 'Hop to it.' },
  fathers: { label: 'Father’s Day week', pun: 'Dad already knew which side.' },
  halloween: { label: 'Halloween week', pun: 'Something smells spooky.' },
  july4: { label: 'Fourth of July week', pun: 'Land of the free, home of the dumpsters.' },
  labor: { label: 'Labor Day week', pun: 'Thank a sanitation worker.' },
  memorial: { label: 'Memorial Day week', pun: 'Remember and honor.' },
  mlk: { label: 'MLK Day week', pun: 'A day on, not a day off.' },
  mothers: { label: 'Mother’s Day week', pun: 'Take it out before Mom asks.' },
  newyear: { label: 'New Year week', pun: 'New year. Same dumpsters.' },
  presidents: { label: 'Presidents’ Day week', pun: 'Executive order: take out the trash.' },
  stpatricks: { label: 'St Patrick’s week', pun: 'Feeling lucky? Check the side first.' },
  thanksgiving: { label: 'Thanksgiving week', pun: 'Gobble, gobble, haul.' },
  valentines: { label: 'Valentine’s week', pun: 'Love is taking out the trash.' },
  veterans: { label: 'Veterans Day week', pun: 'Thank you for your service.' },
}
const towns: Record<Side, string> = { EAST: 'Grayson', WEST: 'Olive Hill' }

function showThisWeek() {
  const now = new Date()
  const closure = closureFor(now)
  const side = sideFor(now)
  const holiday = themeFor(now)
  const theme = holiday ? themes[holiday] : undefined

  const root = document.documentElement
  root.dataset.theme = holiday ?? 'plain'
  root.dataset.week = closure ? 'CLOSED' : side

  const texts: [string, string][] = [
    ['#lead', closure ? 'This week the dumpsters are' : 'This week the dumpsters are on the'],
    ['[data-hours]', closure ? `Closed this week for ${closure}.` : hoursFor(now)],
    ['[data-label]', theme?.label ?? ''],
    ['[data-note]', theme?.pun ?? quipFor(now)],
    ['[data-side]', closure ? 'CLOSED' : side],
    ['[data-town]', towns[side]],
  ]
  for (const [selector, text] of texts) {
    const element = document.querySelector(selector)
    if (element) element.textContent = text
  }

  document.querySelector('h1')?.setAttribute('aria-labelledby', closure ? 'lead side' : 'lead side town')
  document.querySelector<HTMLElement>('[data-label]')?.toggleAttribute('hidden', !theme)
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', getComputedStyle(root).getPropertyValue('--background').trim())
}

showThisWeek()
setInterval(showThisWeek, recheckEvery)
