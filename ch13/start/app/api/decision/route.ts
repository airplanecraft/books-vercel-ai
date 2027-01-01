// Accept a card submission from a local signed-in session.
// Book: Chapter 13, section 13.3
// Run: node dev.mjs --port 3513
import { cookies } from 'next/headers'
import { openDesk, subject } from '../../../store.ts'
import { decide } from '../../../decision.ts'
import { z } from 'zod'
const action=z.object({request:z.string().regex(/^R-\d+$/),revision:z.int(),
  choice:z.enum(['confirm','decline']),slow:z.boolean(),confirmation:z.string().min(1)}).strict()
export async function POST(req: Request) {
  const input=action.safeParse(await req.json().catch(()=>null))
  if(!input.success) return Response.json({error:'Invalid card'},{status:400})
  const db=openDesk()
  try {
    const owner=subject(db,(await cookies()).get('desk13')?.value)
    if(!owner) return Response.json({error:'Sign in'},{status:401})
    const a=input.data
    // region: race
    if(a.slow) await new Promise(resolve=>setTimeout(resolve,5000))
    const result=decide(db,owner,a.request,a.revision,a.choice)
    return Response.json(result,{status:result.changed?200:result.row?409:404})
    // endregion
  } finally { db.close() }
}
