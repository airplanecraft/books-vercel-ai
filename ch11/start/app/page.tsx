// Render the authorized archive from the local chapter database.
// Book: Chapter 11, section 11.4
// Run: npm run dev -- --port 3511
import { current } from '../case.ts'
import { read } from '../reader.ts'
export const dynamic = 'force-dynamic'
export default async function Page({searchParams}:{
  searchParams:Promise<Record<string,string|string[]|undefined>>
}) {
  const q = await searchParams
  const order = typeof q.order === 'string' ? q.order : current().orderId
  const id = typeof q.card === 'string' ? q.card : 'old'
  const result = await read(order,id,'first')
  return <main><h1>Refund history</h1><form>
    <label>Order <input name="order" defaultValue={order}/></label>
    <label>Saved card <select defaultValue={id} name="card">
      {['old','new','unknown','extra'].map(x=><option key={x}>{x}</option>)}
    </select></label><button>Read history</button></form>
    <h2>{result.status}</h2>{result.data && <section>
      <p>{result.policy} · {result.data.request} · {result.data.reasonCode}</p>
      <p>Saved revision {result.data.revision} · Current revision {result.live}</p>
      <p>History at {result.savedAt} · Request at {result.liveAt}</p>
      <p>Displayed format {result.data.format} · {result.data.amountCents} cents</p>
    </section>}</main>
}
