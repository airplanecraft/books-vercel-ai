// Resolve synthetic policy data within a local session.
// Book: Chapter 8, section 8.2
// Run: node example.ts manual O-101
import {tool} from 'ai'
import {z} from 'zod'
const rows = [
  ['first','O-101','P-905','Travel','Trip delay'],
  ['first','O-102','P-914','Home','Water damage'],
  ['second','O-201','P-807','Auto','Glass damage']
]
export function session() {
  const who = process.env.DESK_SESSION ?? 'first'
  if (!['first','second'].includes(who)) throw Error('Unknown local session')
  return who
}
export function policy(who: string, order: string) {
  const row = rows.find(([owner,id]) => who === owner && id === order)
  return row ? {policyId:row[2],product:row[3]} : null
}
export function clause(who: string, order: string, policyId: string) {
  const row = rows.find(([owner,id,p]) => who === owner && id === order && p === policyId)
  return row ? {heading:row[4],policyId} : null
}
// region: manual
export function manual(who: string, order: string) {
  const found = policy(who,order)
  if (!found) return {status:'unavailable'}
  const entry = clause(who,order,found.policyId)
  return {found,entry}
}
// endregion
export function deskTools(who: string, order: string, audit: string[]) {
  return {
    policy: tool({description:'Find the selected policy in this session.',
      inputSchema:z.strictObject({}),
      execute:async () => {audit.push('policy'); return policy(who,order)}}),
    clause: tool({description:'Find the heading for the selected policy.',
      inputSchema:z.strictObject({policyId:z.string()}),
      execute:async ({policyId}) => {audit.push('clause'); return clause(who,order,policyId)}})
  }
}
