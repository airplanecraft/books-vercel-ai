import assert from 'node:assert/strict'
import {parallel} from '../ch12/start/solutions/parallel.ts'
import {captions} from '../ch12/start/solutions/captions.ts'
assert.deepEqual(parallel(),[['Same'],['Same']])
assert.deepEqual(captions(true),{status:'complete',line:'Doors open now.'})
assert.match(captions(false).status,/gap at 2/)
assert.equal(captions(false).line,'Doors ')
console.log('Both recovery exercises passed.')
