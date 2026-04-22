import { test, expect } from '@playwright/test'

/**
 * TASK 03 — Fix the broken tests
 *
 * There are 5 failing tests below (and one that is suspiciously green).
 * Find the bug in each and fix it. Do not change what the test is asserting —
 * only fix the broken part.
 *
 * Hint: one test passes without actually checking anything. Find it.
 */

// --- Test 1 ---
test('home page shows the correct hero heading', async ({ page }) => {
  await page.goto('/')
  // BUG: positional selector — breaks if page structure changes
  const heading = page.locator('section:nth-child(1) h1:nth-child(2)')
  await expect(heading).toBeVisible()
})

// --- Test 2 ---
test('newsletter success message appears after submit', async ({ page }) => {
  await page.goto('/')
  await page.fill('[data-testid="newsletter-input"]', 'test@example.com')
  await page.click('[data-testid="newsletter-submit"]')
  // BUG: hardcoded wait instead of waiting for the element
  await page.waitForTimeout(3000)
  await expect(page.locator('[data-testid="newsletter-success"]')).toBeVisible()
})

// --- Test 3 ---
test('GET /api/parcels/:id returns the created parcel', async ({ request }) => {
  // BUG: hardcoded ID from a previous run — will return 404 in a clean environment
  const res = await request.get('/api/parcels/abc-1234-hardcoded')
  expect(res.status()).toBe(200)
  const body = await res.json()
  expect(body).toHaveProperty('id')
})

// --- Test 4 ---
test('system status shows ready after initialising', async ({ page }) => {
  await page.goto('/challenges/async')
  const status = page.locator('[data-testid="system-ready"]')
  await status.waitFor()
  // BUG: wrong case — actual text is "System ready"
  await expect(status).toHaveText('system ready')
})

// --- Test 5 ---
test('profile page shows the user email', async ({ page }) => {
  await page.goto('/login')
  await page.fill('#email', 'user@example.com')
  await page.fill('#password', 'password12345')
  await page.click('[type="submit"]')
  await page.waitForURL('/profile')

  const emailEl = page.locator('[data-testid="user-email"]')
  // BUG: textContent() returns surrounding whitespace — strict equality fails
  const text = await emailEl.textContent()
  expect(text).toBe('user@example.com')
})

// --- Test 6 (bonus) ---
test('newsletter form submits without error', async ({ page }) => {
  await page.goto('/')
  await page.fill('[data-testid="newsletter-input"]', 'test@example.com')
  await page.click('[data-testid="newsletter-submit"]')
  // BUG: no assertion — this test always passes regardless of what happens
})
