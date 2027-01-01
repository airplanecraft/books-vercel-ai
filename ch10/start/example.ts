// Compare account reads and damaged history using an isolated database.
// Book: Chapter 10, section 10.3
// Run: node example.ts restart
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { seed,openDesk,history,register } from './store.ts'
import { finish } from './turn.ts'
import { current } from './case.ts'
const file = join(mkdtempSync(join(tmpdir(),'desk10-')),'sample.sqlite')
seed(file)
const thread = current().orderId
let db = openDesk(file)
await finish(db,'first',thread)
console.log('Completed turn:',thread)
register(db,'first',thread)
db.close()
db = openDesk(file)
if (process.argv[2] === 'damage')
  db.prepare('UPDATE turns SET body = ? WHERE owner = ? AND thread = ?')
    .run('[{"role":"assistant","parts":"bad"}]','first',thread)
const read = await history(db,'first',thread)
console.log('After reopen:',read.state, read.messages.map(m=>m.role).join(' + '))
console.log('Registration:',db.prepare('SELECT registration FROM requests').get()?.registration)
try { await history(db,'second',thread) }
catch { console.log('Other account: unavailable') }
db.close()
