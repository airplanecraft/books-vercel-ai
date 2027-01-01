// Ask the local model for a tool call and resume the SDK with trusted history.
// Book: Chapter 9, section 9.1
// Run: node example.ts approve
import {generateText,tool,type ModelMessage} from 'ai'
import {MockLanguageModelV4} from 'ai/test'
import {z} from 'zod'
import {Desk,type Actor,type Terms} from './ledger.ts'

const schema=z.object({request:z.string(), order:z.string(), reason:z.string(),
  revision:z.number(), cents:z.number()})
function local(terms?:Terms) {
  return new MockLanguageModelV4({doGenerate:{
    content:terms ? [{type:'tool-call',toolName:'register',toolCallId:'call-'+terms.request,
      input:JSON.stringify(terms)}] : [{type:'text',text:'Decision processed.'}],
    finishReason:{unified:terms?'tool-calls':'stop',raw:undefined},
    usage:{inputTokens:{total:undefined,noCache:undefined,cacheRead:undefined,cacheWrite:undefined},
      outputTokens:{total:undefined,text:undefined,reasoning:undefined}},warnings:[]
  }})
}
// region: tool
function registry(desk:Desk,actor:Actor,id:string) {
  return {register:tool({inputSchema:schema,needsApproval:true,
    execute:async input=>desk.register(actor,id,input)})}
}
// endregion
export async function begin(desk:Desk,actor:Actor,order:string,reason:string) {
  const terms=desk.propose(actor,order,reason)
  const prompt:ModelMessage={role:'user',content:reason}
  const result=await generateText({model:local(terms),messages:[prompt],tools:registry(desk,actor,terms.request)})
  const ask=result.content.find(part=>part.type==='tool-approval-request')
  if(!ask) throw Error('No approval requested')
  const row=desk.owned(actor,terms.request)
  row.history=[prompt,...result.response.messages]
  row.approval=ask.approvalId
  return {terms,approval:row.approval}
}
// region: resume
export async function resume(desk:Desk,actor:Actor,id:string) {
  const row=desk.owned(actor,id)
  if(row.choice === undefined || !row.history.length)
    throw Error('Decision missing')
  const response:ModelMessage={role:'tool',content:[{
    type:'tool-approval-response',
    approvalId:row.approval,approved:row.choice}]}
  await generateText({model:local(),tools:registry(desk,actor,id),
    messages:[...row.history,response]})
  if(row.choice && !row.receipt) throw Error('Registration refused')
  return row.receipt ?? 'Declined'
}
// endregion
