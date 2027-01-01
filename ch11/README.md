# Migrating Historical Message Parts

Open start with Node.js 26.15.0. Run npm ci and npm run seed. For a chapter 10 transfer, first use npm run import -- ../../ch10/start/out/case.json. A direct start selects O-102. Start npm run dev -- --port 3511 and open the printed local address. Select O-101 and old. Read the saved and live revisions on the same card. Use another terminal in start for the commands below.

| File | Listing | Run |
| --- | --- | --- |
| history.ts | 11.1 | npm run example -- versions O-101 |
| history.ts | 11.2 | npm run example -- formats O-101 |
| reader.ts | 11.3 | npm run example -- access O-101 |

Use node admin.ts revoke, reload, and restore with node admin.ts restore. Run npm test. Stop the server with Ctrl+C. npm run fresh makes an independent directory without answers or database. Install and seed inside it. From the code directory node tests/ch11.mjs checks both reference solutions. Back in the original start run npm run export for chapter 12.
