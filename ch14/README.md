# Refund Receipts and Payment Evidence

From start run npm ci with Node.js 26.15.0. For a continuous run use npm run import before seeding. The built-in O-102 needs no import. Run npm run seed once and npm run dev -- --port 3514. Visit the printed local address. Use a second terminal in start.

| File | Listing | Command | Check |
| --- | --- | --- | --- |
| store.ts | 14.1 | npm run example -- lose | Recover REG-17 with npm run example -- lookup |
| evidence.ts | 14.2 | npm run example -- read 2 | Two accepted legs and zero settled cents |
| evidence.ts | 14.3 | npm run example -- read 4 | Duplicate leaves 6000 cents |
| evidence.ts | 14.4 | npm run example -- packet | Assigned seat sees A2, S2 and S3 |

On the page choose times 5 and 6. The time-3 read remains 6000 cents. The later reads show full and review. Run npm test for recovery and authorization checks. For exercises run npm run fresh, enter the printed folder and run npm ci. Return to start for npm run export. Keep out/case.json for chapter 15. To check the reference solutions from code run node tests/ch14.mjs.
