import { test, expect } from '@playwright/test'

/**
 * TASK 01 — Login (Warmup)
 *
 * Credentials:
 *   email:    user@example.com
 *   password: password12345
 *
 * TODO:
 *  1. Write a test that logs in with valid credentials and verifies
 *     the user lands on /profile and is shown as logged in.
 *  2. Write a test that tries to log in with invalid credentials
 *     and verifies an error message is shown.
 */

test.describe('Login', () => {
  test('successful login redirects to profile', async ({ page }) => {
    // TODO
  })

  test('invalid credentials show error message', async ({ page }) => {
    // TODO
  })
})
