import { test, expect } from '@playwright/test'

/**
 * TASK 05 — Visual regression
 *
 * The locker details page at /challenges/visual shows availability and a review count
 * that randomise on every load — which makes naive screenshot tests flaky.
 *
 * Your job:
 *  1. Intercept GET /api/locker with page.route() and return a fixed response
 *     so the page always renders the same state.
 *  2. Take a screenshot of [data-testid="locker-card"] (not the full page).
 *  3. Run `npx playwright test --update-snapshots` once to generate the baseline,
 *     then run normally to compare.
 *
 * Think about:
 *  - Which parts of the UI should you mask in the screenshot and why?
 *  - What availability states are worth covering? (NORMAL / LOW / VERY_LOW / FULL)
 */

test('locker card — NORMAL availability', async ({ page }) => {
  await page.route('/api/locker', async route => {
    // TODO: fulfil the route with a fixed response
    // Example shape: { availability: 'NORMAL', reviewCount: 2137 }
    await route.fulfill({
      json: {
        // TODO
      },
    })
  })

  await page.goto('/challenges/visual')
  await page.waitForLoadState('networkidle')

  const card = page.locator('[data-testid="locker-card"]')

  await expect(card).toMatchSnapshot('locker-normal.png', {
    mask: [
      // TODO: mask the element(s) that should be excluded from comparison
    ],
  })
})
