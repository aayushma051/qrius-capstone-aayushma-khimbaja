# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accessibility\a11y.spec.ts >> TC_A11Y_01 home page has no WCAG A/AA violations
- Location: tests\accessibility\a11y.spec.ts:4:1

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "color-contrast (serious) on 33 element(s)",
+   "label-content-name-mismatch (serious) on 5 element(s)",
+ ]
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
        - generic [ref=e18]: "9"
        - generic [ref=e19]: Open Jobs
      - generic [ref=e20]:
        - generic [ref=e21]: "4"
        - generic [ref=e22]: Companies
      - generic [ref=e23]:
        - generic [ref=e24]: "10"
        - generic [ref=e25]: Applications
      - generic [ref=e26]:
        - generic [ref=e27]: "6"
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
        - button "View sc at F1Soft International" [ref=e41] [cursor=pointer]:
          - generic [ref=e42]:
            - heading "sc" [level=3] [ref=e43]
            - generic [ref=e44]: F1Soft International
            - generic [ref=e45]:
              - generic [ref=e46]: Bhaktapur
              - generic [ref=e47]: full-time
              - generic [ref=e48]: wdw
          - generic [ref=e49]:
            - text: NPR 2,000 - 20
            - generic [ref=e50]: per month
        - button "View Junior Software Developer at Leapfrog Technology" [ref=e51] [cursor=pointer]:
          - generic [ref=e52]:
            - heading "Junior Software Developer" [level=3] [ref=e53]
            - generic [ref=e54]: Leapfrog Technology
            - generic [ref=e55]:
              - generic [ref=e56]: Lalitpur
              - generic [ref=e57]: full-time
              - generic [ref=e58]: Development
              - generic [ref=e59]: "Deadline: 12/15/2026"
          - generic [ref=e60]:
            - text: NPR 45,000 - 65,000
            - generic [ref=e61]: per month
        - button "View Manual QA Tester at Daraz Nepal" [ref=e62] [cursor=pointer]:
          - generic [ref=e63]:
            - heading "Manual QA Tester" [level=3] [ref=e64]
            - generic [ref=e65]: Daraz Nepal
            - generic [ref=e66]:
              - generic [ref=e67]: Kathmandu
              - generic [ref=e68]: full-time
              - generic [ref=e69]: Quality Assurance
              - generic [ref=e70]: "Deadline: 12/20/2026"
          - generic [ref=e71]:
            - text: NPR 35,000 - 50,000
            - generic [ref=e72]: per month
        - button "View DevOps Intern at Cotiviti Nepal" [ref=e73] [cursor=pointer]:
          - generic [ref=e74]:
            - heading "DevOps Intern" [level=3] [ref=e75]
            - generic [ref=e76]: Cotiviti Nepal
            - generic [ref=e77]:
              - generic [ref=e78]: Lalitpur
              - generic [ref=e79]: internship
              - generic [ref=e80]: DevOps
              - generic [ref=e81]: "Deadline: 12/10/2026"
          - generic [ref=e82]:
            - text: NPR 20,000 - 25,000
            - generic [ref=e83]: per month
        - button "View QA Automation Engineer at F1Soft International" [ref=e84] [cursor=pointer]:
          - generic [ref=e85]:
            - heading "QA Automation Engineer" [level=3] [ref=e86]
            - generic [ref=e87]: F1Soft International
            - generic [ref=e88]:
              - generic [ref=e89]: Kathmandu
              - generic [ref=e90]: full-time
              - generic [ref=e91]: Quality Assurance
              - generic [ref=e92]: "Deadline: 12/31/2026"
          - generic [ref=e93]:
            - text: NPR 60,000 - 90,000
            - generic [ref=e94]: per month
      - generic [ref=e95]:
        - button "Prev" [disabled] [ref=e96]
        - button "1" [ref=e97] [cursor=pointer]
        - button "2" [ref=e98] [cursor=pointer]
        - button "Next" [ref=e99] [cursor=pointer]
  - contentinfo [ref=e101]:
    - paragraph [ref=e102]: Dai Hire Me | Qrius QA Automation Capstone Project | Built with ❤ in Nepal
    - paragraph [ref=e103]: For educational purposes only. All company names are used for context.
```

# Test source

```ts
  1  | import { test, expect } from '../fixtures';
  2  | 
  3  | // ---- axe-core scans (WCAG 2.0/2.1 A and AA) ----
  4  | test('TC_A11Y_01 home page has no WCAG A/AA violations', async ({ homePage }) => {
  5  |   await homePage.open();
> 6  |   expect(await homePage.scanWcag()).toEqual([]);
     |                                     ^ Error: expect(received).toEqual(expected) // deep equality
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
  36 |   await expect(homePage.modalImage).toHaveAttribute('alt', /.*/);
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