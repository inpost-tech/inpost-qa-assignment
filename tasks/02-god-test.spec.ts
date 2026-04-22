import { test, expect } from '@playwright/test'

/**
 * TASK 02 — Refactor the god test
 *
 * The test below works, but it is written poorly.
 * Your job is to refactor it — without changing what is being tested.
 *
 * Problems to fix:
 *  - One giant test does create → update → status change → delete. Split into independent tests.
 *  - The token is hardcoded inline. Extract it to a shared fixture or helper.
 *  - There is no cleanup — if the test fails halfway, leftover data affects the next run.
 *    Add beforeEach / afterAll that resets state via DELETE /api/parcels.
 *  - baseURL is hardcoded. Use the one from playwright.config.ts instead.
 */

const TOKEN = 'test-token-inpost-2026'
const BASE = 'http://localhost:3000'

test('parcel lifecycle', async ({ request }) => {
  const create = await request.post(`${BASE}/api/parcels`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
    data: {
      recipientName: 'Jan Kowalski',
      recipientEmail: 'jan@example.com',
      size: 'A',
      deliveryType: 'LOCKER',
      lockerCode: 'KRK001',
    },
  })
  expect(create.status()).toBe(201)
  const parcel = await create.json()

  const update = await request.patch(`${BASE}/api/parcels/${parcel.id}`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
    data: { notes: 'Leave at the door' },
  })
  expect(update.status()).toBe(200)

  const transit = await request.patch(`${BASE}/api/parcels/${parcel.id}/status`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
    data: { status: 'IN_TRANSIT' },
  })
  expect(transit.status()).toBe(200)

  const del = await request.delete(`${BASE}/api/parcels/${parcel.id}`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  })
  expect(del.status()).toBe(204)
})
