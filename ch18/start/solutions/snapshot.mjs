// Compare a later conflict to a previously saved evidence snapshot.
import assert from 'node:assert/strict'
export function compare(before,after){
 assert.deepEqual({state:before.state,paid:before.paid},{state:'settled',paid:10000})
 assert.deepEqual({state:after.state,paid:after.paid},{state:'disputed',paid:null})
 return 'Preserve the earlier snapshot and route the new conflict to the assigned seat.'
}
