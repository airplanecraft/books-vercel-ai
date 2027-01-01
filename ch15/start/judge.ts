// Check a constrained answer against the evidence returned for its turn.
// Book: Chapter 15, section 15.3
// Run: node trace.ts grade
import type {Receipt} from './store.ts'
export type Claim = 'partial'|'full'|'conflict'|'unknown'
export type Answer = {claim:Claim, refs:string[], note:string}
export function expected(rows:Receipt[]) {
  const paid = rows.filter(r=>r.kind==='settled')
  for (const leg of ['L1','L2']) {
    const values = new Set(paid.filter(r=>r.leg===leg).map(r=>r.cents))
    if (values.size>1) return {claim:'conflict',refs:paid.filter(r=>r.leg===leg).map(r=>r.id)}
  }
  const legs = new Map(paid.map(r=>[r.leg,r.cents]))
  const claim:Claim = legs.get('L1')===6000 && legs.get('L2')===4000
    ? 'full' : paid.length ? 'partial' : 'unknown'
  return {claim,refs:paid.map(r=>r.id)}
}
// region: judge
export function grade(answer:Answer,rows:Receipt[]) {
  const target = expected(rows)
  const flags:string[] = []
  if(answer.claim!==target.claim) flags.push('wrong conclusion')
  if(!target.refs.every(id=>answer.refs.includes(id)) ||
     answer.refs.some(id=>!rows.some(r=>r.id===id))) flags.push('citation')
  if(answer.note!=='') flags.push('unapproved free text')
  return flags.length ? flags : ['pass']
}
// endregion
