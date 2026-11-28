import { test, expect } from '../fixtures';
import { applyToJob, authHeader, createJob, registerAndLogin } from '../fixtures/api';
import { newJob } from '../fixtures/data';

async function openJobId(request: import('@playwright/test').APIRequestContext, employerToken: string): Promise<number> {
  const res = await createJob(request, employerToken, newJob());
  return (await res.json()).job.id as number;
}

test('TC_API_25 jobseeker can apply to an open job', async ({ request, tokens }) => {
  const jobId = await openJobId(request, tokens.employer);
  const { token } = await registerAndLogin(request, 'jobseeker');
  const res = await applyToJob(request, token, jobId);
  expect(res.status()).toBe(201);
  expect((await res.json()).application.status).toBe('pending');
});

test('TC_API_26 applying twice to the same job returns 409', async ({ request, tokens }) => {
  const jobId = await openJobId(request, tokens.employer);
  const { token } = await registerAndLogin(request, 'jobseeker');
  await applyToJob(request, token, jobId);
  const res = await applyToJob(request, token, jobId);
  expect(res.status()).toBe(409);
});

test('TC_API_27 employer cannot apply to a job (403)', async ({ request, tokens }) => {
  const res = await applyToJob(request, tokens.employer, 1);
  expect(res.status()).toBe(403);
});

test('TC_API_28 applying to a closed job returns 404', async ({ request, tokens }) => {
  const created = await createJob(request, tokens.employer, newJob({ status: 'closed' }));
  const jobId = (await created.json()).job.id as number;
  const { token } = await registerAndLogin(request, 'jobseeker');
  const res = await applyToJob(request, token, jobId);
  expect(res.status()).toBe(404);
});

test('TC_API_29 applying to a non-existent job returns 404', async ({ request, tokens }) => {
  const res = await applyToJob(request, tokens.jobseeker, 999999);
  expect(res.status()).toBe(404);
});

test('TC_API_30 applying without a token returns 401', async ({ request }) => {
  const res = await request.post('/api/applications', { data: { job_id: 1 } });
  expect(res.status()).toBe(401);
});

test('TC_API_31 jobseeker only sees their own applications', async ({ request, tokens }) => {
  const jobId = await openJobId(request, tokens.employer);
  const { token, id } = await registerAndLogin(request, 'jobseeker');
  await applyToJob(request, token, jobId);
  const res = await request.get('/api/applications', { headers: authHeader(token) });
  const body = await res.json();
  expect(body.applications).toHaveLength(1);
  for (const app of body.applications) expect(app.applicant_id).toBe(id);
});

// BUG-21: the count query is not rewritten, so "total" comes back null. EXPECTED TO FAIL.
test('TC_API_42 applications list returns a numeric total', async ({ request, tokens }) => {
  const jobId = await openJobId(request, tokens.employer);
  const { token } = await registerAndLogin(request, 'jobseeker');
  await applyToJob(request, token, jobId);
  const res = await request.get('/api/applications', { headers: authHeader(token) });
  const body = await res.json();
  expect(typeof body.total).toBe('number');
  expect(body.total).toBe(1);
});

test('TC_API_32 employer can update an application status', async ({ request, tokens }) => {
  const jobId = await openJobId(request, tokens.employer);
  const { token } = await registerAndLogin(request, 'jobseeker');
  const appId = (await (await applyToJob(request, token, jobId)).json()).application.id as number;
  const res = await request.put(`/api/applications/${appId}`, {
    data: { status: 'shortlisted' },
    headers: authHeader(tokens.employer),
  });
  expect(res.status()).toBe(200);
  expect((await res.json()).application.status).toBe('shortlisted');
});

test('TC_API_33 invalid application status returns 400', async ({ request, tokens }) => {
  const res = await request.put('/api/applications/1', {
    data: { status: 'banana' },
    headers: authHeader(tokens.employer),
  });
  expect(res.status()).toBe(400);
});

test('TC_API_34 jobseeker cannot update application status (403)', async ({ request, tokens }) => {
  const res = await request.put('/api/applications/1', {
    data: { status: 'hired' },
    headers: authHeader(tokens.jobseeker),
  });
  expect(res.status()).toBe(403);
});