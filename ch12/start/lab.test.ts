// Exercise independent endings, durable writes, and replay boundaries.
// Book: Chapter 12, section 12.3
// Run: node --test lab.test.ts
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {initialize,save,view} from './store.ts'
import {delivery} from './transport.ts'
import {accept,reconcile} from './merge.ts'
test('consumer can leave while producer finishes',async()=>{
  assert.deepEqual(await delivery(true),{received:1,producer:'finished'})
  assert.deepEqual(await delivery(false),{received:5,producer:'finished'})
})
test('save verified prefixes and promote only complete text',()=>{
  const db=new DatabaseSync(':memory:')
  initialize(db)
  save(db,'O-102',2,'Keep the ')
  assert.equal(view(db,'O-102').complete,'Order O-102 selected.')
  assert.throws(()=>save(db,'O-102',2,'wrong'))
  save(db,'O-102',3,'Keep the receipt.')
  save(db,'O-102',1,'Keep ')
  assert.equal(view(db,'O-102').saved,3)
  assert.equal(view(db,'O-101').saved,0)
  db.close()
})
test('duplicates, missing history and collisions',()=>{
  const cursor={message:'m2',part:'p1',items:['a']}
  const event={message:'m2',part:'p1',seq:1,text:'a'}
  assert.equal(accept(cursor,event),'duplicate')
  assert.equal(accept(cursor,{...event,text:'b'}),'conflict')
  assert.equal(accept(cursor,{...event,part:'p2'}),'foreign')
  assert.throws(()=>reconcile(cursor,[{...event,seq:3}],()=>undefined),/gap at 2/)
  assert.deepEqual(cursor.items,['a'])
})
