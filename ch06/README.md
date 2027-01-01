# Authorized Tools for Orders and Policies

Open a terminal in `ch06/start` with Node 26.15.0. Run `npm ci`. Direct entrants can run `npm run placement` here. To continue a saved case, run `npm run import -- ../../ch05/start/out/case.json`. Run `npm run dev -- --port 3506` and open the printed address. Keep a second terminal in the same start directory.

| File | Listing | Try |
| --- | --- | --- |
| lookup.ts | 6.1 | `npm run example -- direct O-101` |
| lookup.ts | 6.2 | `npm run example -- forged O-101` |
| model.ts | 6.3 | `npm run example -- model O-101` |
| model.ts | 6.4 | `npm run example -- bad-history O-101` |

Run `npm test` for the core checks. Run `npm run fresh` for a practice copy, install dependencies there, then edit exercise.ts and use `npm run exercise`. Return to the original start folder for `npm run export`. See standalone/lookup for a separate command-line version. In that directory run `npm ci` and `npm start -- O-201`. The default session is first. With a POSIX shell, `DESK_SESSION=second npm start -- O-201` selects the second local session. In PowerShell set `$env:DESK_SESSION = "second"` before npm start and remove it with `Remove-Item Env:DESK_SESSION` afterward.
