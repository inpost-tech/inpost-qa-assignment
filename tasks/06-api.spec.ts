import { test, expect } from '@playwright/test'

/**
 * TASK 06 — API testing
 *
 * Base URL:      http://localhost:3000
 * Auth token:    test-token-inpost-2026   (required for POST / PATCH / DELETE by id)
 * Cleanup route: DELETE /api/parcels      (no auth, resets all data)
 *
 * Documentation is available on the /challenges/api-testing page.
 * Read it carefully before writing tests — the GET response examples are incomplete.
 * Call the API yourself to discover the full response shape.
 *
 * Required scenarios to cover:
 *
 *  Authentication
 *    [ ] POST without token → 401
 *
 *  Creating a parcel (POST /api/parcels)
 *    [ ] Valid HOME parcel (with address) → 201, returns id and trackingNumber
 *    [ ] Valid LOCKER parcel (with lockerCode) → 201
 *    [ ] HOME parcel without address → 400
 *    [ ] LOCKER parcel without lockerCode → 400
 *    [ ] recipientEmail without "@" → 400
 *    [ ] recipientEmail with "@" but no TLD (e.g. "test@gmail") → what do you expect?
 *
 *  Reading parcels
 *    [ ] GET /api/parcels returns list (assert on specific fields, not just status 200)
 *    [ ] GET /api/parcels/:id returns correct parcel
 *    [ ] GET /api/parcels/:id after DELETE → 404
 *
 *  Updating a parcel (PATCH /api/parcels/:id)
 *    [ ] Switch deliveryType from LOCKER to HOME without providing address → 400
 *    [ ] Update notes on an existing parcel → 200, notes field changed, other fields unchanged
 *
 *  Status transitions (PATCH /api/parcels/:id/status)
 *    [ ] CREATED → IN_TRANSIT → 200
 *    [ ] CREATED → DELIVERED (invalid transition) → 400
 *    [ ] Transition on a terminal parcel (DELIVERED or FAILED) → 409
 *
 *  Deleting a parcel
 *    [ ] DELETE /api/parcels/:id → 204
 *
 * Tips:
 *  - Use beforeEach with DELETE /api/parcels to start each test with a clean store.
 *  - Store the token in process.env or a shared constant — never hardcode inline.
 *  - After POST, use the returned id in all subsequent steps (never hardcode an id).
 */

const TOKEN = process.env.API_TOKEN ?? 'test-token-inpost-2026'

test.describe('Parcel API', () => {
  test.beforeEach(async ({ request }) => {
    await request.delete('/api/parcels')
  })

  // TODO: write your tests here
})
