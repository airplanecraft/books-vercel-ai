// Match delivery failures to an independently read dispatch journal.
// Book: Chapter 16, section 16.4
// Run: node solutions/dispatch.ts
import {DatabaseSync} from 'node:sqlite'
export function dispatch(position:'before'|'after'){
  const db=new DatabaseSync(':memory:')
  try{
    db.exec('CREATE TABLE dispatch(ref TEXT PRIMARY KEY)')
    if(position==='after') db.prepare('INSERT INTO dispatch VALUES (?)').run('JOB-8')
    const interrupted='Printer offline'
    const count=Number(db.prepare('SELECT COUNT(*) AS n FROM dispatch').get()!.n)
    return {interrupted,count,action:count?'Read dispatch':'Offer retry'}
  }finally{db.close()}
}
if(import.meta.main) console.log(dispatch('before'),dispatch('after'))
