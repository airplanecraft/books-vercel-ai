// Run one isolated observation per command.
// Book: Chapter 16, section 16.2
// Run: node example.ts before
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {current} from './case.ts'
import {runLookup} from './lookup.ts'
import {connect,createStore,modes,type Mode} from './store.ts'
import {turn} from './turn.ts'
const name = process.argv[2] ?? 'lookup'
if (name === 'lookup') {
  for(const id of [current().orderId,'O-101','O-103','O-201'])
    console.log(id,await runLookup(id))
} else {
  if (!modes.includes(name as Mode)) throw Error('Choose lookup, normal, before, after or duplicate')
  const dir = mkdtempSync(join(tmpdir(),'desk16-'))
  const path = join(dir,'desk.sqlite')
  try {
    createStore(path)
    const db = connect(path)
    try {
      console.log(await turn(db,name as Mode,1))
      console.log('Ledger rows:',db.prepare('SELECT COUNT(*) AS n FROM ledger').get()!.n)
    } finally {db.close()}
  } finally {rmSync(dir,{recursive:true,force:true})}
}
