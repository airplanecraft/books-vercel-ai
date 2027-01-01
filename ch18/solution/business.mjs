// SQLite is the decision authority. Each request opens a bounded local connection.
import {DatabaseSync} from 'node:sqlite'
import {existsSync} from 'node:fs'
import {convertToModelMessages} from 'ai'
import {active} from './schema.mjs'
const ok=body=>({status:200,body})
const fail=(status,error)=>({status,body:{error}})
function evidence(db,tick){
  const legs=new Map(), expected=new Map([['L1',6000],['L2',4000]])
  let disputed=false
  for(const row of db.prepare('SELECT * FROM evidence WHERE tick<=? ORDER BY tick').all(tick)){
    if(row.status!=='settled')continue
    if(expected.get(row.leg)!==row.amount)disputed=true
    legs.set(row.leg,row.amount)
  }
  if(disputed)return {state:'disputed',paid:null}
  const paid=[...legs.values()].reduce((a,b)=>a+b,0)
  return {state:paid===10000?'settled':paid?'partial':'pending',paid}
}
export async function dispatch(actor,input){
  if(!existsSync(active()))return fail(503,'Seed or upgrade the selected database')
  const db=new DatabaseSync(active(),{timeout:3000})
  try {
    if(db.prepare('PRAGMA user_version').get().user_version!==2)return fail(503,'Incompatible card version')
    const order=db.prepare('SELECT * FROM orders WHERE id=? AND owner=?').get(input.order??'',actor.owner)
    if(!order)return fail(404,'Unavailable')
    if(input.op==='quote'){
      if(typeof input.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(input.date))return fail(422,'Supply an incident date')
      const instant=new Date(input.date+'T00:00:00Z')
      if(Number.isNaN(instant.valueOf())||instant.toISOString().slice(0,10)!==input.date)return fail(422,'Invalid incident date')
      const clause=db.prepare('SELECT * FROM clauses WHERE product=? AND edition=? AND since<=? AND until>?').get(order.product,order.edition,input.date,input.date)
      if(!clause)return fail(422,'No applicable clause')
      const text=clause.instruction+' ['+clause.ref+']'
      const messages=await convertToModelMessages([{id:'answer',role:'assistant',parts:[{type:'text',text}]}])
      return ok({ref:clause.ref,text:messages[0].content[0].text})
    }
    if(input.op==='card'){
      const row=db.prepare('SELECT body FROM cards WHERE id=?').get('C1')
      const card=JSON.parse(row.body)
      return card.orderId===order.id?ok(card):fail(404,'Unavailable')
    }
    const request=db.prepare('SELECT * FROM requests WHERE id=? AND oid=?').get(input.id??'',order.id)
    if(!request)return fail(404,'Unavailable')
    if(input.op==='confirm'){
      // #region claim
      const change=db.prepare(`UPDATE requests SET decision='D-17',receipt='REG-17'
        WHERE id=? AND rev=? AND decision IS NULL AND oid IN
        (SELECT id FROM orders WHERE id=? AND owner=?)`).run(request.id,input.rev??0,order.id,actor.owner)
      // #endregion claim
      return change.changes===1?ok({receipt:'REG-17'}):fail(409,'Stale or already registered')
    }
    if(input.op==='receipt')return request.receipt?ok({decision:request.decision,receipt:request.receipt}):fail(404,'No registration')
    if(!request.receipt)return fail(409,'Register the synthetic request first')
    if(!Number.isInteger(input.tick)||input.tick<0)return fail(422,'Supply a nonnegative tick')
    const snapshot=evidence(db,input.tick)
    if(input.op==='evidence')return ok(snapshot)
    if(input.op==='handoff'){
      const assigned=db.prepare('SELECT 1 FROM assignments WHERE request=? AND seat=?').get(request.id,actor.seat)
      if(!assigned)return fail(404,'Unavailable')
      return snapshot.state==='disputed'?ok({state:'investigate'}):fail(409,'No dispute at this tick')
    }
    return fail(400,'Unknown operation')
  }finally{db.close()}
}
