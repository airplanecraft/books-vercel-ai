# Rehearsing a local Next.js upgrade

From start, with Node 26.15.0, run npm ci and optionally import the previous case before the first seed. Run npm run seed, npm run build, then npm start. Open localhost:3517. Compare the question and registration count. Stop the server before each copy operation. The entire rehearsal is local and requires one operator and no concurrent writes.

| Source | Listing | Command |
| --- | --- | --- |
| config-check.ts | 17.1 | node config-check.ts |
| messages.ts | 17.2 | npm run upgrade:check |
| storage.ts | 17.3 | npm run example -- inspect |
| upgrade.ts | 17.4 | npm run restore:copy |
| inventory.ts | 17.5 | npm run inventory |

After checking the upgrade, restart with npm start and view both messages. In another terminal run npm run example -- reverse (expected refusal). Stop the server. Run npm run example -- fault (expected refusal), npm run restore:copy, and npm start. Confirm one old question, D-17 revision 1 in the inspection, zero registrations. Stop the server. Return to the original start folder for npm run export. Run npm test for the isolated round trip. From code run node tests/ch17.mjs to check both worked exercises.

The immutable shipped fixture is fixtures/v1.sqlite. The first seed creates out/original.sqlite for the selected order. Candidate and recovery files live in distinct out/run-* directories. Run npm run fresh to create an independent practice directory and install dependencies there.
