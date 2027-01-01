// Keep the local browser identity and its requests on this server.
// Book: Chapter 9, section 9.1
// Run: node dev.mjs
import {randomUUID} from 'node:crypto'
import {cookies} from 'next/headers'
import {Desk,type Actor} from './ledger.ts'
const shared=globalThis as typeof globalThis & {approvalLab?:{desk:Desk,sessions:Map<string,Actor>}}
export const state=shared.approvalLab ??= {desk:new Desk(),sessions:new Map()}
export async function session(create=false) {
  const jar=await cookies()
  const existing=state.sessions.get(jar.get('desk09')?.value ?? '')
  if(existing) return existing
  if(!create) throw Error('Open a local session')
  const actor={owner:'first',session:randomUUID()}
  state.sessions.set(actor.session,actor)
  jar.set('desk09',actor.session,{httpOnly:true,sameSite:'strict',path:'/'})
  return actor
}
export function failure(error:unknown) {
  return Response.json({error:error instanceof Error?error.message:'Invalid request'},{status:409})
}
