import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('renders the home page', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveTitle(/Ming Narongthat/)
    await expect(page.locator('h1').first()).toHaveText('Ming Narongthat')
  })

  test('public routes respond', async ({ page }) => {
    for (const path of ['/work', '/research', '/credentials', '/blog', '/contact']) {
      const response = await page.goto(`http://localhost:3000${path}`)
      expect(response?.status(), `${path} should return 200`).toBe(200)
    }
  })

  test('a blog post renders its block body', async ({ page }) => {
    await page.goto('http://localhost:3000/blog')
    // The seeded post links from the index; open the first card.
    const firstPost = page.locator('a[href^="/blog/"]').first()
    await firstPost.click()
    await expect(page.locator('article h1')).toBeVisible()
    // The seeded body contains a quote block.
    await expect(page.getByText('Content is a product, not an afterthought.')).toBeVisible()
  })

  test('contact form validates and submits', async ({ page }) => {
    await page.goto('http://localhost:3000/contact')
    // Submitting empty shows validation errors, not a success state.
    await page.getByRole('button', { name: /send message/i }).click()
    await expect(page.getByText(/please enter your name/i)).toBeVisible()

    await page.getByLabel('Name').fill('E2E Tester')
    await page.getByLabel('Email').fill('e2e@example.com')
    await page.getByLabel('Message').fill('This is an end-to-end test message.')
    await page.getByRole('button', { name: /send message/i }).click()
    await expect(page.getByText(/on its way/i)).toBeVisible()
  })

  test('sitemap lists published content', async ({ request }) => {
    const body = await (await request.get('http://localhost:3000/sitemap.xml')).text()
    expect(body).toContain('/blog/')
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
