# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\applications.spec.ts >> TC_API_42 applications list returns a numeric total
- Location: tests\api\applications.spec.ts:60:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "number"
Received: "object"
```

# Test source

```ts
  1  | ﻿import { test, expect } from '../fixtures';
  2  | import { applyToJob, authHeader, createJob, registerAndLogin } from '../fixtures/api';
  3  | import { newJob } from '../fixtures/data';
  4  | 
  5  | async function openJobId(request: import('@playwright/test').APIRequestContext, employerToken: string): Promise<number> {
  6  |   const res = await createJob(request, employerToken, newJob());
  7  |   return (await res.json()).job.id as number;
  8  | }
  9  | 
  10 | test('TC_API_25 jobseeker can apply to an open job', async ({ request, tokens }) => {
  11 |   const jobId = await openJobId(request, tokens.employer);
  12 |   const { token } = await registerAndLogin(request, 'jobseeker');
  13 |   const res = await applyToJob(request, token, jobId);
  14 |   expect(res.status()).toBe(201);
  15 |   expect((await res.json()).application.status).toBe('pending');
  16 | });
  17 | 
  18 | test('TC_API_26 applying twice to the same job returns 409', async ({ request, tokens }) => {
  19 |   const jobId = await openJobId(request, tokens.employer);
  20 |   const { token } = await registerAndLogin(request, 'jobseeker');
  21 |   await applyToJob(request, token, jobId);
  22 |   const res = await applyToJob(request, token, jobId);
  23 |   expect(res.status()).toBe(409);
  24 | });
  25 | 
  26 | test('TC_API_27 employer cannot apply to a job (403)', async ({ request, tokens }) => {
  27 |   const res = await applyToJob(request, tokens.employer, 1);
  28 |   expect(res.status()).toBe(403);
  29 | });
  30 | 
  31 | test('TC_API_28 applying to a closed job returns 404', async ({ request, tokens }) => {
  32 |   const created = await createJob(request, tokens.employer, newJob({ status: 'closed' }));
  33 |   const jobId = (await created.json()).job.id as number;
  34 |   const { token } = await registerAndLogin(request, 'jobseeker');
  35 |   const res = await applyToJob(request, token, jobId);
  36 |   expect(res.status()).toBe(404);
  37 | });
  38 | 
  39 | test('TC_API_29 applying to a non-existent job returns 404', async ({ request, tokens }) => {
  40 |   const res = await applyToJob(request, tokens.jobseeker, 999999);
  41 |   expect(res.status()).toBe(404);
  42 | });
  43 | 
  44 | test('TC_API_30 applying without a token returns 401', async ({ request }) => {
  45 |   const res = await request.post('/api/applications', { data: { job_id: 1 } });
  46 |   expect(res.status()).toBe(401);
  47 | });
  48 | 
  49 | test('TC_API_31 jobseeker only sees their own applications', async ({ request, tokens }) => {
  50 |   const jobId = await openJobId(request, tokens.employer);
  51 |   const { token, id } = await registerAndLogin(request, 'jobseeker');
  52 |   await applyToJob(request, token, jobId);
  53 |   const res = await request.get('/api/applications', { headers: authHeader(token) });
  54 |   const body = await res.json();
  55 |   expect(body.applications).toHaveLength(1);
  56 |   for (const app of body.applications) expect(app.applicant_id).toBe(id);
  57 | });
  58 | 
  59 | // BUG-21: the count query is not rewritten, so "total" comes back null. EXPECTED TO FAIL.
  60 | test('TC_API_42 applications list returns a numeric total', async ({ request, tokens }) => {
  61 |   const jobId = await openJobId(request, tokens.employer);
  62 |   const { token } = await registerAndLogin(request, 'jobseeker');
  63 |   await applyToJob(request, token, jobId);
  64 |   const res = await request.get('/api/applications', { headers: authHeader(token) });
  65 |   const body = await res.json();
> 66 |   expect(typeof body.total).toBe('number');
     |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  67 |   expect(body.total).toBe(1);
  68 | });
  69 | 
  70 | test('TC_API_32 employer can update an application status', async ({ request, tokens }) => {
  71 |   const jobId = await openJobId(request, tokens.employer);
  72 |   const { token } = await registerAndLogin(request, 'jobseeker');
  73 |   const appId = (await (await applyToJob(request, token, jobId)).json()).application.id as number;
  74 |   const res = await request.put(`/api/applications/${appId}`, {
  75 |     data: { status: 'shortlisted' },
  76 |     headers: authHeader(tokens.employer),
  77 |   });
  78 |   expect(res.status()).toBe(200);
  79 |   expect((await res.json()).application.status).toBe('shortlisted');
  80 | });
  81 | 
  82 | test('TC_API_33 invalid application status returns 400', async ({ request, tokens }) => {
  83 |   const res = await request.put('/api/applications/1', {
  84 |     data: { status: 'banana' },
  85 |     headers: authHeader(tokens.employer),
  86 |   });
  87 |   expect(res.status()).toBe(400);
  88 | });
  89 | 
  90 | test('TC_API_34 jobseeker cannot update application status (403)', async ({ request, tokens }) => {
  91 |   const res = await request.put('/api/applications/1', {
  92 |     data: { status: 'hired' },
  93 |     headers: authHeader(tokens.jobseeker),
  94 |   });
  95 |   expect(res.status()).toBe(403);
  96 | });
```