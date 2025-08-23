import { test, expect, Page } from '@playwright/test'

test.describe('Frontend', () => {
  let page: Page

  test.beforeAll(async ({ browser }, testInfo) => {
    const context = await browser.newContext()
    page = await context.newPage()
  })

  test('can go on homepage', async ({ page }) => {
    await page.goto('https://www.evaluarparavisibilizarlacorrupcion.org/')

    await expect(page).toHaveTitle(/Evaluar para visibilizar la corrupción/)

    const heading = page.locator('h1').first()

    await expect(heading).toHaveText('Evaluar para visibilizar la corrupción')
  })
})
