// Exercise ownership, revisions, decisions and independent requests.
// Book: Chapter 13, section 13.4
// Run: node --test lab.test.ts
import test from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { setup, login, subject } from './store.ts'
import { decide } from './decision.ts'
test('two signed-in requests on one policy survive stale and competing choices',()=>{
  const db=new DatabaseSync(':memory:')
  setup(db)
  const owner=subject(db,login(db))!
  assert.equal(owner,'first')
  assert.equal(subject(db,'first'),undefined)
  assert.equal(decide(db,owner,'R-20',2,'confirm').row,null)
  assert.equal(decide(db,owner,'R-17',1,'confirm').changed,0)
  assert.equal(decide(db,owner,'R-17',2,'confirm').row?.registration,'REG-17')
  const other=decide(db,owner,'R-17',2,'decline')
  assert.equal(other.changed,0)
  assert.equal(other.row?.state,'confirmed')
  assert.equal(decide(db,owner,'R-18',2,'decline').changed,1)
  assert.equal(decide(db,owner,'R-18',2,'confirm').row?.registration,null)
  assert.equal(db.prepare('SELECT count(registration) AS n FROM requests').get()?.n,1)
  db.close()
})
