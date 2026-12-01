# CampusPe QA Submission

Prepared 1 December 2026 for `https://preprod-5927.campuspe.com/`.

## Contents

- `01_Test_Plan.pdf` - risk-based scope, approach, environment, controls, and schedule.
- `02_Test_Cases_and_Execution.xlsx` - 91 test cases; one execution sheet.
- `03_Bug_Report.xlsx` and `03_Bug_Report/evidence/` - one confirmed low-severity copy defect and its screenshot.
- `04_Automation/` - nine Playwright UI checks, setup instructions, and config for Chrome and Edge.
- `05_API/` - Postman collection template and API status report. No API paths were guessed.
- `06_UI_UX_Findings.pdf` - one verified copy finding and untested areas.
- `07_QA_Summary.pdf` - reconciled execution totals and release recommendation.

## Execution truth

Public UI, responsive widths, keyboard traversal, malformed email, and one invalid synthetic sign-in were tested. No account was created, no valid credentials or personal data used, no direct API/Postman call made, no file uploaded, and no application sent. Workbook results: **91 total; 8 Pass; 0 Fail; 83 Blocked/not run**. “Blocked” means the test was not executed, not that the feature failed.

The only confirmed issue is BUG-001 (“global exposer” in a sample-card description), severity Low, priority P3. The screenshot is in `03_Bug_Report/evidence/BUG-001-card.png`.

## Case distribution

- Registration: 16
- Authentication: 7
- Profile: 10
- College discovery: 10
- Opportunity search: 13
- Applications: 9
- Session and access: 9
- Resume and hiring: 9
- Accessibility and compatibility: 8

## Automation

Follow `04_Automation/README.md`. Nine public/negative UI tests run in Chrome and Edge; the HTML execution report is at `04_Automation/results/html/index.html`. Coverage includes the landing page, role chooser, registration/sign-in dialogs, blank/invalid form states, one invalid login, viewport widths, and keyboard dismissal. Successful authentication and any state-changing journey require a reachable synthetic test account.

## API

See `05_API/API_Test_Report.md`. The Postman collection is intentionally empty because no authorized endpoint inventory was captured.

## Release status

**No-Go for production approval pending P1 execution and test-access provisioning.** This reflects insufficient verification rather than a demonstrated critical functional failure.
