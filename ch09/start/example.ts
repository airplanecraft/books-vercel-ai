// Observe one independent decision in a fresh process.
// Book: Chapter 9, section 9.4
// Run: node example.ts approve
import {Desk} from './ledger.ts'
import {begin,resume} from './engine.ts'
import {current} from './case.ts'
export async function scenario(mode:string,order=current().orderId) {
  const desk=new Desk()
  const actor={owner:'first',session:'desk-a'}
  const {terms,approval}=await begin(desk,actor,order,'Duplicate premium')
  const id=terms.request
  const count=()=>[...desk.rows.values()].filter(r=>r.receipt).length
  const report=[order+' / '+terms.cents+' cents / revision '+terms.revision,
    'SDK approval requested; registrations: '+count()]
  try {
    if(mode==='changed') desk.change(actor,id)
    if(mode!=='forged') desk.decide(actor,id,approval,mode!=='decline')
    if(mode==='late') desk.change(actor,id)
    const result=await resume(desk,actor,id)
    report.push(result==='Declined'?result:'Receipt matches request: '+(result==='R-'+id))
    if(mode==='replay') report.push('Same receipt on retry: '+(await resume(desk,actor,id)===result))
  } catch(e) {report.push((e as Error).message)}
  report.push('Registrations: '+count())
  return report
}
if(import.meta.main) console.log((await scenario(process.argv[2] ?? 'approve')).join('\n'))
