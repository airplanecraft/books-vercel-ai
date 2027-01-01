// Write a tool card and verified evidence into the SDK stream.
// Book: Chapter 7, section 7.3
// Run: node dev.mjs --port 3507
import { createUIMessageStream, createUIMessageStreamResponse } from 'ai'
import { current } from '../../../case.ts'
import { retrieve } from '../../../retrieve.ts'
import { answer } from '../../../answer.ts'
import type { DeskMessage } from '../../../parts.ts'
export async function POST(req:Request) {
  const {day,mode} = await req.json()
  const stream = createUIMessageStream<DeskMessage>({execute:async ({writer})=>{
    const toolCallId = 'lookup'
    writer.write({type:'start'})
    writer.write({type:'tool-input-available',toolCallId,toolName:'clauses',input:{day}})
    // region: progress
    writer.write({type:'data-progress',transient:true,
      data:{label:'Reading policy…'}})
    // endregion
    try {
      if (mode === 'timeout') throw Error('Lookup timed out.')
      const {hits} = retrieve(current().orderId,day,process.env.DESK_SESSION ?? 'first')
      const source = await answer(hits,mode)
      // region: source
      writer.write({type:'tool-output-available',toolCallId,
        output:{count:hits.length}})
      if (source) writer.write({type:'data-source',id:source.id,data:source})
      // endregion
    } catch (error) {
      writer.write({type:'tool-output-error',toolCallId,
        errorText:error instanceof Error ? error.message : 'Lookup failed.'})
    }
    writer.write({type:'finish'})
  }})
  return createUIMessageStreamResponse({stream})
}
