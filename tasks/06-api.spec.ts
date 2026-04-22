import { test, expect } from '@playwright/test'

/**
 * TASK 06 — API testing
 *
 * Documentation: http://localhost:3000/challenges/api-testing
 * Auth token: test-token-inpost-2026
 */

const TOKEN = process.env.API_TOKEN ?? 'test-token-inpost-2026'

// ---------------------------------------------------------------------------
// Version A — Recruitment
// Test the POST /api/parcels endpoint.
// ---------------------------------------------------------------------------

test.describe('POST /api/parcels', () => {
  test.beforeEach(async ({ request }) => {
    await request.delete('/api/parcels')
  })

  // TODO
})

// ---------------------------------------------------------------------------
// Version B — Internship
// Test the full update flow: create a parcel, update it with PATCH, verify
// the changes with GET, run status transitions, and clean up after yourself.
// ---------------------------------------------------------------------------

test.describe('PATCH /api/parcels', () => {
  test.beforeEach(async ({ request }) => {
    await request.delete('/api/parcels')
  })

  // TODO
})
