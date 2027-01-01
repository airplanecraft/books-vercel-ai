# Recovering an Interrupted Chat

Use Node.js 26.15.0 in ch12/start. Run `npm ci` and `npm run seed` once. For the chapter 11 input run `npm run import -- ../../ch11/start/out/case.json`. The independent sample uses O-102. Start `npm run dev -- --port 3512`, open the printed address and keep a second terminal in the same start directory.

| File | Listing | Try |
| --- | --- | --- |
| transport.ts | 12.1 | `npm run example -- stop` |
| store.ts | 12.2 | `npm run example -- partial` |
| merge.ts | 12.3 | `npm run example -- replay` |
| buffer.ts | 12.4 | `npm run example -- timeout` |

Run attached, disconnect, stop, cancel, partial, bad, status, replay, expired and finish with the same example command. The bad and expired cases exit with errors. Refresh the page to see the stored record. Restart the server with the same database. The optional buffer and timeout cases use a simulated retention window.

Run `npm test` in start and `node tests/ch12.mjs` from the code root for both reference answers. Use `npm run fresh` before exercise edits and install and seed in the printed directory. Return to the original start and run `npm run export` for chapter 13.
