import { test, expect } from '../fixtures';
import { registerUser } from '../fixtures/api';
import { newUser, ACCOUNTS } from '../fixtures/data';

test('TC_API_01 register a new jobseeker returns 201 and a token', async ({ request }) => {
  const res = await registerUser(request, newUser('jobseeker'));
  expect(res.status()).toBe(201);
  const body = await res.json();
  expect(body.token).toBeTruthy();
  expect(body.user.role).toBe('jobseeker');
});

test('TC_API_02 register with a duplicate email returns 409', async ({ request }) => {
  const user = newUser('jobseeker');
  await registerUser(request, user);
  const res = await registerUser(request, user);
  expect(res.status()).toBe(409);
});

test('TC_API_03 register with missing fields returns 400', async ({ request }) => {
  const res = await request.post('/api/auth/register', { data: { email: 'x@example.com' } });
  expect(res.status()).toBe(400);
});

test('TC_API_05 login with valid credentials returns a token', async ({ request }) => {
  const res = await request.post('/api/auth/login', { data: ACCOUNTS.jobseeker });
  expect(res.status()).toBe(200);
  expect((await res.json()).token).toBeTruthy();
});

test('TC_API_06 login with a wrong password returns 401', async ({ request }) => {
  const res = await request.post('/api/auth/login', {
    data: { email: ACCOUNTS.jobseeker.email, password: 'WrongPass1!' },
  });
  expect(res.status()).toBe(401);
});

test('TC_API_07 GET /auth/me without a token returns 401', async ({ request }) => {
  const res = await request.get('/api/auth/me');
  expect(res.status()).toBe(401);
});
