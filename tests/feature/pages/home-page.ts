import type { Locator, Page } from '@playwright/test'

import type { Side } from '../../../src/side'

export class HomePage {
  readonly closed: Locator
  readonly heading: Locator
  readonly needsJavaScript: Locator
  readonly themeHeading: Locator
  private readonly logoDownloads: string[] = []

  constructor(private readonly page: Page) {
    page.on('request', (request) => {
      const logo = /\/assets\/(east|west)-carter-[\w-]+\.webp$/.exec(request.url())
      if (logo?.[1]) this.logoDownloads.push(logo[1])
    })
    this.closed = page.getByRole('heading', { level: 1, name: 'This week the dumpsters are CLOSED' })
    this.heading = page.getByRole('heading', { level: 1 })
    this.needsJavaScript = page.getByText('This page needs JavaScript to work out this week’s side.')
    this.themeHeading = page.getByRole('heading', { level: 2 })
  }

  async background(): Promise<string> {
    return this.page.evaluate(() => getComputedStyle(document.body).backgroundColor)
  }

  async downloadedLogos(): Promise<string[]> {
    await this.page.waitForLoadState('networkidle')
    return [...this.logoDownloads].sort()
  }

  async goto(at: Date) {
    await this.page.clock.install({ time: at })
    await this.open()
  }

  async image(path: string): Promise<{ contentType: string; height: number; width: number }> {
    const response = await this.page.request.get(new URL(path, this.page.url()).pathname)
    const body = await response.body()
    const png = body.subarray(1, 4).toString() === 'PNG'
    return {
      contentType: response.headers()['content-type'] ?? '',
      height: png ? body.readUInt32BE(20) : 0,
      width: png ? body.readUInt32BE(16) : 0,
    }
  }

  async leaveOpenFor(milliseconds: number) {
    await this.page.clock.runFor(milliseconds)
  }

  link(rel: string): Locator {
    return this.page.locator(`head link[rel="${rel}"]`)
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
