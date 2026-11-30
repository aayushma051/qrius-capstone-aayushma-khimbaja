# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\management.ui.spec.ts >> TC_UI_33 a new employer with no jobs still sees the Post a Job button
- Location: tests\ui\management.ui.spec.ts:25:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: '+ Post a Job' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button', { name: '+ Post a Job' }) with timeout 5000ms
  - waiting for getByRole('button', { name: '+ Post a Job' })

```

```yaml
- navigation:
  - link "Dai Hire Me":
    - /url: "#"
  - link "Jobs":
    - /url: "#"
  - link "Dashboard":
    - /url: "#"
  - text: test_aayushma_user_1796050057707_167181_1 (employer)
  - button "Logout"
- main:
  - heading "Dashboard - test_aayushma_user_1796050057707_167181_1" [level=2]
  - text: Could not load dashboard
- contentinfo:
  - paragraph: Dai Hire Me | Qrius QA Automation Capstone Project | Built with ❤ in Nepal
  - paragraph: For educational purposes only. All company names are used for context.
```

# Test source

```ts
  1  | import { test, expect } from '../fixtures';
  2  | 
  3  | // BUG-24: nothing in the nav marks the current page. EXPECTED TO FAIL.
  4  | test('TC_UI_31 navigation marks the Dashboard link as the current page', async ({
  5  |   loginAs, homePage, dashboardPage,
  6  | }) => {
  7  |   await loginAs('jobseeker');
  8  |   await homePage.open();
  9  |   await dashboardPage.openFromNav();
  10 |   await expect(dashboardPage.navDashboard).toHaveAttribute('aria-current', 'page');
  11 | });
  12 | 
  13 | // BUG-25: the app always starts on the home page, so a reload loses your place. EXPECTED TO FAIL.
  14 | test('TC_UI_32 reloading the dashboard keeps the user on the dashboard', async ({
  15 |   loginAs, homePage, dashboardPage, page,
  16 | }) => {
  17 |   await loginAs('jobseeker');
  18 |   await homePage.open();
  19 |   await dashboardPage.openFromNav();
  20 |   await page.reload();
  21 |   await expect(dashboardPage.heading).toBeVisible();
  22 | });
  23 | 
  24 | // BUG-26: the dashboard fails to load, so the Post a Job button is missing. EXPECTED TO FAIL.
  25 | test('TC_UI_33 a new employer with no jobs still sees the Post a Job button', async ({
  26 |   loginAsNewUser, homePage, dashboardPage,
  27 | }) => {
  28 |   await loginAsNewUser('employer');
  29 |   await homePage.open();
  30 |   await dashboardPage.openFromNav();
> 31 |   await expect(dashboardPage.postJobButton).toBeVisible();
     |                                             ^ Error: expect(locator).toBeVisible() failed
  32 | });
  33 | 
```