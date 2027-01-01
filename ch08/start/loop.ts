// Run a bounded local investigation.
// Book: Chapter 8, section 8.3
// Run: node example.ts repeat
import {generateText,ToolLoopAgent,stepCountIs} from 'ai'
import {endpoint,type Mode} from './model.ts'
import {deskTools} from './records.ts'
export async function run(mode: Mode, order: string, who: string, limit=3) {
  if (!Number.isInteger(limit) || limit < 1 || limit > 8) throw Error('Choose a limit from 1 to 8')
  const inputs: string[] = [], executions: string[] = []
  const model = endpoint(mode,inputs)
  const tools = deskTools(who,order,executions)
  const prompt = 'Find the clause heading for '+order
  try {
    // region: run
    const result = mode === 'once'
      ? await generateText({model,tools,prompt,maxRetries:0})
      : await new ToolLoopAgent({
          model,tools,stopWhen:stepCountIs(limit),maxRetries:0
        }).generate({prompt})
    // endregion
    const steps = result.steps.map(s=>s.toolCalls.length)
    const last = result.steps.at(-1)!
    const state = last.toolCalls.length ? 'human review' : 'answered'
    return {inputs,steps,executions,state,text:result.text}
  } catch (error) {
    if (mode !== 'reject') throw error
    return {inputs,steps:[],executions,state:'endpoint refused',text:String(error)}
  }
}
