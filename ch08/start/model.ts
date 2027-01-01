// Script the local model's side of the conversation.
// Book: Chapter 8, section 8.1
// Run: node example.ts agent
import {MockLanguageModelV4} from 'ai/test'
const usage = {
  inputTokens:{total:undefined,noCache:undefined,cacheRead:undefined,cacheWrite:undefined},
  outputTokens:{total:undefined,text:undefined,reasoning:undefined}
}
export type Mode = 'agent' | 'once' | 'repeat' | 'parallel' | 'reject'
export function endpoint(mode: Mode, inputs: string[]) {
  let serial = 0
  function call(name: string, args: object) {
    return {type:'tool-call' as const,toolName:name,toolCallId:'c'+ ++serial,input:JSON.stringify(args)}
  }
  return new MockLanguageModelV4({doGenerate:async ({prompt}) => {
    const last = prompt.at(-1)
    const prior = last?.role === 'tool' ? last.content.find(p=>p.type === 'tool-result') : undefined
    const value = prior?.output.type === 'json' ? prior.output.value : null
    inputs.push(prior ? prior.toolName+' '+JSON.stringify(value) : 'question')
    if (mode === 'reject') throw Error('Local endpoint declines tool-enabled requests')
    const record = value && typeof value === 'object' && !Array.isArray(value) ? value : {}
    const content = []
    if (mode === 'repeat' || mode === 'parallel' || !prior) {
      content.push(call('policy',{}))
      if (mode === 'parallel') content.push(call('policy',{}))
    } else if (prior.toolName === 'policy' && 'policyId' in record && typeof record.policyId === 'string') {
      content.push(call('clause',{policyId:record.policyId}))
    } else {
      content.push({type:'text' as const,text:String('heading' in record ? record.heading : 'Record unavailable')})
    }
    const reason = content[0].type === 'text' ? 'stop' : 'tool-calls'
    return {content,finishReason:{unified:reason,raw:reason},usage,warnings:[]}
  }})
}
