// Reject an old quote and decide on the replacement.
// Book: Chapter 9, section 9.4
// Run: node solutions/quote.ts
import assert from 'node:assert/strict'
import {purchase} from '../purchase.ts'
import {begin,resume} from '../engine.ts'
const rows=await purchase(async(desk,actor,id,approval)=>{
  desk.change(actor,id)
  assert.throws(()=>desk.decide(actor,id,approval,true),/Terms changed/)
  desk.decide(actor,id,approval,false)
  await resume(desk,actor,id)
  const next=await begin(desk,actor,'O-101','Purchase a replacement label')
  desk.decide(actor,next.terms.request,next.approval,true)
  await resume(desk,actor,next.terms.request)
})
assert.deepEqual(rows.map(r=>[r.cents,r.registered]),[[2500,false],[2600,true]])
console.log(rows)
