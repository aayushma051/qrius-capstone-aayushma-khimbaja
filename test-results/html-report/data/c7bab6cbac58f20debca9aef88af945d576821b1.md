# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accessibility\a11y.spec.ts >> TC_A11Y_06 the modal image has an alt attribute
- Location: tests\accessibility\a11y.spec.ts:32:1

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: locator('#jobModal img')
Expected pattern: /.*/
Error: strict mode violation: locator('#jobModal img') resolved to 2 elements:
    1) <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%23005AF4'/%3E%3C/svg%3E"/> aka getByRole('img').nth(1)
    2) <img src="x" onerror="window.__xss=1"/> aka locator('h2').getByRole('img')

Call log:
  - Expect "toHaveAttribute" locator('#jobModal img') with timeout 5000ms
  - waiting for locator('#jobModal img')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - navigation [ref=e2]:
    - link "Dai Hire Me" [ref=e3]:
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
        - generic [ref=e18]: "40"
        - generic [ref=e19]: Open Jobs
      - generic [ref=e20]:
        - generic [ref=e21]: "5"
        - generic [ref=e22]: Companies
      - generic [ref=e23]:
        - generic [ref=e24]: "28"
        - generic [ref=e25]: Applications
      - generic [ref=e26]:
        - generic [ref=e27]: "48"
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
            - option "All Categories" [selected]
            - option "Quality Assurance"
            - option "Development"
            - option "DevOps"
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
      - generic [ref=e40]:
        - button "View test_aayushma_xss_1795854122970<img src=x onerror='window.__xss=1'> at test_aayushma_company" [active] [ref=e41] [cursor=pointer]:
          - generic [ref=e42]:
            - heading "test_aayushma_xss_1795854122970" [level=3] [ref=e43]
            - generic [ref=e45]: test_aayushma_company
            - generic [ref=e46]:
              - generic [ref=e47]: Kathmandu
              - generic [ref=e48]: full-time
              - generic [ref=e49]: Quality Assurance
          - generic [ref=e50]:
            - text: NPR 30,000 - 50,000
            - generic [ref=e51]: per month
        - button "View test_aayushma_job_1795854120715_917979_3 at test_aayushma_company" [ref=e52] [cursor=pointer]:
          - generic [ref=e53]:
            - heading "test_aayushma_job_1795854120715_917979_3" [level=3] [ref=e54]
            - generic [ref=e55]: test_aayushma_company
            - generic [ref=e56]:
              - generic [ref=e57]: Kathmandu
              - generic [ref=e58]: full-time
              - generic [ref=e59]: Quality Assurance
          - generic [ref=e60]:
            - text: NPR 30,000 - 50,000
            - generic [ref=e61]: per month
        - button "View test_aayushma_ui_job_1795854117731 at test_aayushma_company" [ref=e62] [cursor=pointer]:
          - generic [ref=e63]:
            - heading "test_aayushma_ui_job_1795854117731" [level=3] [ref=e64]
            - generic [ref=e65]: test_aayushma_company
            - generic [ref=e66]:
              - generic [ref=e67]: Kathmandu
              - generic [ref=e68]: full-time
              - generic [ref=e69]: Quality Assurance
          - generic [ref=e70]:
            - text: Negotiable
            - generic [ref=e71]: per month
        - button "View test_aayushma_job_1795854114118_935641_1 at test_aayushma_company" [ref=e72] [cursor=pointer]:
          - generic [ref=e73]:
            - heading "test_aayushma_job_1795854114118_935641_1" [level=3] [ref=e74]
            - generic [ref=e75]: test_aayushma_company
            - generic [ref=e76]:
              - generic [ref=e77]: Kathmandu
              - generic [ref=e78]: full-time
              - generic [ref=e79]: Quality Assurance
          - generic [ref=e80]:
            - text: NPR 30,000 - 50,000
            - generic [ref=e81]: per month
        - button "View test_aayushma_job_1795854103940_266232_1_edited at test_aayushma_company" [ref=e82] [cursor=pointer]:
          - generic [ref=e83]:
            - heading "test_aayushma_job_1795854103940_266232_1_edited" [level=3] [ref=e84]
            - generic [ref=e85]: test_aayushma_company
            - generic [ref=e86]:
              - generic [ref=e87]: Kathmandu
              - generic [ref=e88]: full-time
              - generic [ref=e89]: Quality Assurance
          - generic [ref=e90]:
            - text: NPR 30,000 - 50,000
            - generic [ref=e91]: per month
      - generic [ref=e92]:
        - button "Prev" [disabled] [ref=e93]
        - button "1" [ref=e94] [cursor=pointer]
        - button "2" [ref=e95] [cursor=pointer]
        - button "3" [ref=e96] [cursor=pointer]
        - button "4" [ref=e97] [cursor=pointer]
        - button "5" [ref=e98] [cursor=pointer]
        - button "6" [ref=e99] [cursor=pointer]
        - button "7" [ref=e100] [cursor=pointer]
        - button "8" [ref=e101] [cursor=pointer]
        - button "Next" [ref=e102] [cursor=pointer]
  - dialog [ref=e103]:
    - generic [ref=e104]:
      - button "Close" [ref=e105] [cursor=pointer]: ×
      - generic [ref=e106]:
        - heading "test_aayushma_xss_1795854122970" [level=2] [ref=e108]
        - generic [ref=e110]: test_aayushma_company | Kathmandu
        - generic [ref=e111]:
          - generic [ref=e112]: full-time
          - generic [ref=e113]: Quality Assurance
          - generic [ref=e114]: open
        - paragraph [ref=e115]: NPR 30,000 - 50,000 / month
        - generic [ref=e116]:
          - heading "Description" [level=4] [ref=e117]
          - paragraph [ref=e118]: Automated test job description
        - generic [ref=e119]:
          - heading "Requirements" [level=4] [ref=e120]
          - paragraph [ref=e121]: Automated test requirements
        - paragraph [ref=e122]:
          - link "Login as a job seeker" [ref=e123]:
            - /url: "#"
          - text: to apply
  - contentinfo [ref=e125]:
    - paragraph [ref=e126]: Dai Hire Me | Qrius QA Automation Capstone Project | Built with ❤ in Nepal
    - paragraph [ref=e127]: For educational purposes only. All company names are used for context.
```

# Test source

```ts
  1  | import { test, expect } from '../fixtures';
  2  | 
  3  | // ---- axe-core scans (WCAG 2.0/2.1 A and AA) ----
  4  | test('TC_A11Y_01 home page has no WCAG A/AA violations', async ({ homePage }) => {
  5  |   await homePage.open();
  6  |   expect(await homePage.scanWcag()).toEqual([]);
  7  | });
  8  | 
  9  | test('TC_A11Y_02 login page has no WCAG A/AA violations', async ({ loginPage }) => {
  10 |   await loginPage.open();
  11 |   expect(await loginPage.scanWcag()).toEqual([]);
  12 | });
  13 | 
  14 | test('TC_A11Y_03 register page has no WCAG A/AA violations', async ({ registerPage }) => {
  15 |   await registerPage.open();
  16 |   expect(await registerPage.scanWcag()).toEqual([]);
  17 | });
  18 | 
  19 | test('TC_A11Y_04 job detail modal has no WCAG A/AA violations', async ({ homePage }) => {
  20 |   await homePage.open();
  21 |   await homePage.openFirstJob();
  22 |   expect(await homePage.scanWcag()).toEqual([]);
  23 | });
  24 | 
  25 | // ---- Manual checks that expose specific defects (EXPECTED TO FAIL) ----
  26 | test('TC_A11Y_05 search box has a real label, not just a placeholder', async ({ homePage }) => {
  27 |   // BUG-16: the search input relies on its placeholder only
  28 |   await homePage.open();
  29 |   expect(await homePage.searchInputHasExplicitLabel()).toBe(true);
  30 | });
  31 | 
  32 | test('TC_A11Y_06 the modal image has an alt attribute', async ({ homePage }) => {
  33 |   // BUG-17: the image in the job modal has no alt attribute
  34 |   await homePage.open();
  35 |   await homePage.openFirstJob();
> 36 |   await expect(homePage.modalImage).toHaveAttribute('alt', /.*/);
     |                                     ^ Error: expect(locator).toHaveAttribute(expected) failed
  37 | });
  38 | 
  39 | test('TC_A11Y_07 modal headings do not skip levels', async ({ homePage }) => {
  40 |   // BUG-18: the modal goes from h2 straight to h4
  41 |   await homePage.open();
  42 |   await homePage.openFirstJob();
  43 |   const levels = await homePage.modalHeadingLevels();
  44 |   for (let i = 1; i < levels.length; i++) {
  45 |     expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
  46 |   }
  47 | });
  48 | 
  49 | test('TC_A11Y_08 the dialog has an accessible name', async ({ homePage }) => {
  50 |   // BUG-19: role=dialog has no aria-label or aria-labelledby
  51 |   await homePage.open();
  52 |   await homePage.openFirstJob();
  53 |   await expect(homePage.modal).toHaveAccessibleName(/.+/);
  54 | });
  55 | 
  56 | // ---- Checks that should pass ----
  57 | test('TC_A11Y_09 login form fields have accessible names', async ({ loginPage }) => {
  58 |   await loginPage.open();
  59 |   await expect(loginPage.emailInput).toHaveAccessibleName('Email');
  60 |   await expect(loginPage.passwordInput).toHaveAccessibleName('Password');
  61 | });
  62 | 
  63 | test('TC_A11Y_10 the Login link works with the keyboard', async ({ homePage, loginPage }) => {
  64 |   await homePage.open();
  65 |   await homePage.navLogin.press('Enter');
  66 |   await expect(loginPage.authHeading).toHaveText('Welcome Back');
  67 | });
  68 | 
  69 | test('TC_A11Y_11 the page declares a language and a title', async ({ homePage }) => {
  70 |   await homePage.open();
  71 |   expect(await homePage.documentLanguage()).toBe('en');
  72 |   await expect(homePage.page).toHaveTitle('Dai Hire Me');
  73 | });
```