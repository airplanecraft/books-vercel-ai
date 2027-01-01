// Accept an independent decision or read the saved state.
// Book: Chapter 9, section 9.2
// Run: node dev.mjs
import {session,state,failure} from '../../../server.ts'
export async function POST(req:Request) {
  try {
    const actor=await session()
    const b=await req.json()
    const row=state.desk.owned(actor,b.id)
    if(b.action==='change') state.desk.change(actor,b.id)
    else if(b.action==='decide' && typeof b.choice==='boolean')
      state.desk.decide(actor,b.id,b.approval,b.choice)
    else if(b.action!=='read') throw Error('Invalid decision')
    return Response.json({choice:row.choice ?? null,receipt:row.receipt ?? null,
      currentRevision:state.desk.revisions.get(row.terms.order) ?? 1})
  } catch(e) {return failure(e)}
}
