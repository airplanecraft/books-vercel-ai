// Dispatch synthetic desk operations using a server-selected session.
// Book: Chapter 18, section 18.2
// Run: node dev.mjs
import { session } from '../../../session.mjs'
import { dispatch } from '../../../business.mjs'
export async function POST(request:Request){
  const actor=session(request)
  if(!actor) return Response.json({error:'Sign in'},{status:401})
  const result=await dispatch(actor,await request.json())
  return Response.json(result.body,{status:result.status})
}
