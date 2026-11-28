import { test, expect } from '@playwright/test'

test('homepage loads correctly', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/Charan Katkam/i)
  await expect(page.getByRole('main')).toBeVisible()
})

test('projects section exists', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#projects')).toBeVisible()
})

test('insights page loads', async ({ page }) => {
  await page.goto('/insights')
  await expect(page).toHaveTitle(/Insights/i)
})

test('blog redirects to insights', async ({ page }) => {
  await page.goto('/blog')
  await expect(page).toHaveURL(/\/insights\/?$/)
})

test('homepage canonical is correct', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /^https:\/\/www\.charankatkam\.me\/?$/
  )
})

test('insights canonical is correct', async ({ page }) => {
  await page.goto('/insights')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://www.charankatkam.me/insights'
  )
})

test('robots references the correct sitemap', async ({ request }) => {
  const response = await request.get('/robots.txt')
  expect(response.ok()).toBeTruthy()
  expect(await response.text()).toContain('https://www.charankatkam.me/sitemap.xml')
})

test('sitemap is accessible', async ({ request }) => {
  const response = await request.get('/sitemap.xml')
  expect(response.ok()).toBeTruthy()
  expect(await response.text()).toContain('https://www.charankatkam.me/insights')
})
