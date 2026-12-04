import type { Locator, Page } from '@playwright/test'

export class HomePage {
  readonly title: Locator

  constructor(private readonly page: Page) {
    this.title = page.getByRole('heading', { level: 1, name: 'What side are the dumpsters on?' })
  }

  async goto() {
    await this.page.goto('/')
  }
}
