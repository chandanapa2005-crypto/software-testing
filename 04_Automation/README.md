# CampusPe public smoke automation

These Playwright tests cover publicly accessible UI, client-side form validation, responsive overflow, and keyboard dismissal. They do not submit credentials, create accounts, upload files, or apply for opportunities. One invalid sign-in attempt was inspected manually; retries were stopped after the UI displayed a rate-limit warning.

## Requirements

- Node.js 20+
- Google Chrome and Microsoft Edge installed (the config runs the suite in both)
- Network access to `https://preprod-5927.campuspe.com/`

## Run

```powershell
npm install
npm test
```

To write the HTML report:

```powershell
npm run test:report
```

The report is written under `results/html/`. Override the pre-production URL only when you have authorization:

```powershell
$env:CAMPUSPE_BASE_URL = "https://preprod-5927.campuspe.com/"
npm test
```

Latest recorded run: see the generated report at `results/html/index.html`. Each test runs in Chrome and Edge. No valid account credentials were used.

## Scope and limitations

The tests assert public landing-page and dialog content, malformed email client validation, viewport overflow, and basic keyboard traversal. They do not prove successful authentication, server-side registration validation, role authorization, real search results, data persistence, or application submission. Those require an authorized synthetic account and must be run only with permission. The suite does not attempt to register or submit account data.
