// Inspect a bounded local run from the desk.
// Book: Chapter 8, section 8.1
// Run: node dev.mjs --port 3508
import {current} from '../case.ts'
import {session} from '../records.ts'
import {run} from '../loop.ts'
export const dynamic = 'force-dynamic'
export default async function Page({searchParams}:{searchParams:Promise<{mode?:string}>}) {
  const {mode} = await searchParams
  const order = current().orderId
  const selected = mode==='once'||mode==='reject'||mode==='repeat'||mode==='parallel' ? mode : 'agent'
  const result = await run(selected,order,session())
  return <main><h1>Clause investigation</h1><p>Selected order {order}</p>
    <form><label>Local model behavior <select name="mode" defaultValue={selected}>
      {['agent','once','reject','repeat','parallel'].map(m=><option key={m}>{m}</option>)}
    </select></label> <button>Run investigation</button></form>
    <h2>{result.state}</h2><p>{result.text}</p>
    <h3>Model inputs</h3><ol>{result.inputs.map((s,i)=><li key={i}>{s}</li>)}</ol>
    <p>Completed steps: {result.steps.length}. Tool executions: {result.executions.length}.</p>
  </main>
}
