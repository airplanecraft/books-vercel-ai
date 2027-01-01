import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
const library=execFileSync(process.execPath,['ch17/start/solutions/library.ts'],{encoding:'utf8'})
assert.match(library,/old loan-9 old reader refused v2/)
assert.match(library,/new loan-9 .*Due Friday/)
const damaged=execFileSync(process.execPath,['ch17/start/solutions/damaged.ts'],{encoding:'utf8'})
assert.match(damaged,/m7 message ID mismatch/)
assert.match(damaged,/m8 .*Desk received the form/)
console.log('Both chapter 17 transfer checks passed')
