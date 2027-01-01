// Check a shared terminal with a second account's own completed turn.
// Book: Chapter 10, section 10.4
// Run: node solutions/terminal.ts
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {finish} from '../turn.ts'
import {history} from '../store.ts'
const db=new DatabaseSync(':memory:')
db.exec('CREATE TABLE turns(owner,thread,body); CREATE TABLE requests(owner,thread,request,cents,registration)')
await finish(db,'second','O-201')
assert.equal((await history(db,'second','O-201')).messages.length,2)
await assert.rejects(history(db,'first','O-201'))
db.close()
