import { cookies } from 'next/headers'
import { current } from '../case.ts'
import { openDesk,subject } from '../store.ts'
import Card from './card'
export default async function Page() {
 const db=openDesk()
 try {
  const owner=subject(db,(await cookies()).get('desk13')?.value)
  const {orderId}=current()
  const rows=owner?db.prepare('SELECT * FROM requests WHERE owner=? AND order_id=? ORDER BY request').all(owner,orderId):[]
  return <main><h1>Decision desk</h1><p>Selected order {orderId}</p>
   {!owner?<form method="post" action="/api/session"><button>Open local session</button></form>:
    <><p>Signed in as {owner}</p>{!rows.length && <p>No available requests</p>}{rows.map(row=>
     <section key={String(row.request)}><h2>{String(row.request)}</h2>
     <p>{[row.policy,'revision '+row.revision,row.state,row.decision,row.registration].filter(Boolean).join(' · ')}</p>
     <Card request={String(row.request)} revision={Number(row.revision)}/></section>)}</>}
   </main>
 } finally {db.close()}
}
