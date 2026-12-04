import type { Locator, Page } from '@playwright/test'

import type { Side } from '../../src/side'

export class HomePage {
  constructor(private readonly page: Page) {}

  async goto(at: Date) {
    await this.page.clock.setFixedTime(at)
    await this.page.goto('/')
  }

  week(side: Side, town: string): Locator {
    return this.page.getByRole('heading', {
      level: 1,
      name: `This week the dumpsters are on the ${side} side, ${town}`,
    })
  }
}
