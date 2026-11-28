import { test, expect } from '../fixtures';
import { ACCOUNTS } from '../fixtures/data';

async function timed(fn: () => Promise<unknown>): Promise<number> {
  const start = Date.now();
  await fn();
  return Date.now() - start;
}

test('TC_PERF_01 job listing responds in under 500 ms', async ({ request }) => {
  await request.get('/api/jobs'); // warm-up
  const ms = await timed(() => request.get('/api/jobs?page=1&limit=10'));
  expect(ms).toBeLessThan(500);
});

test('TC_PERF_02 stats endpoint responds in under 300 ms', async ({ request }) => {
  await request.get('/api/stats'); // warm-up
  const ms = await timed(() => request.get('/api/stats'));
  expect(ms).toBeLessThan(300);
});

test('TC_PERF_03 login responds in under 1000 ms', async ({ request }) => {
  const ms = await timed(() => request.post('/api/auth/login', { data: ACCOUNTS.jobseeker }));
  expect(ms).toBeLessThan(1000);
});