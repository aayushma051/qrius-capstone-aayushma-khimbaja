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

test('TC_API_37 listing users without a token returns 401', async ({ request }) => {
  const res = await request.get('/api/users');
  expect(res.status()).toBe(401);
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

test('TC_API_39 non-boolean is_active returns 400', async ({ request, tokens }) => {
  const res = await request.put('/api/users/6/status', {
    data: { is_active: 'yes' },
    headers: authHeader(tokens.admin),
  });
  expect(res.status()).toBe(400);
});

test('TC_API_40 status update for an unknown user returns 404', async ({ request, tokens }) => {
  const res = await request.put('/api/users/999999/status', {
    data: { is_active: true },
    headers: authHeader(tokens.admin),
  });
  expect(res.status()).toBe(404);
});

test('TC_API_41 public stats return numeric counts', async ({ request }) => {
  const res = await request.get('/api/stats');
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(typeof body.open_jobs).toBe('number');
  expect(typeof body.registered_jobseekers).toBe('number');
});