import { test, expect } from '../fixtures';
import { authHeader, createJob, getMe, registerAndLogin } from '../fixtures/api';
import { PASSWORD, SEED_ACCOUNTS, newJob } from '../fixtures/data';
import { dbQuery } from '../fixtures/db';

test('TC_API_43 all 10 seed accounts can log in with the expected role', async ({ request }) => {
  for (const account of SEED_ACCOUNTS) {
    const res = await request.post('/api/auth/login', { data: { email: account.email, password: PASSWORD } });
    expect(res.status(), account.email).toBe(200);
    expect((await res.json()).user.role, account.email).toBe(account.role);
  }
});

test('TC_API_44 admin can edit and delete a job owned by an employer', async ({ request, tokens }) => {
  const created = await (await createJob(request, tokens.employer, newJob())).json();
  const id = created.job.id as number;
  const put = await request.put(`/api/jobs/${id}`, { data: { status: 'closed' }, headers: authHeader(tokens.admin) });
  expect(put.status()).toBe(200);
  expect((await put.json()).job.status).toBe('closed');
  const del = await request.delete(`/api/jobs/${id}`, { headers: authHeader(tokens.admin) });
  expect(del.status()).toBe(200);
});

test('TC_API_45 employer only sees applications for their own jobs', async ({ request, tokens }) => {
  const me = await getMe(request, tokens.employer);
  const res = await request.get('/api/applications', { params: { limit: '100' }, headers: authHeader(tokens.employer) });
  const body = await res.json();
  // Read the database after the API call so every job in the response already exists.
  const own = await dbQuery<{ id: number }>('SELECT id FROM jobs WHERE employer_id = $1', [me.id]);
  const ownIds = own.map((row) => row.id);
  expect(body.applications.length).toBeGreaterThan(0);
  for (const application of body.applications) expect(ownIds).toContain(application.job_id);
});

test('TC_API_46 admin sees applications from all jobs with applicant details', async ({ request, tokens }) => {
  const res = await request.get('/api/applications', { params: { limit: '100' }, headers: authHeader(tokens.admin) });
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.applications.length).toBeGreaterThanOrEqual(10);
  expect(body.applications[0].applicant_email).toBeTruthy();
});

test('TC_API_47 applying without job_id returns 400', async ({ request, tokens }) => {
  const res = await request.post('/api/applications', {
    data: { cover_letter: 'no job id' },
    headers: authHeader(tokens.jobseeker),
  });
  expect(res.status()).toBe(400);
});

test('TC_API_48 location and job_type filters return only matching jobs', async ({ request }) => {
  const byLocation = await (await request.get('/api/jobs', { params: { location: 'Lalitpur', limit: '50' } })).json();
  expect(byLocation.jobs.length).toBeGreaterThan(0);
  for (const job of byLocation.jobs) expect(job.location).toContain('Lalitpur');

  const byType = await (await request.get('/api/jobs', { params: { job_type: 'internship', limit: '50' } })).json();
  expect(byType.jobs.length).toBeGreaterThan(0);
  for (const job of byType.jobs) expect(job.job_type).toBe('internship');
});

// BUG-26: the count query breaks when there are no rows. EXPECTED TO FAIL.
test('TC_API_49 users with no applications get 200 from the applications list', async ({ request }) => {
  for (const role of ['employer', 'jobseeker'] as const) {
    const { token } = await registerAndLogin(request, role);
    const res = await request.get('/api/applications', { headers: authHeader(token) });
    expect(res.status(), role).toBe(200);
  }
});