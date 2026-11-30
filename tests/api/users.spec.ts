import { test, expect } from '../fixtures';
import { authHeader, registerAndLogin } from '../fixtures/api';

test('TC_API_35 admin can list users', async ({ request, tokens }) => {
  const res = await request.get('/api/users', { headers: authHeader(tokens.admin) });
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.users.length).toBeGreaterThan(0);
  expect(body.total).toBeGreaterThanOrEqual(10);
});

test('TC_API_36 employer cannot list users (403)', async ({ request, tokens }) => {
  const res = await request.get('/api/users', { headers: authHeader(tokens.employer) });
  expect(res.status()).toBe(403);
});

test('TC_API_38 admin deactivates a user and that user cannot log in', async ({ request, tokens }) => {
  const { user, id } = await registerAndLogin(request, 'jobseeker');
  const res = await request.put(`/api/users/${id}/status`, {
    data: { is_active: false },
    headers: authHeader(tokens.admin),
  });
  expect(res.status()).toBe(200);
  const login = await request.post('/api/auth/login', { data: { email: user.email, password: user.password } });
  expect(login.status()).toBe(403);
});
