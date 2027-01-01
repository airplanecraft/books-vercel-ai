// Give the SDK one fixed request to dispatch.
// Book: Chapter 6, section 6.3
// Run: node index.ts O-101
import { generateText } from 'ai'
import { MockLanguageModelV4 } from 'ai/test'
import { lookup, session } from './lookup.ts'

export async function dispatch(orderId: string, audit: (s: string) => void) {
  const tools = {lookup: lookup(session(), audit)}
  const model = new MockLanguageModelV4({doGenerate: {
    content: [{type:'tool-call', toolCallId:'demo-1', toolName:'lookup',
      input:JSON.stringify({orderId})}],
    finishReason: {unified:'tool-calls',raw:'tool_calls'},
    usage:{inputTokens:{total:undefined,noCache:undefined,cacheRead:undefined,cacheWrite:undefined},
      outputTokens:{total:undefined,text:undefined,reasoning:undefined}},
    warnings:[]
  }})
  // region: dispatch
  const result = await generateText({model, tools, prompt:'Check '+orderId})
  const entry = result.toolResults[0]
  if (!entry) throw Error('No completed lookup')
  return entry.output
  // endregion
}
