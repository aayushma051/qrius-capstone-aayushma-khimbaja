import { test, expect } from '../fixtures';

test('TC_UI_09 searching by title finds that job', async ({ homePage }) => {
  await homePage.open();
  await homePage.search('QA Automation Engineer');
  await expect(homePage.jobCards).toHaveCount(1);
  await expect(homePage.jobTitles.first()).toHaveText('QA Automation Engineer');
});

test('TC_UI_11 category filter shows only DevOps jobs', async ({ homePage }) => {
  await homePage.open();
  await homePage.filterCategory('DevOps');
  await expect(homePage.jobCards).toHaveCount(1);
  await expect(homePage.jobTitles.first()).toHaveText('DevOps Intern');
});

test('TC_UI_14 pagination moves to page 2 with different jobs', async ({ homePage }) => {
  await homePage.open();
  await expect(homePage.prevButton).toBeDisabled();
  const firstPage = await homePage.jobTitles.allTextContents();
  await homePage.goToPage(2);
  const secondPage = await homePage.jobTitles.allTextContents();
  expect(secondPage.length).toBeGreaterThan(0);
  expect(secondPage[0]).not.toBe(firstPage[0]);
});

test('TC_UI_15 clicking a job opens the detail modal', async ({ homePage }) => {
  await homePage.open();
  await homePage.search('QA Automation Engineer');
  await homePage.openJob('QA Automation Engineer');
  await expect(homePage.modal).toBeVisible();
  await expect(homePage.modalTitle).toHaveText('QA Automation Engineer');
  await expect(homePage.modalContent).toContainText('Description');
  await expect(homePage.modalContent).toContainText('Requirements');
});

test('TC_UI_17 mobile layout keeps search usable without horizontal scroll', async ({ homePage, page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await homePage.open();
  await homePage.search('QA Automation Engineer');
  await expect(homePage.jobCards).toHaveCount(1);
  await expect(homePage.searchButton).toBeVisible();
  await expect.poll(() => homePage.hasHorizontalScroll()).toBe(false);
});

// ---- Tests below are EXPECTED TO FAIL: each exposes a bug. Do not change them. ----

test('TC_UI_18 pressing Enter in the search box should run the search', async ({ homePage }) => {
  // BUG-11: the Enter-key listener is attached before the search box exists, so it never fires
  await homePage.open();
  await homePage.searchWithEnterKey('Senior SDET');
  await expect(homePage.jobCards).toHaveCount(1);
});

test('TC_UI_19 a focused job card should open with the Enter key', async ({ homePage }) => {
  // BUG-12: cards have tabindex and role=button but no keyboard handler
  await homePage.open();
  await homePage.jobCards.first().press('Enter');
  await expect(homePage.modal).toBeVisible();
});

test('TC_UI_20 changing a filter while on page 2 should still show results', async ({ homePage }) => {
  // BUG-13: currentPage is not reset when a filter changes, so page 2 of a 1-result filter is empty
  await homePage.open();
  await homePage.goToPage(2);
  await homePage.filterCategory('DevOps');
  await expect(homePage.jobCards).toHaveCount(1);
});
