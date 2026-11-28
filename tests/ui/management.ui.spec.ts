import { test, expect } from '../fixtures';
import { createJob } from '../fixtures/api';
import { newJob } from '../fixtures/data';

test('TC_UI_30 employer edits a job title through the form', async ({
  request, tokens, loginAs, homePage, dashboardPage,
}) => {
  const job = newJob();
  await createJob(request, tokens.employer, job);
  const newTitle = `${job.title}_edited`;
  await loginAs('employer');
  await homePage.open();
  await dashboardPage.openFromNav();
  await dashboardPage.editJobTitle(job.title, newTitle);
  await expect(dashboardPage.toast).toHaveText('Job updated');
  await expect(dashboardPage.jobRows.filter({ hasText: newTitle })).toHaveCount(1);
});

// BUG-24: nothing in the nav marks the current page. EXPECTED TO FAIL.
test('TC_UI_31 navigation marks the Dashboard link as the current page', async ({
  loginAs, homePage, dashboardPage,
}) => {
  await loginAs('jobseeker');
  await homePage.open();
  await dashboardPage.openFromNav();
  await expect(dashboardPage.navDashboard).toHaveAttribute('aria-current', 'page');
});

// BUG-25: the app always starts on the home page, so a reload loses your place. EXPECTED TO FAIL.
test('TC_UI_32 reloading the dashboard keeps the user on the dashboard', async ({
  loginAs, homePage, dashboardPage, page,
}) => {
  await loginAs('jobseeker');
  await homePage.open();
  await dashboardPage.openFromNav();
  await page.reload();
  await expect(dashboardPage.heading).toBeVisible();
});

// BUG-26: the dashboard fails to load, so the Post a Job button is missing. EXPECTED TO FAIL.
test('TC_UI_33 a new employer with no jobs still sees the Post a Job button', async ({
  loginAsNewUser, homePage, dashboardPage,
}) => {
  await loginAsNewUser('employer');
  await homePage.open();
  await dashboardPage.openFromNav();
  await expect(dashboardPage.postJobButton).toBeVisible();
});