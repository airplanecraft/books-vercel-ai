// Test the policy boundary, dates and source gate.
// Book: Chapter 7, section 7.4
// Run: node --test lab.test.ts
import test from 'node:test'
import assert from 'node:assert/strict'
import { retrieve,validDate } from './retrieve.ts'
import { answer,verify } from './answer.ts'
for (const [day,id] of [['2027-03-31','T-20'],['2027-04-01','T-21']]) {
  test(day,async ()=>{
    const {hits} = retrieve('O-101',day,'first')
    assert.deepEqual(hits.map(c=>c.id),[id])
    assert.equal((await answer(hits,'normal'))?.id,id)
    await assert.rejects(answer(hits,'stale'),/Unverified/)
    assert.throws(()=>verify(JSON.stringify({id,quote:'Invented.'}),hits),/Unverified/)
  })
}
test('scope',()=>{
  for (const order of ['O-103','O-201','constructor'])
    assert.throws(()=>retrieve(order,'2027-04-01','first'),/unavailable/)
  assert.equal(retrieve('O-201','2027-04-01','second').policy,'P-807')
  assert.equal(retrieve('O-102','2027-04-01','first').hits[0].id,'H-11')
})
test('calendar',async ()=>{
  assert.equal(validDate('2027-02-29'),false)
  assert.equal(validDate('2028-02-29'),true)
  assert.equal(await answer(retrieve('O-101','2028-01-01','first').hits,'normal'),null)
})

import {followUp,saved} from './history.ts'
test('recheck the old card before a follow-up',async()=>{
  const quote='Keep the carrier notice.'
  assert.equal(await followUp(saved(quote),'first'),quote)
  await assert.rejects(followUp(saved(7),'first'))
  await assert.rejects(followUp(saved(quote,-1),'first'))
  assert.equal(await followUp(saved('Pay now'),'first'),'Check source again')
  await assert.rejects(followUp(saved(quote),'second'))
})
