# Concurrent Decisions and Idempotency

In start use Node 26.15.0. Run `npm ci`, `npm run seed`, and optionally `npm run import -- ../../ch12/start/out/case.json`. With no import the order is O-102. Run `npm run example -- travel` and `npm run dev -- --port 3513`. Sign in locally. Duplicate the tab and submit both R-17 cards, delaying the earlier attempt. Compare changed counts and registration numbers. R-18 is a second application on the same policy.

| File | Listing | Check |
| --- | --- | --- |
| store.ts | 13.1 | Unique request, signed-in owner |
| decision.ts | 13.2 | Stale revision refused |
| app/api/decision/route.ts | 13.3 | Two concurrent submissions |
| example.ts | 13.4 | Different attempts and applications |

Run `npm run example -- status` against the active database. The stale and retry examples each use an isolated in-memory database. Restart the server in the same directory to read the durable row. Run `npm test`, then `npm run fresh` for an unanswered practice copy. From the code root run `node tests/ch13.mjs` for the reference checks. Return to the original start and run `npm run export` to pass the order to chapter 14.
