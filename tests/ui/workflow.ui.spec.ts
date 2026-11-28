import { test, expect } from '../fixtures';
import { applyToJob, createJob, registerAndLogin } from '../fixtures/api';
import { PREFIX, newJob } from '../fixtures/data';

test('TC_UI_21 jobseeker applies from the job modal and sees it on the dashboard', async ({
  request, tokens, loginAsNewUser, homePage, dashboardPage,
}) => {
  const job = newJob();
  await createJob(request, tokens.employer, job);
  await loginAsNewUser('jobseeker');
  await homePage.open();
  await homePage.search(job.title);
  await homePage.openJob(job.title);
  await homePage.applyWithCoverLetter('I am keen to join this team.');
  await expect(homePage.toast).toHaveText('Application submitted!');
  await expect(homePage.modal).toBeHidden();
  await dashboardPage.openFromNav();
  await expect(dashboardPage.applicationRows.filter({ hasText: job.title })).toHaveCount(1);
});

test('TC_UI_22 a guest sees a login prompt instead of an Apply button', async ({ homePage }) => {
  await homePage.open();
  await homePage.search('QA Automation Engineer');
  await homePage.openJob('QA Automation Engineer');
  await expect(homePage.applyButton).toHaveCount(0);
  await expect(homePage.loginPrompt).toBeVisible();
});

test('TC_UI_23 an employer does not see the Apply button', async ({ loginAs, homePage }) => {
  await loginAs('employer');
  await homePage.open();
  await homePage.search('QA Automation Engineer');
  await homePage.openJob('QA Automation Engineer');
  await expect(homePage.applyButton).toHaveCount(0);
});

test('TC_UI_24 employer posts a job through the form and sees it listed', async ({ loginAs, homePage, dashboardPage }) => {
  const title = `${PREFIX}ui_job_${Date.now()}`;
  await loginAs('employer');
  await homePage.open();
  await dashboardPage.openFromNav();
  await dashboardPage.postJob({
    title,
    company: `${PREFIX}company`,
    location: 'Kathmandu',
    jobType: 'full-time',
    category: 'Quality Assurance',
    description: 'Created by an automated UI test',
    requirements: 'None',
    status: 'open',
  });
  await expect(dashboardPage.toast).toHaveText('Job posted');
  await expect(dashboardPage.jobRows.filter({ hasText: title })).toHaveCount(1);
});

test('TC_UI_25 employer deletes a job from the dashboard', async ({
  request, tokens, loginAs, homePage, dashboardPage,
}) => {
  const job = newJob();
  await createJob(request, tokens.employer, job);
  await loginAs('employer');
  await homePage.open();
  await dashboardPage.openFromNav();
  await expect(dashboardPage.jobRows.filter({ hasText: job.title })).toHaveCount(1);
  await dashboardPage.deleteJob(job.title);
  await expect(dashboardPage.toast).toHaveText('Job deleted');
  await expect(dashboardPage.jobRows.filter({ hasText: job.title })).toHaveCount(0);
});

test('TC_UI_26 employer updates an application status', async ({
  request, tokens, loginAs, homePage, dashboardPage,
}) => {
  const job = newJob();
  const jobId = (await (await createJob(request, tokens.employer, job)).json()).job.id as number;
  const seeker = await registerAndLogin(request, 'jobseeker');
  await applyToJob(request, seeker.token, jobId);
  await loginAs('employer');
  await homePage.open();
  await dashboardPage.openFromNav();
  await dashboardPage.setApplicationStatus(seeker.user.full_name, 'shortlisted');
  await expect(dashboardPage.toast).toHaveText('Application status updated');
  await expect(dashboardPage.applicationStatusBadge(seeker.user.full_name)).toHaveText('shortlisted');
});

test('TC_UI_27 admin dashboard shows platform stats and the user list', async ({ loginAs, homePage, dashboardPage }) => {
  await loginAs('admin');
  await homePage.open();
  await dashboardPage.openFromNav();
  await expect(dashboardPage.statsCard).toBeVisible();
  await expect(dashboardPage.usersCard).toContainText('Users (');
  await expect(dashboardPage.userRows.first()).toBeVisible();
});

// ---- Tests below are EXPECTED TO FAIL: each exposes a bug. Do not change them. ----

test('TC_UI_28 a job saved as draft should appear in the employer dashboard', async ({
  request, tokens, loginAs, homePage, dashboardPage,
}) => {
  // BUG-14: the dashboard only loads jobs with status=open, so drafts and closed jobs vanish
  const job = newJob({ status: 'draft' });
  await createJob(request, tokens.employer, job);
  await loginAs('employer');
  await homePage.open();
  await dashboardPage.openFromNav();
  await expect(dashboardPage.jobRows.filter({ hasText: job.title })).toHaveCount(1);
});

test('TC_UI_29 HTML in a job title should be shown as text, not injected', async ({
  request, tokens, homePage,
}) => {
  // BUG-15: job.title is rendered with innerHTML, so markup in a title becomes real elements (XSS)
  const marker = `${PREFIX}xss_${Date.now()}`;
  const job = newJob({ title: `${marker}<img src=x onerror='window.__xss=1'>` });
  await createJob(request, tokens.employer, job);
  await homePage.open();
  await homePage.search(marker);
  await expect(homePage.cardByTitle(marker)).toHaveCount(1);
  await expect(homePage.injectedImageInTitle(marker)).toHaveCount(0);
});