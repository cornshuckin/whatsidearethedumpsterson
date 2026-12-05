import { weekNumber } from './side'

export const quips = [
  'Bag it, tag it, drop it off.',
  'Your trunk called. It wants its space back.',
  'Clean garage, clear conscience.',
  'One person’s junk is still junk.',
  'The garage has been waiting for this.',
  'Bring the bags, leave the regrets.',
  'Toss it like it’s hot.',
  'Make the dump run before the dump run makes you.',
  'Your basement deserves better.',
  'Don’t let it pile up. Unless it’s pancakes.',
  'Spring cleaning, any season.',
  'If it’s been in the truck bed all week, it’s time.',
  'Lighten the load, brighten the road.',
  'The trash won’t take itself out. Sadly.',
  'Declutter like nobody’s watching.',
  'Fewer bags, more room for snacks.',
  'A tidy county is a happy county.',
  'Load up, roll out.',
  'Haul now, relax later.',
  'That broken chair has had a good run.',
  'Your neighbors will thank you. Probably quietly.',
  'Empty truck, full heart.',
  'Somebody’s gotta take it out. Today it’s you.',
  'It’s not hoarding if you bring it here.',
  'Good things come to those who haul.',
  'Make room for the good stuff.',
  'Out with the old. That’s it. That’s the plan.',
  'Your shed can finally breathe.',
  'Less stuff, more Carter County.',
  'Trash talk is welcome here. Literally.',
] as const

export function quipFor(instant: Date): string {
  const week = weekNumber(instant)
  return quips[((week % quips.length) + quips.length) % quips.length] ?? quips[0]
}
