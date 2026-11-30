import { test, expect } from '../fixtures';
import { ACCOUNTS, newUser } from '../fixtures/data';

test('TC_UI_01 jobseeker can log in and reaches the dashboard', async ({ loginPage, dashboardPage }) => {
  await loginPage.open();
  await loginPage.login(ACCOUNTS.jobseeker.email, ACCOUNTS.jobseeker.password);
  await expect(dashboardPage.heading).toContainText('Dashboard - Ram Maharjan');
  await expect(dashboardPage.navUser).toContainText('(jobseeker)');
});

test('TC_UI_05 a new jobseeker can register and lands on the dashboard', async ({ registerPage, dashboardPage }) => {
  const user = newUser('jobseeker', { phone: '9800000000' });
  await registerPage.open();
  await registerPage.register(user);
  await expect(dashboardPage.heading).toContainText(user.full_name);
  await expect(dashboardPage.navUser).toContainText('(jobseeker)');
});

test('TC_UI_06 logout clears the session and it stays cleared after reload', async ({ loginPage, page }) => {
  await loginPage.open();
  await loginPage.login(ACCOUNTS.employer.email, ACCOUNTS.employer.password);
  await expect(loginPage.navUser).toContainText('(employer)');
  await loginPage.logoutButton.click();
  await expect(loginPage.navUser).toHaveCount(0);
  expect(await loginPage.storedSession()).toBeNull();
  await page.reload();
  await expect(loginPage.navLogin).toBeVisible();
  await expect(loginPage.navUser).toHaveCount(0);
});

test('TC_UI_07 a password shorter than 6 characters cannot be submitted', async ({ registerPage }) => {
  await registerPage.open();
  await registerPage.register(newUser('jobseeker', { password: '123' }));
  await expect(registerPage.authHeading).toHaveText('Create Account');
  await expect(registerPage.navUser).toHaveCount(0);
});
