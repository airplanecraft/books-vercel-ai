# Vercel AI SDK, Step by Step

Clone [the companion repository](https://github.com/airplanecraft/books-vercel-ai) or use **Code → Download ZIP**. The same labs accompany the book as `vercel-ai-sdk-labs.zip`. The examples use fictional insurance records. Keep the servers on your own computer and use only the supplied data. You do not need an API key or a paid account.

Use Node.js 26.15.0 and the npm that ships with it. If you downloaded a ZIP, extract it. Open the folder containing this file. Each start directory has a separate lockfile. Installation needs internet access unless the packages are cached.

## Follow an order into a request

In a terminal, run these commands from the directory containing this README.

```sh
cd ch01/start
npm ci
npm test
npm run dev
```

Visit the local address the terminal prints. Try O-101 and O-102, then a missing order. Stop the server with Ctrl+C. Stay in ch01/start.

```sh
npm run export
cd ../../ch02/start
npm ci
npm run import -- ../../ch01/start/out/case.json
npm run example
npm test
```

The exporter writes a fixed teaching case for O-102 regardless of your last lookup. To start directly in Chapter 2, enter a fresh ch02/start, run `npm ci` and `npm run example`. The built-in case supplies the same order number. Follow each chapter README for the exercises. Keep your original ZIP so you can extract an untouched copy.

The code is licensed under the MIT License. See LICENSE. The book is distributed separately.

## After attempting the exercises

Run `npm ci` inside `ch01/solution` and `ch02/start`. From the directory containing this README, run `node tests/solutions.mjs`. These checks run the supplied reference solutions. To check your own attempt, compare the request and response you recorded with the exercise criteria in the book.

## Continue from Chapter 3

Open each chapter README before starting its server. Run `npm ci` inside the new chapter's start directory. Use `npm run import` with the previous export as shown in the chapter, then `npm test`. Only the order number and format version travel between labs. Stop the server before switching chapters. Run `npm run export` in the original start directory when you finish.

After attempting the exercises, check the reference solutions from this folder with the matching test file, for example `node tests/ch03.mjs`.

## Pick a lab

| Chapters | What to try | What to observe |
| --- | --- | --- |
| 1–3 | Change orders, then interrupt a streamed reply | A successful status code can accompany an incomplete sentence. |
| 4–6 | Retry a question and look up the same order from two sessions | A message ID identifies a question. The server decides which records are visible. |
| 7–9 | Change a policy date, limit a tool loop, then decline a refund request | A reference must match the policy. A declined request leaves no registration. |
| 10–12 | Restart the server, reopen an old card and disconnect a reader | Stored messages, current access and live progress have different lifetimes. |
| 13–15 | Race two decisions, compare payments and grade a past reply | Count registrations separately from transfers. Check the evidence available at reply time. |
| 16–18 | Run a browser test, rehearse an upgrade and build the final console | Reopen the records independently and compare them with the interface. |

The two command-line projects in `ch06/standalone/lookup` and `ch08/standalone/loop` can travel on their own. Copy one of those directories elsewhere, open a terminal there and run `npm ci` and `npm start`. The local examples use fabricated records.

From Chapter 10 onward, read the chapter's setup instructions before starting a server. Initialize a new working database once with `npm run seed` where directed. For a new attempt, use a separate copy. Never copy a live database into another chapter. Keep generated files in their original directories until you have checked the result. Avoid using actual credentials, customer data or payment services.
