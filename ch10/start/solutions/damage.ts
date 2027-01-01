// Isolate one malformed message while preserving its neighboring history.
// Book: Chapter 10, section 10.3
// Run: node solutions/damage.ts
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {finish} from '../turn.ts'
import {history,register} from '../store.ts'
const db=new DatabaseSync(':memory:')
db.exec('CREATE TABLE turns(owner,thread,body); CREATE TABLE requests(owner,thread,request,cents,registration)')
for(const thread of ['O-101','O-102']) await finish(db,'first',thread)
register(db,'first','O-101')
db.prepare('UPDATE turns SET body=? WHERE thread=?').run('null','O-101')
assert.equal((await history(db,'first','O-101')).state,'unreadable')
assert.equal((await history(db,'first','O-102')).messages.length,2)
assert.equal(db.prepare('SELECT registration FROM requests WHERE thread=?').get('O-101')?.registration,'REG-17')
db.close()
