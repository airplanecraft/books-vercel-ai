// Check the two independent exercise answers from the code root.
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
const run=path=>execFileSync(process.execPath,[path],{encoding:'utf8'}).trim()
assert.equal(run('ch15/start/solutions/cutoff.ts'),'4 wrong conclusion, citation\n5 pass\n4 wrong conclusion, citation')
assert.equal(run('ch15/start/solutions/rotation.ts'),'before allowed\nseat-a denied\nseat-b allowed\nseat-a {"status":"denied"}\nseat-b {"status":"denied"}')
console.log('Chapter 15 solutions passed')
