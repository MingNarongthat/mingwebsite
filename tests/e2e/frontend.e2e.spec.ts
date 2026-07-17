import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('renders the home page', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveTitle(/Ming Narongthat/)
    await expect(page.locator('h1').first()).toHaveText('Ming Narongthat')
  })

  test('scaffolded routes respond', async ({ page }) => {
    for (const path of ['/work', '/research', '/credentials', '/blog', '/contact']) {
      const response = await page.goto(`http://localhost:3000${path}`)
      expect(response?.status(), `${path} should return 200`).toBe(200)
    }
  })

  test('healthcheck reports the database is reachable', async ({ request }) => {
    const response = await request.get('http://localhost:3000/api/health')

    expect(response.status()).toBe(200)
    expect(await response.json()).toMatchObject({ status: 'ok', db: 'up' })
  })

  test('robots.txt keeps the admin panel out of the index', async ({ request }) => {
    const body = await (await request.get('http://localhost:3000/robots.txt')).text()

    expect(body).toContain('Disallow: /admin')
  })
})
