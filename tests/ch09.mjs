// Verify the two transfer answers from the companion code directory.
// Book: Chapter 9, section 9.4
// Run: node tests/ch09.mjs
import {execFileSync} from 'node:child_process'
for(const file of ['ch09/start/solutions/quote.ts','ch09/start/solutions/reconnect.ts'])
  execFileSync(process.execPath,[file],{stdio:'inherit'})
