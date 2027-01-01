# Chapter 1. Your First AI SDK Interface

Use Node.js 26.15.0 and npm. Open two terminals in start. Run npm ci in the first, then npm run dev. Open its Local address. Submit O-101 and look for O-101 / Travel. No account or key is needed.

| File | Listing | Use | Command |
|---|---|---|---|
| app/page.tsx | 1.1 | Submit a number and draw the card | npm run dev |
| app/api/order/route.ts | 1.2 | Read this customer's order | npm run dev |
| app/api/order/route.ts | 1.3 | Write a single SDK event | npm run dev |
| route.test.ts | | Compare route results in isolation | npm test |
| observations.md | | Fill in the exercise rows | npm run fresh |
| export.mjs | | Write the fixed chapter 2 input | npm run export |

In terminal two use npm test and npm run export. To verify the file run:

```sh
node -p "require('./out/case.json').orderId"
```

Stop the first terminal with Ctrl+C. If necessary restart with npm run dev -- --port 3271.

Use case-notes.md for the opening example and sample list. After the exercises, open solution as an independent project, run npm ci and npm test, then compare solution/observations.md. Run the two checks there:

```sh
node ../solutions/owner.mjs
node ../solutions/parcel.mjs
```
