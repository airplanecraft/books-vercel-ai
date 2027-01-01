# Bounded Tool Loops with ToolLoopAgent

In start use Node 26.15.0 and run npm ci. Run npm run dev -- --port 3508. In another terminal in start try the commands below.

| File | Listing | Action | Command |
| --- | --- | --- | --- |
| records.ts | 8.1 | Pass an authorized identifier | npm run example -- manual O-101 |
| loop.ts | 8.2 | Set the generation limit | npm run example -- agent O-101 2 |

A normal Travel run prints Trip delay. Run npm test. For practice run npm run fresh, enter the printed directory, run npm ci and edit library.ts. See start/solutions after attempting both tasks. Export the case in the original start directory with npm run export.

For the separate CLI, enter standalone/loop, run npm ci and npm start. Try npm start -- repeat O-101 2. A missing or unauthorized order never supplies a policy ID.
