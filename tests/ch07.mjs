import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
const run = path => execFileSync(process.execPath,[path],{encoding:'utf8'}).trim()
assert.equal(run('ch07/start/solutions/edition.ts'),'T-21\nT-10, T-21, H-11, A-11, T-99')
assert.equal(run('ch07/start/solutions/quote.ts'),'Unverified citation.\nKeep the inspection report.')
console.log('Chapter 7 solutions passed.')
