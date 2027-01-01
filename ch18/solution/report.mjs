// Export an allowlisted summary of the active rehearsal copy.
import {DatabaseSync} from 'node:sqlite'
import {readFileSync,writeFileSync} from 'node:fs'
import {counts} from './drill.mjs'
import {dispatch} from './business.mjs'
process.env.DESK_COPY='1'
const actor={owner:'first',seat:'seat-a'},base={id:'R-17',order:'O-101'}
const db=new DatabaseSync('out/drill/active.sqlite',{readOnly:true})
const rowCounts=counts(db); db.close()
const get=async(op,extra={})=>{
  const r=await dispatch(actor,{...base,op,...extra})
  if(r.status!==200)throw Error('Complete and verify the migrated scenario first: '+op)
  return r.body
}
const {receipt}=await get('receipt')
const timeline=[]
for(const tick of [4,5,6]){
  const {state,paid}=await get('evidence',{tick})
  timeline.push({tick,state,paid})
}
const {state}=await get('handoff',{tick:6})
const verified=JSON.parse(readFileSync('out/verified.json','utf8'))
const index=[
  {chapter:6,case:'order scope',statuses:[verified.scope.hiddenMissing,verified.scope.hiddenForeign]},
  {chapter:7,case:'effective clauses',refs:verified.citations},
  {chapter:9,case:'decision boundary',stale:verified.denial.stale,anonymous:verified.denial.anonymous},
  {chapter:11,case:'card compatibility',from:1,to:verified.cardVersion},
  {chapter:12,case:'receipt lookup',receipt:verified.receiptRead},
  {chapter:13,case:'concurrent confirmations',statuses:verified.raceStatuses},
  {chapter:14,case:'settlement evidence',cutoffs:timeline.map(row=>row.tick)},
  {chapter:15,case:'redacted observations',recorded:['cutoff','finding','row counts']},
  {chapter:16,case:'acceptance method',method:verified.test},
  {chapter:17,case:'migrated copy',cards:rowCounts.cards}
]
const audit={index,scenario:'split-refund-dispute',request:'R-17',receipt,rowCounts,timeline,handoff:state}
writeFileSync('out/audit.json',JSON.stringify(audit,null,2)+'\n')
console.log(audit.scenario, audit.request, receipt)
console.log('rows',JSON.stringify(rowCounts))
for(const row of timeline)console.log('tick',row.tick,row.state,row.paid??'undetermined')
console.log('handoff',state)
console.log('evidence index: chapters',index.map(item=>item.chapter).join(', '))
