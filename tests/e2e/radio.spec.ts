import { expect, test } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'

import { checkNotice, needsAttention, noticeExcerpt, proposedAnchor } from '../../src/radio-notice'

test('the radio site’s notice needs no attention this week', async ({ request }) => {
  const response = await request.get('https://wgohwugo.com/')
  expect(response.ok()).toBe(true)
  const html = await response.text()
  mkdirSync('test-results', { recursive: true })
  writeFileSync('test-results/radio-notice.txt', noticeExcerpt(html))
  const now = new Date()
  const check = checkNotice(html, now)
  const anchor = proposedAnchor(check, now)
  if (anchor) writeFileSync('test-results/anchor.json', JSON.stringify(anchor))
  expect(needsAttention(check, now), JSON.stringify(check)).toBe(false)
})
