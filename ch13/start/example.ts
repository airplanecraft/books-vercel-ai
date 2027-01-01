// Inspect the current order or demonstrate stale and retried submissions.
// Book: Chapter 13, section 13.4
// Run: node example.ts retry
import { DatabaseSync } from 'node:sqlite'
import { writeFileSync,mkdirSync } from 'node:fs'
import { current } from './case.ts'
import { openDesk,read,setup } from './store.ts'
import { decide } from './decision.ts'
import { generateId } from 'ai'
const mode=process.argv[2] ?? 'retry'
if(mode==='travel') {
  mkdirSync('out',{recursive:true})
  writeFileSync('out/input.json',JSON.stringify({version:1,orderId:'O-101'}))
  console.log('Selected O-101')
} else if(mode==='status') {
  const db=openDesk()
  console.log('Order',current().orderId)
  for(const row of db.prepare("SELECT request FROM requests WHERE owner='first' AND order_id=?").all(current().orderId)){
    const r=read(db,'first',String(row.request))!
    console.log(r.request,r.state,r.registration ?? 'no registration')
  }
  db.close()
} else {
  const db=new DatabaseSync(':memory:')
  setup(db)
  const send=(request:string,revision:number)=>{
    const result=decide(db,'first',request,revision,'confirm')
    console.log(request,'changed',result.changed,result.row?.state,result.row?.registration ?? 'no registration')
  }
  if(mode==='stale'){send('R-17',1);send('R-17',2)}
  else if(mode==='retry'){
    // region: retry
    const confirmations=[generateId(),generateId()]
    console.log('Different confirmation IDs:',confirmations[0]!==confirmations[1])
    for(const _ of confirmations) send('R-17',2)
    send('R-18',2)
    // endregion
  } else throw Error('Use travel, status, stale or retry')
  db.close()
}
