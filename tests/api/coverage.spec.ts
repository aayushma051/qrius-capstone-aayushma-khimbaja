import { test, expect } from '../fixtures';
import { authHeader, registerAndLogin } from '../fixtures/api';
import { PASSWORD, SEED_ACCOUNTS } from '../fixtures/data';

test('TC_API_43 all 10 seed accounts can log in with the expected role', async ({ request }) => {
  for (const account of SEED_ACCOUNTS) {
    const res = await request.post('/api/auth/login', { data: { email: account.email, password: PASSWORD } });
    expect(res.status(), account.email).toBe(200);
    expect((await res.json()).user.role, account.email).toBe(account.role);
  }
});

// BUG-26: the count query breaks when there are no rows. EXPECTED TO FAIL.
test('TC_API_49 users with no applications get 200 from the applications list', async ({ request }) => {
  for (const role of ['employer', 'jobseeker'] as const) {
    const { token } = await registerAndLogin(request, role);
    const res = await request.get('/api/applications', { headers: authHeader(token) });
    expect(res.status(), role).toBe(200);
  }
});
