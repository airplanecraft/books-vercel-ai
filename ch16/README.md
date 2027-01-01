# Regression Tests for AI Interfaces

Using Node 26.15.0, enter ch16/start and run npm ci. Optionally import the chapter 15 case with `npm run import -- ../../ch15/start/out/case.json`. The independent sample starts with O-102. Use `npm run seed` once, then `npm run dev -- --port 3516`. Open localhost:3516. The selector opens four separate fixtures for Travel O-101. Keep the server running for manual checks. Use a second terminal in the same folder.

| Source | Listing | Run |
| --- | --- | --- |
| lookup.ts | 16.1 | npm run example -- lookup |
| lab.test.ts | 16.2 | npm test |
| turn.ts | 16.3 | npm run example -- before |
| tests/support.spec.ts | 16.4 | npm run e2e |
| tests/support.spec.ts | 16.5 | npm run e2e |
| store.ts | 16.6 | npm run example -- duplicate |

Install the bundled driver's browser using `npx playwright install chromium`. The E2E command launches a temporary loopback server with a separate database. Expect two replies and one row in normal, zero rows before, one row after and a detected defect with two rows in duplicate. See out/detected-trace.json. The lab intentionally keeps the defective duplicate scenario available for retesting.

Run `node invoice.ts` for the invoice starter. A fresh practice folder from `npm run fresh` requires its own npm ci and seed. Stop the manual server with Ctrl+C. Return to the original start for `npm run export`. The full package has two worked answers under solutions. To check both from the code directory, run `node tests/ch16.mjs`.
