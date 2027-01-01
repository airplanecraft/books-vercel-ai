// Recover a lost acknowledgement for a purchasing decision.
// Book: Chapter 9, section 9.4
// Run: node solutions/reconnect.ts
import assert from 'node:assert/strict'
import {purchase} from '../purchase.ts'
import {resume} from '../engine.ts'
const rows=await purchase(async(desk,actor,id,approval)=>{
  desk.decide(actor,id,approval,true)
  await assert.rejects(()=>resume(desk,{...actor,session:'other'},id),/unavailable/)
  assert.equal(desk.owned(actor,id).receipt,undefined)
  assert.equal(desk.owned(actor,id).choice,true)
  const first=await resume(desk,actor,id)
  assert.equal(await resume(desk,actor,id),first)
})
assert.deepEqual(rows.map(r=>r.registered),[true])
console.log(rows)
