import { Page } from '@playwright/test';

export interface SessionUser {
  id: number;
  full_name: string;
  email: string;
  role: string;
  company?: string | null;
}

export interface Session {
  user: SessionUser;
  token: string;
}

// The app keeps its login in localStorage under "dhm_session".
export async function injectSession(page: Page, session: Session): Promise<void> {
  await page.addInitScript((value: string) => {
    window.localStorage.setItem('dhm_session', value);
  }, JSON.stringify(session));
}