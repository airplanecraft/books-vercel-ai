// Script two SDK steps with explicit model-side token counts.
// Book: Chapter 15, section 15.2
// Run: node trace.ts slow-model
import {MockLanguageModelV4} from 'ai/test'
import {setTimeout as delay} from 'node:timers/promises'
import type {Answer} from './judge.ts'
export const fixtureUsage = {
  inputTokens:{total:12,noCache:12,cacheRead:0,cacheWrite:0},
  outputTokens:{total:4,text:4,reasoning:0}
}
export function localModel(answer:Answer,wait:number,times:number[]) {
  return new MockLanguageModelV4({doGenerate:async ({prompt})=>{
    const start=performance.now()
    if(wait) await delay(wait)
    const final=prompt.at(-1)?.role==='tool'
    const content=final ? [{type:'text' as const,text:JSON.stringify(answer)}]
      : [{type:'tool-call' as const,toolName:'receipts',toolCallId:'call-1',input:'{}'}]
    const reason=final ? 'stop' : 'tool-calls'
    times.push(performance.now()-start)
    return {content,usage:fixtureUsage,finishReason:{unified:reason,raw:reason},warnings:[]}
  }})
}
