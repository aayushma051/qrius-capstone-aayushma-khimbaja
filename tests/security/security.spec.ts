import { test, expect } from '../fixtures';
import { authHeader, createJob, getMe, registerAndLogin, registerUser } from '../fixtures/api';
import { ACCOUNTS, newJob, newUser } from '../fixtures/data';
import { DEFAULT_SECRET, signJwt } from '../fixtures/jwt';

// ---------- Password and input validation (BUGS) ----------
test('TC_SEC_01 weak password "123456" should be rejected', async ({ request }) => {
  const res = await registerUser(request, newUser('jobseeker', { password: '123456' }));
  expect(res.status()).toBe(400); // BUG-01: only length is checked
});

test('TC_SEC_02 weak password "password" should be rejected', async ({ request }) => {
  const res = await registerUser(request, newUser('jobseeker', { password: 'password' }));
  expect(res.status()).toBe(400); // BUG-01
});

test('TC_SEC_03 invalid email format should be rejected', async ({ request }) => {
  const res = await registerUser(request, newUser('jobseeker', { email: 'not-an-email' }));
  expect(res.status()).toBe(400); // BUG-02: no email format validation
});


test('TC_SEC_05 malformed token is rejected', async ({ request }) => {
  const res = await request.get('/api/auth/me', { headers: authHeader('not.a.jwt') });
  expect([401, 403]).toContain(res.status());
});

test('TC_SEC_06 expired token is rejected', async ({ request }) => {
  const token = signJwt({ id: 1, email: ACCOUNTS.admin.email, role: 'admin' }, DEFAULT_SECRET, -3600);
  const res = await request.get('/api/auth/me', { headers: authHeader(token) });
  expect([401, 403]).toContain(res.status());
});

test('TC_SEC_07 token signed with the wrong secret is rejected', async ({ request }) => {
  const token = signJwt({ id: 1, email: ACCOUNTS.admin.email, role: 'admin' }, 'some-other-secret', 3600);
  const res = await request.get('/api/users', { headers: authHeader(token) });
  expect([401, 403]).toContain(res.status());
});

test('TC_SEC_08 admin token forged with the hardcoded default secret should be rejected', async ({ request }) => {
  // BUG-03: server falls back to a hardcoded secret that is visible in the source code
  const token = signJwt({ id: 1, email: ACCOUNTS.admin.email, role: 'admin' }, DEFAULT_SECRET, 3600);
  const res = await request.get('/api/users', { headers: authHeader(token) });
  expect([401, 403]).toContain(res.status());
});

test('TC_SEC_09 deactivated user\'s existing token should stop working', async ({ request, tokens }) => {
  // BUG-04: authenticateToken never checks is_active
  const { token, id } = await registerAndLogin(request, 'jobseeker');
  await request.put(`/api/users/${id}/status`, { data: { is_active: false }, headers: authHeader(tokens.admin) });
  const res = await request.get('/api/auth/me', { headers: authHeader(token) });
  expect([401, 403]).toContain(res.status());
});

test('TC_SEC_10 login does not return the password hash', async ({ request }) => {
  const res = await request.post('/api/auth/login', { data: ACCOUNTS.jobseeker });
  const text = await res.text();
  expect(text).not.toContain('$2b$');
  expect(text).not.toContain('"password"');
});

test('TC_SEC_11 login endpoint should rate-limit repeated failures', async ({ request }) => {
  // BUG-05: no rate limiting or lockout on login
  const statuses: number[] = [];
  for (let i = 0; i < 15; i++) {
    const res = await request.post('/api/auth/login', {
      data: { email: ACCOUNTS.jobseeker.email, password: `Wrong${i}!` },
    });
    statuses.push(res.status());
  }
  expect(statuses).toContain(429);
});

//  Authorization 

test('TC_SEC_13 non-admin cannot call the test reset endpoint (403)', async ({ request, tokens }) => {
  const res = await request.post('/api/test/reset', { headers: authHeader(tokens.employer) });
  expect(res.status()).toBe(403);
});

test('TC_SEC_14 employer cannot create a job as another employer', async ({ request, tokens }) => {
  // BUG-06: server trusts employer_id from the request body
  const me = await getMe(request, tokens.employer);
  const res = await createJob(request, tokens.employer, newJob({ employer_id: 3 }));
  if (res.status() === 201) {
    expect((await res.json()).job.employer_id).toBe(me.id);
  } else {
    expect([400, 403]).toContain(res.status());
  }
});

test('TC_SEC_15 draft jobs should not be publicly visible', async ({ request }) => {
  // BUG-07: GET /api/jobs?status=draft works with no authentication
  const res = await request.get('/api/jobs', { params: { status: 'draft' } });
  const exposed = res.status() === 200 && (await res.json()).jobs.length > 0;
  expect(exposed).toBe(false);
});

// ---------- Injection and XSS ----------
test('TC_SEC_16 SQL injection in job search is handled safely', async ({ request }) => {
  const res = await request.get('/api/jobs', { params: { search: "' OR '1'='1" } });
  expect(res.status()).toBe(200);
  expect(Array.isArray((await res.json()).jobs)).toBe(true);
});

test('TC_SEC_17 SQL injection on the unsafe search endpoint does not break the database', async ({ request }) => {
  const res = await request.get('/api/jobs/search/unsafe', { params: { q: "'; DROP TABLE jobs; --" } });
  expect(res.status()).toBe(200);
  const check = await request.get('/api/jobs');
  expect(check.status()).toBe(200);
  expect((await check.json()).total).toBeGreaterThan(0);
});

test('TC_SEC_18 script tags in a name should be sanitised or rejected', async ({ request }) => {
  // BUG-08: user input is stored unsanitised (stored XSS risk)
  const payload = '<script>alert(1)</script>';
  const res = await registerUser(request, newUser('jobseeker', { full_name: payload }));
  if (res.status() === 201) {
    expect((await res.json()).user.full_name).not.toContain('<script>');
  } else {
    expect(res.status()).toBe(400);
  }
});

// ---------- Input validation and errors ----------
test('TC_SEC_19 invalid job_type should return 400, not 500', async ({ request, tokens }) => {
  // BUG-09: DB CHECK constraint error surfaces as 500
  const res = await createJob(request, tokens.employer, newJob({ job_type: 'not-a-type' }));
  expect(res.status()).toBe(400);
});

test('TC_SEC_20 negative page number should not cause a server error', async ({ request }) => {
  // BUG-10: negative OFFSET makes the database throw, returned as 500
  const res = await request.get('/api/jobs', { params: { page: '-1' } });
  expect(res.status()).toBeLessThan(500);
});