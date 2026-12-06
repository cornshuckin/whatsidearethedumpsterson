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

  meta(property: string): Locator {
    return this.page.locator(`head meta[property="${property}"], head meta[name="${property}"]`)
  }

  async open() {
    await this.page.goto('/')
  }

  says(text: string): Locator {
    return this.page.getByText(text, { exact: true })
  }

  async shareImage(): Promise<{ contentType: string; height: number; width: number }> {
    const url = await this.meta('og:image').getAttribute('content')
    const response = await this.page.request.get(new URL(url ?? '').pathname)
    const png = await response.body()
    return {
      contentType: response.headers()['content-type'] ?? '',
      height: png.readUInt32BE(20),
      width: png.readUInt32BE(16),
    }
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
