// Query a two-title catalogue with one or two requests in a generation.
// Book: Chapter 8, section 8.4
// Run: node library.ts
import {tool,ToolLoopAgent,stepCountIs} from 'ai'
import {MockLanguageModelV4} from 'ai/test'
import {z} from 'zod'
export async function library(titles:string[],limit:number) {
  const catalogue:Record<string,string> = {Tides:'B2',Stone:'C3'}
  const executed:string[] = []
  let turn=0
  const model=new MockLanguageModelV4({doGenerate:async({prompt})=>{
    const last=prompt.at(-1)
    const shelves = last?.role==='tool' ? last.content.flatMap(p=>
      p.type==='tool-result' && p.output.type==='text' ? [p.output.value] : []) : []
    const content=turn++ === 0 ? titles.map((title,i)=>({
      type:'tool-call' as const,toolCallId:'book'+i,toolName:'shelf',input:JSON.stringify({title})
    })) : [{type:'text' as const,text:shelves.join(', ')}]
    const reason=turn===1?'tool-calls':'stop'
    return {content,finishReason:{unified:reason,raw:reason},warnings:[],
      usage:{inputTokens:{total:undefined,noCache:undefined,cacheRead:undefined,cacheWrite:undefined},
        outputTokens:{total:undefined,text:undefined,reasoning:undefined}}}
  }})
  const shelf=tool({inputSchema:z.object({title:z.string()}),execute:async({title})=>{
    executed.push(title)
    return catalogue[title] ?? 'Unknown'
  }})
  const result=await new ToolLoopAgent({model,tools:{shelf},stopWhen:stepCountIs(limit)}).generate({prompt:'Find shelves'})
  return {steps:result.steps.map(s=>s.toolCalls.length),executed,text:result.text}
}
if(import.meta.main) console.log(await library(['Tides'],2))
