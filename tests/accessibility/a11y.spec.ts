import { test, expect } from '../fixtures';

// ---- axe-core scans (WCAG 2.0/2.1 A and AA) ----
test('TC_A11Y_01 home page has no WCAG A/AA violations', async ({ homePage }) => {
  await homePage.open();
  expect(await homePage.scanWcag()).toEqual([]);
});

test('TC_A11Y_02 login page has no WCAG A/AA violations', async ({ loginPage }) => {
  await loginPage.open();
  expect(await loginPage.scanWcag()).toEqual([]);
});

test('TC_A11Y_03 register page has no WCAG A/AA violations', async ({ registerPage }) => {
  await registerPage.open();
  expect(await registerPage.scanWcag()).toEqual([]);
});

test('TC_A11Y_04 job detail modal has no WCAG A/AA violations', async ({ homePage }) => {
  await homePage.open();
  await homePage.openFirstJob();
  expect(await homePage.scanWcag()).toEqual([]);
});

// ---- Manual checks that expose specific defects (EXPECTED TO FAIL) ----
test('TC_A11Y_05 search box has a real label, not just a placeholder', async ({ homePage }) => {
  // BUG-16: the search input relies on its placeholder only
  await homePage.open();
  expect(await homePage.searchInputHasExplicitLabel()).toBe(true);
});

test('TC_A11Y_06 the modal image has an alt attribute', async ({ homePage }) => {
  // BUG-17: the image in the job modal has no alt attribute
  await homePage.open();
  await homePage.openFirstJob();
  await expect(homePage.modalImage).toHaveAttribute('alt', /.*/);
});

test('TC_A11Y_07 modal headings do not skip levels', async ({ homePage }) => {
  // BUG-18: the modal goes from h2 straight to h4
  await homePage.open();
  await homePage.openFirstJob();
  const levels = await homePage.modalHeadingLevels();
  for (let i = 1; i < levels.length; i++) {
    expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
  }
});

test('TC_A11Y_08 the dialog has an accessible name', async ({ homePage }) => {
  // BUG-19: role=dialog has no aria-label or aria-labelledby
  await homePage.open();
  await homePage.openFirstJob();
  await expect(homePage.modal).toHaveAccessibleName(/.+/);
});

// ---- Checks that should pass ----
test('TC_A11Y_09 login form fields have accessible names', async ({ loginPage }) => {
  await loginPage.open();
  await expect(loginPage.emailInput).toHaveAccessibleName('Email');
  await expect(loginPage.passwordInput).toHaveAccessibleName('Password');
});

test('TC_A11Y_10 the Login link works with the keyboard', async ({ homePage, loginPage }) => {
  await homePage.open();
  await homePage.navLogin.press('Enter');
  await expect(loginPage.authHeading).toHaveText('Welcome Back');
});

test('TC_A11Y_11 the page declares a language and a title', async ({ homePage }) => {
  await homePage.open();
  expect(await homePage.documentLanguage()).toBe('en');
  await expect(homePage.page).toHaveTitle('Dai Hire Me');
});