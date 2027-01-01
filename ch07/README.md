# Policy Retrieval and Generative UI

From ch07/start with Node.js 26.15.0, run `npm ci`. Start directly with the built-in O-102, or run `npm run import` for ../../ch06/start/out/case.json and check the import message. Run `npm run example` for the selected case. Explicit example arguments affect only one run.

| File | Listing | Check |
| --- | --- | --- |
| retrieve.ts | 7.1 | `npm run example -- O-101 2027-03-31` then change to 2027-04-01 |
| answer.ts | 7.2 | `npm run example -- O-101 2028-01-01` |
| answer.ts | 7.3 | `npm run example -- O-101 2027-04-01 stale` |
| parts.ts | 7.4 | `npm test` checks the types and lookup cases |
| app/api/chat/route.ts | 7.5 | `npm run dev -- --port 3507` and submit the lookup |
| app/api/chat/route.ts | 7.6 | Choose Timeout, retry normally, then use Back to lookup |
| history.ts | 7.7 | `node history.ts` checks a prior card |

Open the address printed by Next.js. Expect H-11 on April 1 for the Home sample and T-21 for the Travel order. Stop with Ctrl+C. Run `npm run fresh` and install with `npm ci` in the printed practice folder. Reference programs are solutions/edition.ts and solutions/quote.ts in the original starter. From code run `node tests/ch07.mjs` to check both. In the original ch07/start run `npm run export` for chapter 8.
