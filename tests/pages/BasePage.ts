import AxeBuilder from '@axe-core/playwright';
import { Locator, Page } from '@playwright/test';

export class BasePage {
  readonly toast: Locator;
  readonly navJobs: Locator;
  readonly navLogin: Locator;
  readonly navSignUp: Locator;
  readonly navDashboard: Locator;
  readonly navUser: Locator;
  readonly logoutButton: Locator;

  constructor(readonly page: Page) {
    const nav = page.locator('#navLinks');
    this.toast = page.locator('#toast');
    this.navJobs = nav.getByRole('link', { name: 'Jobs' });
    this.navLogin = nav.getByRole('link', { name: 'Login' });
    this.navSignUp = nav.getByRole('link', { name: 'Sign Up' });
    this.navDashboard = nav.getByRole('link', { name: 'Dashboard' });
    this.navUser = nav.locator('.nav-user');
    this.logoutButton = nav.getByRole('button', { name: 'Logout' });
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async storedSession(): Promise<string | null> {
    return this.page.evaluate(() => window.localStorage.getItem('dhm_session'));
  }

  async hasHorizontalScroll(): Promise<boolean> {
    return this.page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  }

  async documentLanguage(): Promise<string> {
    return this.page.evaluate(() => document.documentElement.lang);
  }

  // Runs axe-core with WCAG 2.0/2.1 A and AA rules. Returns one readable line per violated rule.
  async scanWcag(): Promise<string[]> {
    const results = await new AxeBuilder({ page: this.page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    return results.violations.map((v) => `${v.id} (${v.impact ?? 'n/a'}) on ${v.nodes.length} element(s)`);
  }
}