// Read a customer-safe balance at a specified observation time.
// Book: Chapter 14, section 14.3
// Run: node evidence.ts read 4
import { tool } from 'ai'
import { z } from 'zod'
import type { DatabaseSync } from 'node:sqlite'
import { current } from './case.ts'
import { connect, find, register } from './store.ts'

type Notice = {leg:string, kind:string, cents:number, ref:string}
export const cutoff = z.number().int().min(0).max(6)
export function report(db: DatabaseSync, owner:string, order:string, t:number) {
  const request = find(db,owner,order)
  if (!request?.registration) throw Error('Registered request unavailable')
  const rows = db.prepare('SELECT * FROM notice WHERE t<=? ORDER BY t')
    .all(cutoff.parse(t)) as unknown as Notice[]
  // region: reconcile
  const settled = new Map<string,number>()
  const accepted = new Set<string>()
  for (const row of rows) {
    if (row.kind === 'accepted') { accepted.add(row.leg); continue }
    const previous = settled.get(row.leg)
    if (previous !== undefined && previous !== row.cents)
      return { state:'review', disputed:row.leg, asOf:t }
    settled.set(row.leg,row.cents)
  }
  const cents = [...settled.values()].reduce((sum,n)=>sum+n,0)
  return { state:cents === request.cents ? 'full' : 'open',
    cents, pending:[...accepted].filter(leg=>!settled.has(leg)), asOf:t }
  // endregion
}
// region: reader
export function reader(db: DatabaseSync, order:string) {
  return tool({
    description:'Read the registered refund at an observation cutoff',
    inputSchema:z.object({asOf:cutoff}).strict(),
    execute:async ({asOf})=>report(db,'first',order,asOf)
  })
}
// endregion
// region: assigned
export function packet(db:DatabaseSync, agent:string, t:number) {
  const assigned = db.prepare('SELECT request FROM assignment WHERE agent=?')
    .get(agent)
  if (!assigned) throw Error('Seat has no assignment')
  const row = db.prepare(
    'SELECT owner,order_id,registration FROM request WHERE id=?')
    .get(assigned.request)
  if (!row) throw Error('Request unavailable')
  const view = report(db,String(row.owner),String(row.order_id),t)
  if (view.state !== 'review') throw Error('No conflict at this cutoff')
  const refs = db.prepare(
    'SELECT t,ref,cents FROM notice WHERE leg=? AND t<=? ORDER BY t')
    .all(view.disputed!,t)
  return { request:assigned.request, registration:row.registration,...view,refs }
}
// endregion
if (import.meta.main) {
  const db = connect()
  const order = current().orderId
  const [mode='read', value='4'] = process.argv.slice(2)
  try {
    if (mode === 'lose') {
      try { register(db,'first',order) }
      catch (error) { if (String(error)!=='Error: Simulated lost response after commit') throw error
        console.log('Response lost') }
      console.log('Next: node evidence.ts lookup')
    } else if (mode==='lookup') console.log(JSON.stringify(find(db,'first',order) ?? null))
    else if (mode==='read') {
      const input = {asOf:cutoff.parse(Number(value))}
      console.log(JSON.stringify(await reader(db,order).execute!(input,{toolCallId:'local',messages:[],context:{}})))
    } else if (mode==='packet') console.log(JSON.stringify(packet(db,'seat-a',6)))
    else if (mode==='unassigned') console.log(JSON.stringify(packet(db,'seat-b',6)))
    else throw Error('Use lose, lookup, read, packet or unassigned')
  } catch (error) { console.error((error as Error).message); process.exitCode=1 }
  finally { db.close() }
}
