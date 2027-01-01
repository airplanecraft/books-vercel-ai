// Compare accepted, declined and stale requests.
// Book: Chapter 9, section 9.4
// Run: node --test lab.test.ts
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {scenario} from './example.ts'
import {begin,resume} from './engine.ts'
import {Desk} from './ledger.ts'
for(const [mode,n] of [['approve',1],['replay',1],['decline',0],['changed',0],['forged',0],['late',0]] as const)
  test(mode,async()=>assert.equal((await scenario(mode,'O-102')).at(-1),'Registrations: '+n))
test('bound to owner, session, terms and live process',async()=>{
  const desk=new Desk(), actor={owner:'first',session:'a'}
  const {terms,approval}=await begin(desk,actor,'O-101','Duplicate')
  for(const other of [{...actor,session:'b'},{...actor,owner:'second'}])
    assert.throws(()=>desk.decide(other,terms.request,approval,true))
  await assert.rejects(()=>begin(desk,actor,'O-201','Duplicate'))
  await assert.rejects(()=>begin(desk,actor,'O-103','Duplicate'))
  desk.decide(actor,terms.request,approval,true)
  assert.throws(()=>desk.register(actor,terms.request,{...terms,cents:1}))
  assert.throws(()=>desk.decide(actor,terms.request,approval,true))
  await assert.rejects(()=>resume(new Desk(),actor,terms.request))
  assert.equal(desk.owned(actor,terms.request).receipt,undefined)
})
test('later revision leaves an issued receipt readable',async()=>{
  const desk=new Desk(),actor={owner:'first',session:'desk'}
  const {terms,approval}=await begin(desk,actor,'O-102','Duplicate')
  desk.decide(actor,terms.request,approval,true)
  const receipt=await resume(desk,actor,terms.request)
  desk.change(actor,terms.request)
  assert.equal(await resume(desk,actor,terms.request),receipt)
})
