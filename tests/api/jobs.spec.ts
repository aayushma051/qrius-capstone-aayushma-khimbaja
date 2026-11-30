import { test, expect } from '../fixtures';
import { authHeader, createJob } from '../fixtures/api';
import { newJob } from '../fixtures/data';

test('TC_API_11 filter by category returns only that category', async ({ request }) => {
  const res = await request.get('/api/jobs', { params: { category: 'Quality Assurance' } });
  const body = await res.json();
  expect(body.jobs.length).toBeGreaterThan(0);
  for (const job of body.jobs) expect(job.category).toBe('Quality Assurance');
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

test('TC_API_19 jobseeker cannot create a job (403)', async ({ request, tokens }) => {
  const res = await createJob(request, tokens.jobseeker, newJob());
  expect(res.status()).toBe(403);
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

test('TC_API_23 employer can delete their own job', async ({ request, tokens }) => {
  const created = await (await createJob(request, tokens.employer, newJob())).json();
  const del = await request.delete(`/api/jobs/${created.job.id}`, { headers: authHeader(tokens.employer) });
  expect(del.status()).toBe(200);
  const after = await request.get(`/api/jobs/${created.job.id}`);
  expect(after.status()).toBe(404);
});
