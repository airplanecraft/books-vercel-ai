// Run the local interruption and recovery scenarios.
// Book: Chapter 12, section 12.1
// Run: node recovery.ts status
import { resume } from './buffer.ts'
import { delivery } from './transport.ts'
import { open,order,parts,save,view } from './store.ts'
import { reconcile, type Cursor } from './merge.ts'
const mode=process.argv[2] ?? 'status'
const db=open()
try {
  const id=order()
  if (mode==='disconnect' || mode==='stop') {
    const stopped=mode==='stop'
    console.log(await delivery(true))
    db.prepare('UPDATE state SET link=?, receiver=? WHERE id=?')
      .run(stopped?'up':'down',stopped?'stopped':'interrupted',id)
  } else if (mode==='cancel') {
    db.prepare("UPDATE state SET business='cancelled' WHERE id=?").run(id)
  } else if (mode==='partial' || mode==='finish' || mode==='bad') {
    const count=mode==='finish'?3:2
    save(db,id,count,mode==='bad'?'Wrong':parts.slice(0,count).join(''))
  } else if (mode==='replay' || mode==='expired') {
    const history=parts.map((text,i)=>({message:'m2',part:'p1',seq:i+1,text}))
    const cursor:Cursor={message:'m2',part:'p1',items:[]}
    const decisions=reconcile(cursor,[history[0],history[0],history[2]],
      seq=>mode==='expired'?undefined:history[seq-1])
    console.log(decisions.join(' | '))
    console.log(cursor.items.join(''))
  } else if (mode==='buffer' || mode==='timeout') {
    const result=resume(1,mode==='buffer'?29:30)
    if (result.kind==='suffix') console.log('Buffered suffix:',result.pieces.join(''))
    else console.log('Buffer expired. Reading last complete turn.')
  } else if (mode==='attached') {
    console.log(await delivery(false))
  } else if (mode!=='status') throw Error('Unknown example')
  const row=view(db,id)
  console.log(id,row.link,row.receiver,row.business)
  console.log('Saved pieces:',row.saved,'Draft:',JSON.stringify(row.pending))
  console.log('Last complete:',row.complete)
} finally { db.close() }
