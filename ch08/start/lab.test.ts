// Check individual reads, denied sessions and loop exits.
// Book: Chapter 8, section 8.4
// Run: node --test lab.test.ts
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {run} from './loop.ts'
import {manual,clause} from './records.ts'
test('manual retrieval stays within the order and principal',()=>{
  assert.equal(manual('first','O-101').entry?.heading,'Trip delay')
  assert.equal(manual('second','O-201').entry?.heading,'Glass damage')
  assert.equal(manual('first','O-201').status,'unavailable')
  assert.equal(clause('first','O-102','P-905'),null)
})
test('policy output becomes the next model input',async()=>{
  const r=await run('agent','O-102','first')
  assert.deepEqual(r.steps,[1,1,0])
  assert.match(r.inputs[1],/P-914/)
  assert.equal(r.text,'Water damage')
  assert.equal((await run('agent','O-201','first')).text,'Record unavailable')
})
test('a refusal executes nothing and repetition has a bound',async()=>{
  const reject=await run('reject','O-101','first')
  assert.equal(reject.state,'endpoint refused')
  assert.equal(reject.executions.length,0)
  assert.deepEqual((await run('repeat','O-101','first',2)).steps,[1,1])
  const two=await run('parallel','O-101','first',2)
  assert.deepEqual(two.steps,[2,2])
  assert.equal(two.executions.length,4)
  assert.equal(two.state,'human review')
})
