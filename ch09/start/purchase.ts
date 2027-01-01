// Provide local fixtures for the procurement exercise.
// Book: Chapter 9, section 9.4
// Run: node purchase.ts
import {Desk,type Actor} from './ledger.ts'
import {begin,resume} from './engine.ts'
export async function purchase(action:(desk:Desk,actor:Actor,id:string,approval:string)=>Promise<void>) {
  const desk=new Desk(), actor={owner:'first',session:'purchasing'}
  const {terms,approval}=await begin(desk,actor,'O-101','Purchase a replacement label')
  await action(desk,actor,terms.request,approval)
  return [...desk.rows.values()].map(r=>({revision:r.terms.revision,cents:r.terms.cents,
    decided:r.choice ?? null,registered:Boolean(r.receipt)}))
}
if(import.meta.main) console.log(await purchase(async(desk,actor,id,approval)=>{
  desk.decide(actor,id,approval,true)
  await resume(desk,actor,id)
}))
