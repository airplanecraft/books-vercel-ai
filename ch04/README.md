# Chat State with useChat

Use Node 26.15.0. From start run `npm ci`. For chapter 3 data run
`npm run import -- ../../ch03/start/out/case.json` before starting.
Otherwise use the built-in sample. The mock works locally without credentials.
Run `npm run dev` and open the printed address. To select port 3504,
run `npm run dev -- --port 3504` instead.

| File under start | Listing | Action | Command |
|---|---|---|---|
| app/chat.tsx | 4.1 | Connect the hook | npm run dev |
| app/api/chat/route.ts | 4.2 | Return a UI stream | npm run dev |
| app/chat.tsx | 4.3 | Send a draft | npm run dev |
| app/chat.tsx | 4.4 | Show the text | npm run dev |
| app/api/chat/route.ts | 4.5, 4.6 | Check and convert input | npm run exercise |
| app/chat.tsx | 4.7 | Retry a failed send | npm run dev |

Check Fail next send, press Send and then Retry. Expect `ready · Questions 1`.
From a second terminal in start run `node probe.ts`, then `npm test`.
Use `npm run fresh` before editing for a practice copy. Install its dependencies
with `npm ci` before use. Use exercise.ts for exercise 1 and app/practice/page.tsx
at /practice for exercise 2. Reference answers in the original start directory:
`node solutions/size.ts` and solutions/lost.tsx (copy its contents into the practice
page and run `npm run dev` in the practice project). Run `node ../../tests/ch04.mjs`
from the original start to check both solutions. Stop the server with Ctrl+C.
From the original start use `npm run export` to save out/case.json.

For a separate completed project, open ch04/solution and run `npm ci`, then
`npm run exercise` for the two lengths or `npm run dev` for the lost property
chat. Append /practice to the printed address. Use only one server at a time.
