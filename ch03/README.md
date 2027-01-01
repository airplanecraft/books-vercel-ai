# Streaming Text with streamText

Use Node.js 26.15.0. Start in ch03/start with npm ci. Optional handoff from chapter 2 runs with npm run import -- ../../ch02/start/out/case.json. Check for Imported and the selected order. A failed import selects O-102 and leaves the source intact.

| File | Listings | Command | Evidence |
| --- | --- | --- | --- |
| example.ts | 3.1, 3.2 | npm run example | One whole reply, three pieces, same true |
| draft.ts | 3.3 | npm test | Scripted pieces match the target |
| app/api/text/route.ts | 3.4, 3.6 | npm run dev | POST /api/text at localhost:3503 |
| app/reader.tsx | 3.5, 3.7 | Select a response and press Read | Compare the visible draft and the server log |

Normal matches. Short and Service error both keep the first sentence. Only Service error logs desk failed. Press Check service after each run to compare ended and interrupted. A missing identifier returns unknown. Read error simulates a browser failure after the first decoded piece. Stop during Normal keeps the visible prefix. These local mocks make no paid calls.

Stop with Ctrl+C. Run npm run exercise after editing exercise.ts. For a separate practice folder run npm run fresh and then npm ci inside that folder. Run node tests/ch03.mjs from the repository root after installing in ch03/start. It checks solutions/boundary.ts and solutions/news.ts. The sibling ch03/solution includes the news exercise, runnable there with npm ci and npm run exercise.

Return to ch03/start for npm run export. Only the version and selected order number travel to chapter 4.
