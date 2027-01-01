# Text Generation with generateText

Use Node.js 26.15.0. From `ch02/start` run `npm ci`. For the chapter 1 export run `npm run import -- ../../ch01/start/out/case.json`. Skip import for the built-in O-102. Run `npm run dev` and open the printed local address. Keep this terminal open. Use a second terminal in the same directory for the examples.

| File | Listing | Task | Command |
| --- | --- | --- | --- |
| model.ts | 2.1 | Plain string | `npm run example -- plain` |
| model.ts | 2.2 | Explicit user | `npm run example -- one` |
| model.ts | 2.3 | Fixed reply | `npm run example` |
| model.ts | 2.4 | Recorded instruction | `npm run example -- French` |
| provider.ts | 2.5 | Missing setting | `npm run example -- b LOCAL_ADDRESS` |
| provider.ts | 2.6 | Local echo | `npm run example -- a LOCAL_ADDRESS` |

Expect `system "Reply in French"` for the French command. Replace LOCAL_ADDRESS with the exact local address printed by the server. For 2.6, set `DESK_MODEL=desk-small` in `.env` beside package.json, then change a to b. Change the value to desk-large and repeat. Remove the setting and repeat for 2.5. No API key or external endpoint is needed.

Run `npm test` for four checks. Stop the server with Ctrl+C. Use `npm run exercise` to run exercise.ts. The full package includes solutions/order.ts and solutions/mail.ts. Run `node --test solutions/verify.ts` to check those answers. The separate solution folder runs the email example with `npm ci` and `npm run exercise` from that folder.

Run `npm run fresh` before editing for a separate practice copy without answers. Run `npm ci` inside the new folder. Return to start and run `npm run export` to write out/case.json for chapter 3.
