import type { Locator, Page } from '@playwright/test'

import type { Side } from '../../../src/side'

export class HomePage {
  readonly heading: Locator
  readonly needsJavaScript: Locator
  readonly themeHeading: Locator

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { level: 1 })
    this.needsJavaScript = page.getByText('This page needs JavaScript to work out this week’s side.')
    this.themeHeading = page.getByRole('heading', { level: 2 })
  }

  async background(): Promise<string> {
    return this.page.evaluate(() => getComputedStyle(document.body).backgroundColor)
  }

  async goto(at: Date) {
    await this.page.clock.install({ time: at })
    await this.open()
  }

  async leaveOpenFor(milliseconds: number) {
    await this.page.clock.runFor(milliseconds)
  }

  logo(school: string): Locator {
    return this.page.getByRole('img', { name: `${school} High School logo` })
  }

  async open() {
    await this.page.goto('/')
  }

  says(text: string): Locator {
    return this.page.getByText(text, { exact: true })
  }

  theme(name: string): Locator {
    return this.page.getByRole('heading', { level: 2, name })
  }

  week(side: Side, town: string): Locator {
    return this.page.getByRole('heading', {
      level: 1,
      name: `This week the dumpsters are on the ${side} side, ${town}`,
    })
  }
}
