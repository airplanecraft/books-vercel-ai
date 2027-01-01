# Chapter 5 · Structured Output with Zod

In start or solution, use Node 26.15.0 and run `npm ci`. The first install needs internet access. Everything below uses local data.

| File | Listing | Task | Command |
|---|---|---|---|
| intent.ts | 5.1, 5.2, 5.3 | Check a proposed application | npm run example -- shape |
| intent.ts | 5.4 | Read the checked object | npm run example -- normal |
| intent.ts | 5.5 | Omit the end date | npm run example -- missing |
| intent.ts | 5.6 | Compare the dates | npm run example -- reversed |
| app/api/intent/route.ts | 5.7 | Inspect the response | npm run dev |

Expect `kind apply` followed by `display Check dates` for reversed. Select unclear on the local page and press Inspect. Stop with Ctrl+C. More terminal cases are same, unclear, lookup and advice.

Run these individually in start. Skip import for the built-in O-102.

```bash
npm run import -- ../../ch04/start/out/case.json
npm run dev
npm run dev -- --port 3506
npm run example -- shape
npm run example -- normal
npm run example -- missing
npm run example -- prose
npm run example -- reversed
npm run example -- same
npm run example -- unclear
npm run example -- lookup
npm test
npm run fresh
npm run exercise
node shift.ts
node solutions/lookup.ts
node solutions/shift.ts
node ../../tests/ch05.mjs
npm run export
```

Use the second dev command only if the first port is busy. Run fresh before editing for a separate practice directory, then install there. Exercise 1 starts in exercise.ts. Create shift.ts yourself for exercise 2. Compare with solutions after both attempts. Keep start/out/case.json for chapter 6.
