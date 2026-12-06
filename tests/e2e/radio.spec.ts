import { expect, test } from '@playwright/test'

import { checkNotice } from '../../src/radio-notice'

test('the radio site names the side the page computes this week', async ({ request }) => {
  const response = await request.get('https://wgohwugo.com/')
  expect(response.ok()).toBe(true)
  expect(checkNotice(await response.text(), new Date())).toMatchObject({ status: 'agrees' })
})
