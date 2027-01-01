// Two separate SQLite connections contend for the same room/time row.
import {DatabaseSync} from 'node:sqlite'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import test from 'node:test'
import assert from 'node:assert/strict'
import {seed} from './slots.mjs'
import {move} from './room.mjs'
if(!isMainThread){
  const {path,id,gate}=workerData,db=new DatabaseSync(path,{timeout:5000})
  const signal=new Int32Array(gate)
  parentPort.postMessage('ready');Atomics.wait(signal,0,0)
  parentPort.postMessage(move(db,id,1,'A/09'));db.close()
}else test('exclusive slot, independent alternative, stale decision, old receipt',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'room-')),path=join(dir,'schedule.sqlite')
 const db=new DatabaseSync(path,{timeout:5000});seed(db)
 try {
  const gate=new SharedArrayBuffer(4),ready=[],workers=['M1','M2'].map(id=>{
   const worker=new Worker(new URL(import.meta.url),{workerData:{id,path,gate}})
   ready.push(new Promise((res,rej)=>{worker.once('message',res);worker.once('error',rej)}))
   return worker
  })
  await Promise.all(ready)
  const results=workers.map(w=>new Promise((res,rej)=>{w.once('message',res);w.once('error',rej)}))
  Atomics.store(new Int32Array(gate),0,1);Atomics.notify(new Int32Array(gate),0)
  const both=await Promise.all(results)
  assert.deepEqual(both.map(x=>x.status).sort(),[200,409])
  const i=both.findIndex(x=>x.status===200),winner=['M1','M2'][i],loser=['M2','M1'][i]
  const shifted = process.env.MEETING_VARIANT === 'shift'
  const alternative = move(db,loser,1,shifted ? 'A/10' : 'B/09')
  assert.equal(alternative.status,200)
  const second = move(db,winner,2,shifted ? 'B/09' : 'A/10')
  assert.equal(second.status,200)
  const stale=move(db,winner,1,'A/09')
  assert.equal(stale.status,409)
  if(shifted) {
    const rows=db.prepare("SELECT * FROM slots WHERE id IN ('A/09','A/10','B/09') ORDER BY id").all()
    assert.deepEqual(rows.map(r=>r.holder),[null,loser,winner])
    console.log({both,alternative,second,stale,rows,original:both[i].receipt})
  }
  assert.equal(db.prepare('SELECT receipt FROM receipts WHERE meeting=? AND rev=1').get(winner).receipt,both[i].receipt)
 }finally{db.close();rmSync(dir,{recursive:true})}
})
