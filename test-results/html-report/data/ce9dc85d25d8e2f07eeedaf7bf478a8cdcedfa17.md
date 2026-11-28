# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\jobs.ui.spec.ts >> TC_UI_20 changing a filter while on page 2 should still show results
- Location: tests\ui\jobs.ui.spec.ts:98:1

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('#jobList .job-card')
Expected: 1
Received: 0
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" locator('#jobList .job-card') with timeout 5000ms
  - waiting for locator('#jobList .job-card')
    14 × locator resolved to 0 elements
       - unexpected value "0"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - link "Dai Hire Me" [ref=e3] [cursor=pointer]:
      - /url: "#"
      - text: Dai Hire
      - generic [ref=e4]: Me
    - generic [ref=e5]:
      - link "Jobs" [ref=e6] [cursor=pointer]:
        - /url: "#"
      - link "Login" [ref=e7] [cursor=pointer]:
        - /url: "#"
      - link "Sign Up" [ref=e8] [cursor=pointer]:
        - /url: "#"
  - main [ref=e9]:
    - generic [ref=e10]:
      - heading "Find Your Next Kaam" [level=1] [ref=e11]
      - paragraph [ref=e12]: Nepal's freshest job board. Discover opportunities at top companies across the valley and beyond.
      - generic [ref=e13]:
        - textbox "Search jobs, companies, skills..." [ref=e14]
        - button "Search" [ref=e15] [cursor=pointer]
    - generic [ref=e16]:
      - generic [ref=e17]:
        - generic [ref=e18]: "19"
        - generic [ref=e19]: Open Jobs
      - generic [ref=e20]:
        - generic [ref=e21]: "5"
        - generic [ref=e22]: Companies
      - generic [ref=e23]:
        - generic [ref=e24]: "17"
        - generic [ref=e25]: Applications
      - generic [ref=e26]:
        - generic [ref=e27]: "25"
        - generic [ref=e28]: Job Seekers
    - generic [ref=e29]:
      - search [ref=e30]:
        - generic [ref=e31]:
          - generic [ref=e32]: Filter by Location
          - combobox "Filter by location" [ref=e33]:
            - option "All Locations" [selected]
            - option "Kathmandu"
            - option "Lalitpur"
            - option "Remote"
        - generic [ref=e34]:
          - text: Type
          - combobox "Type" [ref=e35]:
            - option "All Types" [selected]
            - option "Full-time"
            - option "Part-time"
            - option "Contract"
            - option "Internship"
            - option "Remote"
        - generic [ref=e36]:
          - text: Category
          - combobox "Category" [ref=e37]:
            - option "All Categories"
            - option "Quality Assurance"
            - option "Development"
            - option "DevOps" [selected]
            - option "Data"
            - option "Marketing"
            - option "Business"
        - generic [ref=e38]:
          - text: Sort
          - combobox "Sort" [ref=e39]:
            - option "Newest" [selected]
            - option "Oldest"
            - 'option "Salary: High to Low"'
            - 'option "Salary: Low to High"'
      - generic [ref=e41]:
        - heading "No jobs found" [level=3] [ref=e42]
        - paragraph [ref=e43]: Try adjusting your filters
  - contentinfo [ref=e45]:
    - paragraph [ref=e46]: Dai Hire Me | Qrius QA Automation Capstone Project | Built with ❤ in Nepal
    - paragraph [ref=e47]: For educational purposes only. All company names are used for context.
```

# Test source

```ts
  3   | test('TC_UI_08 home page shows job cards and four statistics', async ({ homePage }) => {
  4   |   await homePage.open();
  5   |   await expect(homePage.jobCards).toHaveCount(5);
  6   |   await expect(homePage.statNumbers).toHaveCount(4);
  7   |   await expect(homePage.statNumbers.first()).toHaveText(/^\d+$/);
  8   | });
  9   | 
  10  | test('TC_UI_09 searching by title finds that job', async ({ homePage }) => {
  11  |   await homePage.open();
  12  |   await homePage.search('QA Automation Engineer');
  13  |   await expect(homePage.jobCards).toHaveCount(1);
  14  |   await expect(homePage.jobTitles.first()).toHaveText('QA Automation Engineer');
  15  | });
  16  | 
  17  | test('TC_UI_10 searching with no match shows the empty state', async ({ homePage }) => {
  18  |   await homePage.open();
  19  |   await homePage.search('zzzz_no_such_job_zzzz');
  20  |   await expect(homePage.emptyState).toContainText('No jobs found');
  21  | });
  22  | 
  23  | test('TC_UI_11 category filter shows only DevOps jobs', async ({ homePage }) => {
  24  |   await homePage.open();
  25  |   await homePage.filterCategory('DevOps');
  26  |   await expect(homePage.jobCards).toHaveCount(1);
  27  |   await expect(homePage.jobTitles.first()).toHaveText('DevOps Intern');
  28  | });
  29  | 
  30  | test('TC_UI_12 job type filter shows only internships', async ({ homePage }) => {
  31  |   await homePage.open();
  32  |   await homePage.filterType('internship');
  33  |   await expect(homePage.jobCards).toHaveCount(1);
  34  |   await expect(homePage.jobTitles.first()).toHaveText('DevOps Intern');
  35  | });
  36  | 
  37  | test('TC_UI_13 sorting by salary high to low shows Senior SDET first', async ({ homePage }) => {
  38  |   await homePage.open();
  39  |   await homePage.sortBy('salary_high');
  40  |   await expect(homePage.jobTitles.first()).toHaveText('Senior SDET');
  41  | });
  42  | 
  43  | test('TC_UI_14 pagination moves to page 2 with different jobs', async ({ homePage }) => {
  44  |   await homePage.open();
  45  |   await expect(homePage.prevButton).toBeDisabled();
  46  |   const firstPage = await homePage.jobTitles.allTextContents();
  47  |   await homePage.goToPage(2);
  48  |   const secondPage = await homePage.jobTitles.allTextContents();
  49  |   expect(secondPage.length).toBeGreaterThan(0);
  50  |   expect(secondPage[0]).not.toBe(firstPage[0]);
  51  | });
  52  | 
  53  | test('TC_UI_15 clicking a job opens the detail modal', async ({ homePage }) => {
  54  |   await homePage.open();
  55  |   await homePage.search('QA Automation Engineer');
  56  |   await homePage.openJob('QA Automation Engineer');
  57  |   await expect(homePage.modal).toBeVisible();
  58  |   await expect(homePage.modalTitle).toHaveText('QA Automation Engineer');
  59  |   await expect(homePage.modalContent).toContainText('Description');
  60  |   await expect(homePage.modalContent).toContainText('Requirements');
  61  | });
  62  | 
  63  | test('TC_UI_16 Escape and the close button both close the modal', async ({ homePage, page }) => {
  64  |   await homePage.open();
  65  |   await homePage.openFirstJob();
  66  |   await page.keyboard.press('Escape');
  67  |   await expect(homePage.modal).toBeHidden();
  68  |   await homePage.openFirstJob();
  69  |   await homePage.modalClose.click();
  70  |   await expect(homePage.modal).toBeHidden();
  71  | });
  72  | 
  73  | test('TC_UI_17 mobile layout keeps search usable without horizontal scroll', async ({ homePage, page }) => {
  74  |   await page.setViewportSize({ width: 375, height: 667 });
  75  |   await homePage.open();
  76  |   await homePage.search('QA Automation Engineer');
  77  |   await expect(homePage.jobCards).toHaveCount(1);
  78  |   await expect(homePage.searchButton).toBeVisible();
  79  |   await expect.poll(() => homePage.hasHorizontalScroll()).toBe(false);
  80  | });
  81  | 
  82  | // ---- Tests below are EXPECTED TO FAIL: each exposes a bug. Do not change them. ----
  83  | 
  84  | test('TC_UI_18 pressing Enter in the search box should run the search', async ({ homePage }) => {
  85  |   // BUG-11: the Enter-key listener is attached before the search box exists, so it never fires
  86  |   await homePage.open();
  87  |   await homePage.searchWithEnterKey('Senior SDET');
  88  |   await expect(homePage.jobCards).toHaveCount(1);
  89  | });
  90  | 
  91  | test('TC_UI_19 a focused job card should open with the Enter key', async ({ homePage }) => {
  92  |   // BUG-12: cards have tabindex and role=button but no keyboard handler
  93  |   await homePage.open();
  94  |   await homePage.jobCards.first().press('Enter');
  95  |   await expect(homePage.modal).toBeVisible();
  96  | });
  97  | 
  98  | test('TC_UI_20 changing a filter while on page 2 should still show results', async ({ homePage }) => {
  99  |   // BUG-13: currentPage is not reset when a filter changes, so page 2 of a 1-result filter is empty
  100 |   await homePage.open();
  101 |   await homePage.goToPage(2);
  102 |   await homePage.filterCategory('DevOps');
> 103 |   await expect(homePage.jobCards).toHaveCount(1);
      |                                   ^ Error: expect(locator).toHaveCount(expected) failed
  104 | });
```