# Human Approval for Refund Requests

Use Node.js 26.15.0. In `ch09/start`, run `npm ci`. Optional handoff: `npm run import -- ../../ch08/start/out/case.json`. Direct entry uses O-102, Home. Run `npm run dev -- --port 3509`, open `localhost:3509` and choose Open local session. Propose, inspect the saved choice, then approve or decline. Change terms on a pending card to expire its revision. For a lost reply read the saved state before resuming. Restart clears the local sessions, quotes and receipts.

| File | Listing | Observation |
| --- | --- | --- |
| ledger.ts | 9.1 | The original owner, reason and amount live in one row. |
| engine.ts | 9.2 | needsApproval pauses a real SDK tool. |
| approval.tsx | 9.3 | Save the decision and explicitly resume. |
| ledger.ts | 9.4 | Only the first valid decision is accepted. |
| engine.ts | 9.5 | Resume the original history for the saved choice. |
| ledger.ts | 9.6 | Record a receipt after the final checks. |

In a second terminal in `ch09/start`, run `npm run example -- approve`. Also try decline, changed, late, forged and replay. Each command gets a new desk. Run `npm test` for the scenario checks. Run `npm run fresh` to create a separate practice directory. Inside the printed directory run `npm ci` and `node purchase.ts`, then edit purchase.ts for the exercises. From the companion code root, `node tests/ch09.mjs` checks both reference solutions after installation in ch09/start. Back in the original `ch09/start`, stop the server and use `npm run export` for chapter 10.
