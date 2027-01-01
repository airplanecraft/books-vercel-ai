// Bind the read tool to the synthetic first session.
// Book: Chapter 16, section 16.1
// Run: node example.ts lookup
import {tool} from 'ai'
import {z} from 'zod'
// region: fixture
const orders = [
  {id:'O-101', owner:'first', policy:'P-905 Travel'},
  {id:'O-102', owner:'first', policy:'P-914 Home'},
  {id:'O-201', owner:'second', policy:'P-807 Auto'}
]
export const lookup = tool({
  description:'Find a policy for the local session',
  inputSchema:z.object({id:z.string()}),
  execute:async ({id}) =>
    orders.find(row => row.owner === 'first' && row.id === id)
      ?.policy ?? 'Unavailable'
})
// endregion
export function runLookup(id: string) {
  return lookup.execute!({id},{toolCallId:'probe',messages:[],context:{}})
}
