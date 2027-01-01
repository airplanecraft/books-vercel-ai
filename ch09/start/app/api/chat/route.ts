// Build the UI stream from server-held inputs.
// Book: Chapter 9, section 9.2
// Run: node dev.mjs
import {createUIMessageStream,createUIMessageStreamResponse} from 'ai'
import {begin,resume} from '../../../engine.ts'
import {current} from '../../../case.ts'
import {session,state,failure} from '../../../server.ts'
export async function POST(req:Request) {
  try {
    const actor=await session()
    const body=await req.json()
    const id=body.decision
    const end=id ? await resume(state.desk,actor,id) : undefined
    const start=id ? undefined : await begin(state.desk,actor,current().orderId,body.reason)
    const stream=createUIMessageStream({execute:({writer})=>{
      writer.write({type:'start'})
      if(start) {
        const toolCallId='call-'+start.terms.request
        writer.write({type:'tool-input-available',toolCallId,toolName:'register',input:start.terms})
        writer.write({type:'tool-approval-request',toolCallId,approvalId:start.approval})
      } else {
        writer.write({type:'text-start',id:'result'})
        writer.write({type:'text-delta',id:'result',delta:end!})
        writer.write({type:'text-end',id:'result'})
      }
      writer.write({type:'finish'})
    }})
    return createUIMessageStreamResponse({stream})
  } catch(e) {return failure(e)}
}
