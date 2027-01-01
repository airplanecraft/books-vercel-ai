# Persisting Conversations with SQLite

In start, use Node.js 26.15.0 and run npm ci, then npm run placement. Optionally import with npm run import -- ../../ch09/start/out/case.json. The default order is O-102. Read the table definitions, then run npm run seed once and npm run dev -- --port 3510. Open localhost:3510.

| File | Listing | Task |
| --- | --- | --- |
| store.ts | 10.1 | Inspect the tables before seeding. |
| turn.ts | 10.2 | Save both messages on completion. |
| store.ts | 10.3 | Write the proposal with the transcript. |
| store.ts | 10.4 | Load validated history for one account. |

Save turn, register, restart the server in the same directory and reload. Inspect both the messages and registration, then switch lab account and inspect O-101. The network response should be 404. Run npm run example -- restart or npm run example -- damage in a second terminal. Each example uses a temporary database. Run npm test for the automated checks. npm run fresh prints a new practice directory. Install its dependencies separately. Solutions live in start/solutions. From the code root run node tests/ch10.mjs to verify them. Return to ch10/start and run npm run export for Chapter 11.
