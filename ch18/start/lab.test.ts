// Check starter inputs independently of unfinished operations.
// Book: Chapter 18, section 18.1
// Run: node --test lab.test.ts
import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {parseCase} from './case.ts'
test('handoff stays minimal and old fixture is intact',()=>{
  assert.throws(()=>parseCase({version:1,orderId:'O-101',owner:'first'}))
  const db=new DatabaseSync('fixtures/v1.sqlite',{readOnly:true})
  assert.equal(db.prepare('PRAGMA user_version').get()?.user_version,1)
  db.close()
})
