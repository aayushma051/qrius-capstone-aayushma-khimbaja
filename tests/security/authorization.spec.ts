import { test, expect } from '../fixtures';
import { authHeader } from '../fixtures/api';
import { ACCOUNTS } from '../fixtures/data';
import { injectSession } from '../fixtures/session';

test('TC_SEC_21 employer cannot change the status of another employer\'s application', async ({ request, tokens }) => {
  // Application 6 belongs to job 4 (Cotiviti, owned by Bikash). The employer token is Sita.
  const res = await request.put('/api/applications/6', {
    data: { status: 'hired' },
    headers: authHeader(tokens.employer),
  });
  expect(res.status()).toBe(403);
});

test('TC_SEC_22 editing the role in localStorage does not expose admin data', async ({
  request, page, homePage, dashboardPage,
}) => {
  const login = await (await request.post('/api/auth/login', { data: ACCOUNTS.jobseeker })).json();
  await injectSession(page, { user: { ...login.user, role: 'admin' }, token: login.token });
  await homePage.open();
  await dashboardPage.openFromNav();
  await expect(dashboardPage.loadError).toBeVisible();
  await expect(dashboardPage.usersCard).toHaveCount(0);
});