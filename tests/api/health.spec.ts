import { test, expect } from '@playwright/test';

test('health endpoint is healthy', async ({ request }) => {
  const res = await request.get('/api/health');
  expect(res.status()).toBe(200);
  expect((await res.json()).status).toBe('healthy');
});