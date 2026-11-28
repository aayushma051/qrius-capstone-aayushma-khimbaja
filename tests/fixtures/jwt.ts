import crypto from 'crypto';

export const DEFAULT_SECRET = 'dai-hire-me-capstone-secret-2026';

export function signJwt(payload: Record<string, unknown>, secret: string, expiresInSeconds: number): string {
  const b64 = (o: object): string => Buffer.from(JSON.stringify(o)).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const header = b64({ alg: 'HS256', typ: 'JWT' });
  const body = b64({ ...payload, iat: now, exp: now + expiresInSeconds });
  const sig = crypto.createHmac('sha256', secret).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${sig}`;
}