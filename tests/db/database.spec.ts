import { test, expect } from '../fixtures';
import { applyToJob, authHeader, createJob, getMe, registerAndLogin } from '../fixtures/api';
import { ACCOUNTS, newJob } from '../fixtures/data';
import { dbQuery } from '../fixtures/db';

test('TC_DB_01 password is stored as a bcrypt hash', async ({ request }) => {
  const { user } = await registerAndLogin(request, 'jobseeker');
  const rows = await dbQuery<{ password: string }>('SELECT password FROM users WHERE email = $1', [user.email]);
  expect(rows).toHaveLength(1);
  expect(rows[0].password).not.toBe(user.password);
  expect(rows[0].password).toMatch(/^\$2[aby]\$10\$/);
});

test('TC_DB_02 duplicate email is rejected by the unique constraint', async () => {
  await expect(
    dbQuery(`INSERT INTO users (full_name, email, password, role) VALUES ('x', $1, 'x', 'jobseeker')`, [
      ACCOUNTS.jobseeker.email,
    ]),
  ).rejects.toThrow(/unique|duplicate/i);
});

test('TC_DB_03 invalid role is rejected by the CHECK constraint', async () => {
  await expect(
    dbQuery(`INSERT INTO users (full_name, email, password, role) VALUES ('x', 'test_db_role@example.com', 'x', 'hacker')`),
  ).rejects.toThrow(/violates check constraint/i);
});

test('TC_DB_04 a job created via the API is persisted correctly', async ({ request, tokens }) => {
  const me = await getMe(request, tokens.employer);
  const job = newJob();
  const id = (await (await createJob(request, tokens.employer, job)).json()).job.id as number;
  const rows = await dbQuery<{ title: string; employer_id: number; status: string }>(
    'SELECT title, employer_id, status FROM jobs WHERE id = $1',
    [id],
  );
  expect(rows).toHaveLength(1);
  expect(rows[0].title).toBe(job.title);
  expect(rows[0].employer_id).toBe(me.id);
  expect(rows[0].status).toBe('open');
});

test('TC_DB_05 an application created via the API is persisted as pending', async ({ request, tokens }) => {
  const jobId = (await (await createJob(request, tokens.employer, newJob())).json()).job.id as number;
  const { token, id } = await registerAndLogin(request, 'jobseeker');
  await applyToJob(request, token, jobId);
  const rows = await dbQuery<{ status: string; applicant_id: number }>(
    'SELECT status, applicant_id FROM applications WHERE job_id = $1',
    [jobId],
  );
  expect(rows).toHaveLength(1);
  expect(rows[0].status).toBe('pending');
  expect(rows[0].applicant_id).toBe(id);
});

test('TC_DB_06 duplicate application is rejected by the UNIQUE(job_id, applicant_id) constraint', async ({ request, tokens }) => {
  const jobId = (await (await createJob(request, tokens.employer, newJob())).json()).job.id as number;
  const { token, id } = await registerAndLogin(request, 'jobseeker');
  await applyToJob(request, token, jobId);
  await expect(
    dbQuery('INSERT INTO applications (job_id, applicant_id) VALUES ($1, $2)', [jobId, id]),
  ).rejects.toThrow(/unique|duplicate/i);
});

test('TC_DB_07 deleting a job cascades to its applications', async ({ request, tokens }) => {
  const jobId = (await (await createJob(request, tokens.employer, newJob())).json()).job.id as number;
  const { token } = await registerAndLogin(request, 'jobseeker');
  await applyToJob(request, token, jobId);
  const before = await dbQuery('SELECT id FROM applications WHERE job_id = $1', [jobId]);
  expect(before).toHaveLength(1);
  await request.delete(`/api/jobs/${jobId}`, { headers: authHeader(tokens.employer) });
  const after = await dbQuery('SELECT id FROM applications WHERE job_id = $1', [jobId]);
  expect(after).toHaveLength(0);
});

test('TC_DB_08 deleting an employer cascades to their jobs', async ({ request }) => {
  const { token, id } = await registerAndLogin(request, 'employer');
  const jobId = (await (await createJob(request, token, newJob())).json()).job.id as number;
  await dbQuery('DELETE FROM users WHERE id = $1', [id]);
  const rows = await dbQuery('SELECT id FROM jobs WHERE id = $1', [jobId]);
  expect(rows).toHaveLength(0);
});

test('TC_DB_09 admin deactivation is persisted in the database', async ({ request, tokens }) => {
  const { id } = await registerAndLogin(request, 'jobseeker');
  await request.put(`/api/users/${id}/status`, { data: { is_active: false }, headers: authHeader(tokens.admin) });
  const rows = await dbQuery<{ is_active: boolean }>('SELECT is_active FROM users WHERE id = $1', [id]);
  expect(rows[0].is_active).toBe(false);
});

test('TC_DB_10 jobseeker API results match only their own rows in the database', async ({ request, tokens }) => {
  const me = await getMe(request, tokens.jobseeker);
  const res = await request.get('/api/applications', { params: { limit: '100' }, headers: authHeader(tokens.jobseeker) });
  const body = await res.json();
  const rows = await dbQuery<{ count: number }>(
    'SELECT COUNT(*)::int AS count FROM applications WHERE applicant_id = $1',
    [me.id],
  );
  expect(body.total).toBe(rows[0].count);
});