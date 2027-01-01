# Tracing and Evaluating Support Conversations

Use Node 26.15.0. In ch15/start run npm ci, then npm run seed once. The working SQLite file lives in out/. Restart with the existing database. For continuous study run npm run import -- ../../ch14/start/out/case.json. Direct entry selects O-102. Run npm run example -- travel to select O-101 for the refund. Run npm run dev -- --port 3515 and open the printed localhost address. A second terminal in the same directory runs each investigation.

| File | Listing | Command |
| --- | --- | --- |
| run.ts | 15.1 | npm run example -- trace |
| store.ts | 15.2 | npm run example -- trace |
| run.ts | 15.3 | npm run example -- slow-tool |
| judge.ts | 15.4 | npm run example -- grade |
| review.ts | 15.5 | npm run example -- review |

Compare slow-tool with slow-model. Milliseconds are measured locally. Counts come from the SDK model fixture. Grading separates time 4 from times 5 and 6. Review returns an approved card and a denial. npm test verifies correlation, historical findings, order scope and assignment changes. No model account or keys are needed.

Stop the server with Ctrl+C. Use npm run fresh for an answer-free practice folder, then npm ci in it. The solutions/cutoff.ts and solutions/rotation.ts references run independently in the original start. Run node tests/ch15.mjs from the code root to check them. In the original ch15/start run npm run export to pass out/case.json to chapter 16.
