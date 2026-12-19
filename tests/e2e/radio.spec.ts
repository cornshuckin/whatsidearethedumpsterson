import { expect, test } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'

import { checkNotice, noticeExcerpt } from '../../src/radio-notice'

test('the radio site names the side the page computes this week', async ({ request }) => {
  const response = await request.get('https://wgohwugo.com/')
  expect(response.ok()).toBe(true)
  const html = await response.text()
  mkdirSync('test-results', { recursive: true })
  writeFileSync('test-results/radio-notice.txt', noticeExcerpt(html))
  expect(checkNotice(html, new Date())).toMatchObject({ status: 'agrees' })
})
