// Run from code/: node tests/ch18.mjs
import {compare} from '../ch18/start/solutions/snapshot.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
assert.deepEqual(readFileSync('ch18/start/solutions/room.mjs'),readFileSync('ch18/solution/transfer/room.mjs'))
compare({state:'settled',paid:10000},{state:'disputed',paid:null})
const earlier={id:'R-17',tick:5,state:'settled',paid:10000}
const later={id:'R-17',tick:6,state:'disputed',paid:null}
compare(earlier,later)
assert.throws(()=>compare(earlier,{...later,paid:0}),assert.AssertionError)
assert.throws(()=>compare({...earlier,paid:null},later),assert.AssertionError)
execFileSync(process.execPath,['--test','ch18/solution/transfer/meeting.test.mjs'],{stdio:'inherit'})
execFileSync(process.execPath,['--test','ch18/solution/transfer/meeting.test.mjs'],{env:{...process.env,MEETING_VARIANT:'shift'},stdio:'inherit'})
for(const edition of ['start','solution']){
  const {session}=await import('../ch18/'+edition+'/session.mjs')
  const read=cookie=>session(new Request('http://localhost/',{headers:{cookie}}))
  for(const cookie of ['desk10=x; desk=alpha; desk13=y','desk=alpha; desk16=z','desk13=y; desk=alpha'])
    assert.deepEqual(read(cookie),{owner:'first',seat:'seat-a'})
  for(const cookie of ['desk10=alpha','desk=unknown','desk=beta; desk=alpha','desk=alpha; desk=alpha','desk=alpha; desk',''])
    assert.equal(read(cookie),null)
  console.log(edition,'isolated desk cookie checks passed')
}
