# Desk contract

Work in this directory. Start with npm ci, npm test, npm run seed and npm run dev -- --port 3518. In a second terminal here run npm run verify. The starter deliberately fails the first authenticated business check with HTTP 501. Implement business.mjs and the result card in app/desk.tsx. The verifier expects a database with an undecided R-17. For another attempt copy your current sources using npm run fresh, enter the printed directory, install and seed. The fixture cookies are public training inputs accepted only by this synthetic local app.

POST /api/desk reads a JSON object with op, order, id, rev, date or tick as applicable. Read identity from session(request). Missing session returns 401. Missing or unauthorized orders and requests return identical 404s. Fixture alpha maps to first and assigned seat-a, beta to second and seat-b, gamma to first and unassigned seat-b. Ignore client-supplied identities, seat, decision IDs, amounts and receipt strings. Check ownership before returning any data. Use a bound statement for every user value.

| Operation | Inputs | Output |
|---|---|---|
| quote | order, civil date YYYY-MM-DD | ref and text containing citation from matching product, edition and half-open date window, or 422 |
| card | order | migrated v2 card only if scoped to order |
| confirm | order, request id, revision | one durable 200 with receipt, otherwise 409 for stale or consumed |
| receipt | order, request id | decision and receipt, 404 until registered |
| evidence | order, request id, nonnegative integer tick | state, paid in integer cents or null on conflict |
| handoff | same as evidence | assigned seat only, state investigate at a conflict |

Use convertToModelMessages from ai on a UIMessage text part and render a labeled card. No external model. No record authorizes a bank transfer. A receipt proves local registration. Evidence concerns this single R-17 only. Tick 4 has settled S1 and accepted A2. Tick 5 adds settled S2. Tick 6 adds contradictory S3. All source data is synthetic. Receipts remain readable after restart.

| Table | Keys and meaning |
|---|---|
| orders | id, owner, policy, product, edition |
| clauses | product, edition, inclusive since, exclusive until, ref, instruction |
| requests | id, oid, current rev, unique decision, unique receipt |
| evidence | leg, amount in cents, tick, status, proof |
| assignments | request, assigned seat |
| cards | id, serialized body |

Old source is fixtures/v1.sqlite. Run npm run upgrade:check with the server stopped. Optional positional argument selects a different old file. out/drill/original.sqlite is the untouched backup. out/drill/active.sqlite is the migrated rehearsal copy. Start with npm run dev:copy -- --port 3518. Verify once, run npm run report, stop the app. npm run restore:copy restores only active.sqlite. Restart dev:copy to check that v2 code rejects v1 with 503. A fresh workspace starts a new drill. npm run export always writes the two-field order selection, independently of the audit report.
