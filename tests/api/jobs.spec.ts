import { test, expect } from '../fixtures';
import { authHeader, createJob } from '../fixtures/api';
import { newJob } from '../fixtures/data';

test('TC_API_09 list jobs returns jobs, total, page and limit', async ({ request }) => {
  const res = await request.get('/api/jobs');
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(Array.isArray(body.jobs)).toBe(true);
  expect(body.total).toBeGreaterThan(0);
  expect(body.page).toBe(1);
  expect(body.limit).toBe(10);
});

test('TC_API_10 default listing only returns open jobs', async ({ request }) => {
  const body = await (await request.get('/api/jobs', { params: { limit: '50' } })).json();
  for (const job of body.jobs) expect(job.status).toBe('open');
});

test('TC_API_11 filter by category returns only that category', async ({ request }) => {
  const res = await request.get('/api/jobs', { params: { category: 'Quality Assurance' } });
  const body = await res.json();
  expect(body.jobs.length).toBeGreaterThan(0);
  for (const job of body.jobs) expect(job.category).toBe('Quality Assurance');
});

test('TC_API_12 search matches job text', async ({ request }) => {
  const res = await request.get('/api/jobs', { params: { search: 'Playwright' } });
  expect((await res.json()).jobs.length).toBeGreaterThan(0);
});

test('TC_API_13 sort by salary_high is descending', async ({ request }) => {
  const res = await request.get('/api/jobs', { params: { sort: 'salary_high', limit: '50' } });
  const salaries: number[] = (await res.json()).jobs
    .map((j: { salary_max: number | null }) => j.salary_max)
    .filter((s: number | null): s is number => s !== null);
  for (let i = 1; i < salaries.length; i++) {
    expect(salaries[i - 1]).toBeGreaterThanOrEqual(salaries[i]);
  }
});

test('TC_API_14 pagination respects limit', async ({ request }) => {
  const res = await request.get('/api/jobs', { params: { page: '1', limit: '2' } });
  const body = await res.json();
  expect(body.jobs.length).toBeLessThanOrEqual(2);
  expect(body.limit).toBe(2);
});

test('TC_API_15 get a job by id returns its details', async ({ request }) => {
  const res = await request.get('/api/jobs/1');
  expect(res.status()).toBe(200);
  expect((await res.json()).title).toBe('QA Automation Engineer');
});

test('TC_API_16 get an unknown job returns 404', async ({ request }) => {
  const res = await request.get('/api/jobs/999999');
  expect(res.status()).toBe(404);
});

test('TC_API_17 employer can create a job', async ({ request, tokens }) => {
  const res = await createJob(request, tokens.employer, newJob());
  expect(res.status()).toBe(201);
  expect((await res.json()).job.status).toBe('open');
});

test('TC_API_18 create job with missing fields returns 400', async ({ request, tokens }) => {
  const res = await request.post('/api/jobs', {
    data: { title: 'only a title' },
    headers: authHeader(tokens.employer),
  });
  expect(res.status()).toBe(400);
});

test('TC_API_19 jobseeker cannot create a job (403)', async ({ request, tokens }) => {
  const res = await createJob(request, tokens.jobseeker, newJob());
  expect(res.status()).toBe(403);
});

test('TC_API_20 create job without a token returns 401', async ({ request }) => {
  const res = await request.post('/api/jobs', { data: newJob() });
  expect(res.status()).toBe(401);
});

test('TC_API_21 employer can update their own job', async ({ request, tokens }) => {
  const created = await (await createJob(request, tokens.employer, newJob())).json();
  const res = await request.put(`/api/jobs/${created.job.id}`, {
    data: { title: `${created.job.title}_updated` },
    headers: authHeader(tokens.employer),
  });
  expect(res.status()).toBe(200);
  expect((await res.json()).job.title).toContain('_updated');
});

test('TC_API_22 employer cannot update another employer\'s job (403)', async ({ request, tokens }) => {
  // Job 2 belongs to Ramesh (Leapfrog); the employer token is Sita
  const res = await request.put('/api/jobs/2', {
    data: { title: 'hacked' },
    headers: authHeader(tokens.employer),
  });
  expect(res.status()).toBe(403);
});

test('TC_API_23 employer can delete their own job', async ({ request, tokens }) => {
  const created = await (await createJob(request, tokens.employer, newJob())).json();
  const del = await request.delete(`/api/jobs/${created.job.id}`, { headers: authHeader(tokens.employer) });
  expect(del.status()).toBe(200);
  const after = await request.get(`/api/jobs/${created.job.id}`);
  expect(after.status()).toBe(404);
});

test('TC_API_24 employer cannot delete another employer\'s job (403)', async ({ request, tokens }) => {
  const res = await request.delete('/api/jobs/2', { headers: authHeader(tokens.employer) });
  expect(res.status()).toBe(403);
});