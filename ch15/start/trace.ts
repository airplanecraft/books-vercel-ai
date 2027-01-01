// Run one synthetic investigation; the review identity comes from the local harness.
// Book: Chapter 15, section 15.1
// Run: node trace.ts grade
import {current} from './case.ts'
import {openDesk} from './store.ts'
import {investigate} from './run.ts'
import {grade,expected,type Answer} from './judge.ts'
import {review} from './review.ts'
import {mkdirSync,writeFileSync} from 'node:fs'
export const base:Answer={claim:'partial',refs:['S1'],note:''}
const full:Answer={claim:'full',refs:['S1','S2'],note:''}
export async function scenario(mode:string,order:string) {
  const db=openDesk()
  try {
    const reply=mode==='review' ? {...base,note:'member@desk.invalid'} : base
    const t=await investigate(db,order,4,reply,mode)
    if(mode==='review') return [review(db,t,'seat-a'),review(db,t,'seat-b')]
    if(mode==='grade') {
      const cases:[string,number,Answer][]=[
        ['partial',4,base],['early full',4,full],
        ['valid number, wrong conclusion',4,{...base,claim:'full'}],
        ['uncited',4,{...base,refs:[]}],['leak',4,{...base,note:'member@desk.invalid'}],
        ['later full',5,full],['after discrepancy',6,full]]
      const reports=[]
      for(const [label,at,answer] of cases) {
        const turn=await investigate(db,order,at,answer,mode)
        reports.push({label,at,expected:expected(turn.rows).claim,flags:grade(turn.reply,turn.rows)})
      }
      return reports
    }
    if(mode.startsWith('slow-')) return {measuredMilliseconds:{
      endToEnd:Math.round(t.elapsed),tool:Math.round(t.toolMs),model:t.modelMs.map(Math.round)},
      simulatedTokens:{input:t.mockInput,output:t.mockOutput},bill:'no provider call'}
    return {links:t.links,cutoff:t.at,claim:t.reply.claim,flags:grade(t.reply,t.rows)}
  } finally {db.close()}
}
if(import.meta.main) {
  const mode=process.argv[2]??'trace'
  if(mode==='travel') {
    mkdirSync('out',{recursive:true})
    writeFileSync('out/input.json',JSON.stringify({version:1,orderId:'O-101'}))
    console.log('Selected O-101')
  } else {
    const result=await scenario(mode,current().orderId)
    if(Array.isArray(result)) {
      for(const item of result) {
        if ('label' in item) console.log(item.at,item.label,'→',item.flags.join(' + '))
        else if(item.status==='allowed') console.log('allowed',item.cutoff,
          item.receiptIds.join(','),item.flags.join(' + '))
        else console.log('denied')
      }
    } else console.log(JSON.stringify(result,null,2))
  }
}
