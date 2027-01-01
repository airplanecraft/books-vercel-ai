// Compare manual and model-directed reads.
// Book: Chapter 8, section 8.2
// Run: node example.ts manual O-101
const current = () => ({orderId:'O-102'})
import {manual,session} from './records.ts'
import {run} from './loop.ts'
const [mode='agent',order=current().orderId,limit='3'] = process.argv.slice(2)
console.log('Input',order,'session',session())
if(mode === 'manual') console.log(JSON.stringify(manual(session(),order)))
else if(mode==='agent'||mode==='once'||mode==='reject'||mode==='repeat'||mode==='parallel') {
  const r = await run(mode,order,session(),Number(limit))
  console.log('Model inputs:',r.inputs.join(' → '))
  console.log('Requests per completed step:',JSON.stringify(r.steps))
  console.log('Executed:',JSON.stringify(r.executions))
  console.log('Exit:',r.state)
  if(r.text) console.log(r.text)
} else throw Error('Choose manual, once, agent, repeat, parallel or reject')
