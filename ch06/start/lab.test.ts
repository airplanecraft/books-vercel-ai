// Compare authorized, unavailable, and malformed requests.
// Book: Chapter 6, section 6.4
// Run: node --test lab.test.ts
import test from 'node:test'
import assert from 'node:assert/strict'
import {inputSchema, read} from './lookup.ts'
import {dispatch,convertHistory} from './model.ts'
test('one policy per authorized order',()=>{
  assert.equal(read('first','O-101',()=>{}).product,'Travel')
  assert.equal(read('first','O-102',()=>{}).product,'Home')
  assert.equal(read('second','O-201',()=>{}).product,'Auto')
})
test('identical public refusals, distinct audit reasons',()=>{
  const audit:string[]=[]
  const reads = ['O-103','O-201'].map(id=>read('first',id,s=>audit.push(s)))
  assert.deepEqual(reads[0],reads[1])
  assert.deepEqual(audit,['missing order','owner mismatch'])
})
test('reject a claimed principal and policy IDs',()=>{
  assert.equal(inputSchema.safeParse({orderId:'O-101',principal:'first'}).success,false)
  assert.equal(inputSchema.safeParse({orderId:'P-905'}).success,false)
})
test('SDK executes one read',async()=>{
  const audit:string[]=[]
  const result = await dispatch('O-103',s=>audit.push(s))
  assert.deepEqual(result,{status:'unavailable'})
  assert.deepEqual(audit,['missing order'])
})
test('tool arguments in history use the registered schema',async()=>{
  const part={type:'tool-lookup',toolCallId:'x',state:'output-available',
    input:{orderId:'O-102'},output:{status:'unavailable'}}
  const history=(p:unknown)=>[{id:'a',role:'assistant',parts:[p]}]
  assert.equal((await convertHistory(history(part))).length,2)
  await assert.rejects(convertHistory(history({...part,input:{principal:'first'}})))
})
