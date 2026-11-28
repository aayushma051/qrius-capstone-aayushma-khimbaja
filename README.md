# qrius-capstone-aayushmakhimbaja
# Qrius QA Automation Capstone: Dai Hire Me

Automated test suite for **Dai Hire Me**, a job board for Nepal (Node.js, Express, PostgreSQL, vanilla JS frontend).
Built with **Playwright + TypeScript** (strict mode) using the **Page Object Model**, plus **k6** for load testing.

## What is tested

| Dimension | Folder | Tools |
|---|---|---|
| UI | `tests/ui` | Playwright, page objects |
| API | `tests/api` | Playwright `request` |
| Database | `tests/db` | `pg` queries against PostgreSQL |
| Security | `tests/security` | Playwright `request`, forged JWTs, injection and XSS payloads |
| Accessibility | `tests/accessibility` | axe-core (WCAG 2.0/2.1 A and AA) plus manual checks |
| Performance | `tests/performance` | Playwright timing spec and k6 scripts |

Browsers: chromium, firefox and webkit (configured in `playwright.config.ts`).

## Project structure

```
playwright.config.ts
tsconfig.json
package.json
.env.example            template for local settings (copy to .env)
docs/                   test case document, release note, bug log
test-results/
  html-report/          latest HTML report
tests/
  ui/ api/ db/ security/ accessibility/ performance/
  pages/                page object classes (all selectors live here)
  fixtures/             test data factory, API helpers, DB helper, JWT helper, session helper
  global-teardown.ts    removes test-created data after the run
```

k6 scripts live in `tests/performance/` (`jobs-load-test.js`, `auth-load-test.js`, `spike-test.js`). They are JavaScript because k6 runs JavaScript and the provided Performance Testing Guide uses it.

## Prerequisites

- Node.js 18 or later
- PostgreSQL 14 or later
- Git
- k6 (only for the performance scripts): https://k6.io/docs/getting-started/installation/
- The Dai Hire Me application, running on http://localhost:3000

## Setup

1. Start the application first (in the app folder, not this one):
   ```bash
   npm install
   createdb -U postgres dai_hire_me
   npm run db:setup
   npm start
   ```
   Check http://localhost:3000/api/health returns `healthy`.

2. In this repository:
   ```bash
   npm install
   npx playwright install
   ```

3. Create your local settings file:
   ```bash
   cp .env.example .env        # Windows PowerShell: Copy-Item .env.example .env
   ```
   Then edit `.env` and set your real PostgreSQL password in `DATABASE_URL`. The `.env` file is ignored by git and must never be committed.

## Running the tests

```bash
npx playwright test                          # everything, all 3 browsers
npx playwright test --project=chromium       # one browser
npx playwright test tests/api                # one dimension
npx playwright test tests/ui --workers=1     # safer on slower machines
npm run report                               # open the HTML report
```

Run each dimension folder on its own if your machine struggles. Avoid `--headed` with many workers, because it can crash the browser.

### k6 performance scripts

```bash
k6 run tests/performance/jobs-load-test.js
k6 run tests/performance/auth-load-test.js
k6 run tests/performance/spike-test.js
```

## Test data and isolation

- Test-created data is prefixed with `test_aayushma_` (set by `TEST_PREFIX` in `.env`).
- `tests/global-teardown.ts` deletes that data after the run. Seed data is never touched.
- Do not call `/api/test/reset` during a run: it deletes every record with id above 10 and would remove data other tests are using.
- To restore the database to its original state, run `npm run db:setup` in the app folder.

## Expected failures

The application contains intentional bugs. Tests that expose a bug are written to assert the **correct** behaviour, so they **fail on purpose**. A failing test in the security, accessibility, UI, API or DB suites is usually a documented defect, not a problem with the framework. The bug list, with severity and steps, is in `docs/`.

## Test accounts

All seed accounts use the password `Test@123`.

| Role | Email |
|---|---|
| Admin | admin@daihireme.com |
| Employer | sita@techcorp.com |
| Job seeker | ram@gmail.com |

The other seed accounts are listed in `tests/fixtures/data.ts`.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `ECONNREFUSED` or `connection refused` | The app is not running. Start it with `npm start` in the app folder. |
| Database errors or `unhealthy` health check | Check PostgreSQL is running and `DATABASE_URL` in `.env` has the right password. |
| `ERR_INSUFFICIENT_RESOURCES` or `Target crashed` | Too many browsers at once. Use `--workers=1` and drop `--headed`. |
| `... is not a function` in a fixture | A file was not saved (0 bytes). Save it and re-run. |
| Port 3000 already in use | The app is probably already running. Check the health URL. |
