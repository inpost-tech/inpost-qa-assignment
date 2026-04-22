import { test, expect } from '@playwright/test'

/**
 * TASK 04 — Async wait
 *
 * The tracking system on /challenges/async initialises before it accepts requests.
 * Write a test that:
 *  1. Opens the page.
 *  2. Waits until the system is truly ready.
 *  3. Submits a valid parcel number (any non-empty string works, e.g. "UK123456789GB").
 *  4. Asserts that the tracking result is shown ([data-testid="tracking-result"]).
 *
 * The test must be stable across multiple runs — no waitForTimeout.
 *
 * Tip: there are two signals that the system is "ready". One of them is a trap.
 *      Think about which one guarantees the backend is actually ready.
 */

test('parcel tracking returns a result after system is ready', async ({ page }) => {
  // TODO
})
