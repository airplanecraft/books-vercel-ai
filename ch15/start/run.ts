// Collect SDK tool events and elapsed wall time for one answer.
// Book: Chapter 15, section 15.2
// Run: node trace.ts slow-tool
import {generateText,tool,stepCountIs} from 'ai'
import {z} from 'zod'
import {setTimeout as delay} from 'node:timers/promises'
import {randomUUID} from 'node:crypto'
import type {DatabaseSync} from 'node:sqlite'
import {evidence,type Receipt} from './store.ts'
import {localModel} from './model.ts'
import type {Answer} from './judge.ts'
export async function investigate(db:DatabaseSync,order:string,at:number,
  answer:Answer,mode:string) {
  const request=randomUUID()
  const modelMs:number[]=[]
  let toolMs=0
  let rows:Receipt[]=[]
  const links:{request:string,call:string,receipts:string[]}[]=[]
  // region: correlate
  const receipts=tool({
    description:'Read receipts visible at the answer cutoff',
    inputSchema:z.object({}),
    execute:async (_input,{toolCallId})=>{
      const start=performance.now()
      if(mode==='slow-tool') await delay(60)
      rows=evidence(db,order,at)
      links.push({request,call:toolCallId,receipts:rows.map(r=>r.id)})
      toolMs=performance.now()-start
      return rows
    }
  })
  // endregion
  // region: measure
  const start=performance.now()
  const result=await generateText({
    model:localModel(answer,mode==='slow-model'?35:0,modelMs),
    prompt:'Check this refund.',tools:{receipts},stopWhen:stepCountIs(2),
    maxRetries:0
  })
  const elapsed=performance.now()-start
  if(links.length!==1 || result.steps.length!==2) {
    throw Error('Incomplete trace')
  }
  const reply=JSON.parse(result.text) as Answer
  return {request,order,at,links,rows,reply,elapsed,toolMs,modelMs,
    mockInput:result.totalUsage.inputTokens,
    mockOutput:result.totalUsage.outputTokens}
  // endregion
}
export type Turn = Awaited<ReturnType<typeof investigate>>
