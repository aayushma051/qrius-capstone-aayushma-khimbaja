import { test as base, expect } from '@playwright/test';
import { getToken, registerUser } from './api';
import { ACCOUNTS, Role, newUser } from './data';
import { injectSession } from './session';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { DashboardPage } from '../pages/DashboardPage';

type Tokens = Record<Role, string>;

export interface NewUserInfo {
  fullName: string;
  email: string;
  password: string;
  id: number;
}

type Fixtures = {
  tokens: Tokens;
  homePage: HomePage;
  loginPage: LoginPage;
  registerPage: RegisterPage;
  dashboardPage: DashboardPage;
  loginAs: (role: Role) => Promise<void>;
  loginAsNewUser: (role: 'employer' | 'jobseeker') => Promise<NewUserInfo>;
};

export const test = base.extend<Fixtures>({
  tokens: async ({ request }, use) => {
    const tokens: Tokens = {
      admin: await getToken(request, 'admin'),
      employer: await getToken(request, 'employer'),
      jobseeker: await getToken(request, 'jobseeker'),
    };
    await use(tokens);
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  // Logs in through the API and stores the session in the browser (call BEFORE opening the page).
  loginAs: async ({ page, request }, use) => {
    await use(async (role: Role) => {
      const res = await request.post('/api/auth/login', { data: ACCOUNTS[role] });
      const body = await res.json();
      await injectSession(page, { user: body.user, token: body.token });
    });
  },

  // Registers a brand-new test user and stores their session in the browser.
  loginAsNewUser: async ({ page, request }, use) => {
    await use(async (role: 'employer' | 'jobseeker') => {
      const user = newUser(role);
      const res = await registerUser(request, user);
      const body = await res.json();
      await injectSession(page, { user: body.user, token: body.token });
      return { fullName: user.full_name, email: user.email, password: user.password, id: body.user.id as number };
    });
  },
});

export { expect };