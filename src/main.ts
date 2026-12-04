import '@fontsource/bowlby-one'

import './style.css'
import { type Side, sideFor } from './side'

const towns: Record<Side, string> = { EAST: 'Grayson', WEST: 'Olive Hill' }
const recheckEvery = 60_000

function showThisWeek() {
  const side = sideFor(new Date())
  document.documentElement.dataset.week = side
  const texts: [string, string][] = [
    ['[data-side]', side],
    ['[data-town]', towns[side]],
  ]
  for (const [selector, text] of texts) {
    const element = document.querySelector(selector)
    if (element) element.textContent = text
  }
}

showThisWeek()
setInterval(showThisWeek, recheckEvery)
