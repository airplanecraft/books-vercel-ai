// Run the evidence path from a local session.
// Book: Chapter 7, section 7.2
// Run: node example.ts O-101 2027-04-01
import { current } from './case.ts'
import { retrieve } from './retrieve.ts'
import { answer } from './answer.ts'
const [order=current().orderId, day='2027-04-01', mode='normal'] = process.argv.slice(2)
try {
  const {policy,edition,hits} = retrieve(order,day,process.env.DESK_SESSION ?? 'first')
  console.log(order,policy,'edition',edition,'on',day)
  console.log('eligible:',hits.map(row=>row.id).join(', ') || 'none')
  const source = await answer(hits,mode)
  console.log(source ? source.id+' | '+source.text : 'No applicable clause.')
} catch (error) { console.log(error instanceof Error ? error.message : 'Lookup failed.') }
