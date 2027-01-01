// Verify durable, scoped reads, rollback, replay and quarantine.
// Book: Chapter 10, section 10.3
// Run: node --test lab.test.ts
import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {seed,openDesk,history,register,save} from './store.ts'
import {finish} from './turn.ts'
test('reopen, duplicate, isolation and damaged row',async()=>{
  const file=join(mkdtempSync(join(tmpdir(),'lab10-')),'test.sqlite')
  seed(file)
  assert.throws(()=>seed(file))
  let db=openDesk(file)
  await finish(db,'first','O-101')
  assert.throws(()=>save(db,'first','O-101',[]))
  assert.equal(register(db,'second','O-101'),false)
  assert.equal(register(db,'first','O-101'),true)
  assert.equal(register(db,'first','O-101'),false)
  db.close()
  db=openDesk(file)
  assert.deepEqual((await history(db,'first','O-101')).messages.map(m=>m.role),['user','assistant'])
  await assert.rejects(history(db,'second','O-101'))
  assert.equal((await history(db,'second','O-201')).state,'empty')
  db.prepare('UPDATE turns SET body=?').run('{}')
  assert.equal((await history(db,'first','O-101')).state,'unreadable')
  assert.equal(db.prepare('SELECT registration FROM requests').get()?.registration,'REG-17')
  db.close()
})
