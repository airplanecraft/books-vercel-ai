// Check correlation, historical grading, scope and reassignment.
// Book: Chapter 15, section 15.4
// Run: node --test lab.test.ts
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {populate,evidence} from './store.ts'
import {investigate} from './run.ts'
import {grade,expected} from './judge.ts'
import {review} from './review.ts'
import {base} from './trace.ts'
function fixture() {const db=new DatabaseSync(':memory:'); populate(db); return db}
test('join SDK tool results within each request',async()=>{
  const db=fixture()
  try {
    const [a,b]=await Promise.all([1,2].map(()=>investigate(db,'O-101',4,base,'trace')))
    assert.notEqual(a.request,b.request)
    for(const t of [a,b]) {
      assert.deepEqual(t.links,[{request:t.request,call:'call-1',receipts:['A2','S1']}])
      assert.deepEqual([t.mockInput,t.mockOutput],[24,8])
      assert.equal(t.modelMs.length,2)
    }
  } finally {db.close()}
})
test('cutoff bounds, contrary claim, missing citation and free text',()=>{
  const db=fixture()
  try {
    const rows=evidence(db,'O-101',4)
    assert.deepEqual(grade(base,rows),['pass'])
    assert.deepEqual(grade({...base,claim:'full'},rows),['wrong conclusion'])
    assert.deepEqual(grade({...base,refs:['S2']},rows),['citation'])
    assert.deepEqual(grade({...base,note:'private'},rows),['unapproved free text'])
    assert.equal(expected(evidence(db,'O-101',5)).claim,'full')
    assert.equal(expected(evidence(db,'O-101',6)).claim,'conflict')
    assert.equal(expected(evidence(db,'O-102',4)).claim,'unknown')
    assert.throws(()=>evidence(db,'O-201',4),/unavailable/)
  } finally {db.close()}
})
test('same turn reviewed again after reassignment',async()=>{
  const db=fixture()
  try {
    const t=await investigate(db,'O-101',4,{...base,note:'private'},'review')
    const card=review(db,t,'seat-a')
    assert.deepEqual(card,{status:'allowed',cutoff:4,receiptIds:['A2','S1'],
      flags:['unapproved free text']})
    db.prepare('UPDATE cases SET seat=? WHERE ord=?').run('seat-b','O-101')
    assert.deepEqual(review(db,t,'seat-a'),{status:'denied'})
    assert.deepEqual(review(db,t,'seat-b'),card)
  } finally {db.close()}
})
