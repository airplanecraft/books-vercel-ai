// Compare the same registered request at two evidence cutoffs.
// Book: Chapter 14, section 14.3
// Run: npm run dev -- --port 3514
import { connect, find } from '../store.ts'
import { report } from '../evidence.ts'
import { current } from '../case.ts'
export const dynamic = 'force-dynamic'
export default async function Page({searchParams}:{searchParams:Promise<{at?:string}>}){
  const { at='4' } = await searchParams
  const point = [2,3,4,5,6].includes(Number(at)) ? Number(at) : 4
  const db = connect()
  try {
    const order = current().orderId
    const reg = find(db,'first',order)
    return <main><h1>Refund evidence desk</h1><p>Selected order {order}</p>
      {!reg?.registration ? <p>No visible registration. In this folder run npm run example -- lose and refresh.</p> :
      <><p>R-17 · REG-17 · requested 100.00</p>
        <nav>{[2,3,4,5,6].map(t=><a key={t} href={'?at='+t}>Time {t}　</a>)}</nav>
        <h2>Earlier reply · time 3</h2><pre>{JSON.stringify(report(db,'first',order,3),null,2)}</pre>
        <h2>Selected reply · time {point}</h2><pre>{JSON.stringify(report(db,'first',order,point),null,2)}</pre></>}
    </main>
  } finally { db.close() }
}
