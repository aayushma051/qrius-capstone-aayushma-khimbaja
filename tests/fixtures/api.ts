import { APIRequestContext, APIResponse } from '@playwright/test';
import { ACCOUNTS, NewJob, NewUser, Role, newUser } from './data';

export async function getToken(request: APIRequestContext, role: Role): Promise<string> {
  const res = await request.post('/api/auth/login', { data: ACCOUNTS[role] });
  if (res.status() !== 200) {
    throw new Error(`Login failed for ${role}: ${res.status()} ${await res.text()}`);
  }
  return (await res.json()).token as string;
}

export function authHeader(token: string): { Authorization: string } {
  return { Authorization: `Bearer ${token}` };
}

export async function registerUser(request: APIRequestContext, user: NewUser): Promise<APIResponse> {
  return request.post('/api/auth/register', { data: user });
}

export async function registerAndLogin(
  request: APIRequestContext,
  role: 'employer' | 'jobseeker',
): Promise<{ user: NewUser; token: string; id: number }> {
  const user = newUser(role);
  const res = await registerUser(request, user);
  if (res.status() !== 201) {
    throw new Error(`Register failed: ${res.status()} ${await res.text()}`);
  }
  const body = await res.json();
  return { user, token: body.token as string, id: body.user.id as number };
}

export async function getMe(request: APIRequestContext, token: string): Promise<{ id: number; email: string; role: string }> {
  const res = await request.get('/api/auth/me', { headers: authHeader(token) });
  return res.json();
}

export async function createJob(request: APIRequestContext, token: string, job: NewJob): Promise<APIResponse> {
  return request.post('/api/jobs', { data: job, headers: authHeader(token) });
}

export async function applyToJob(
  request: APIRequestContext,
  token: string,
  jobId: number,
  coverLetter = 'Automated test cover letter',
): Promise<APIResponse> {
  return request.post('/api/applications', {
    data: { job_id: jobId, cover_letter: coverLetter },
    headers: authHeader(token),
  });
}