// Read committed state on every request.
// Book: Chapter 12, section 12.2
// Run: npm run dev
import {open,order,view} from '../store.ts'
export const dynamic='force-dynamic'
export default function Page() {
  const db=open()
  try {
    const row=view(db,order())
    return <main><h1>Recover an interrupted chat</h1><h2>{row.id}</h2>
      <dl>{Object.entries({Connection:row.link,Receiver:row.receiver,
        Application:row.business,'Saved pieces':row.saved,
        'Draft preview':row.pending||'—','Last complete turn':row.complete})
        .map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
      <p>Refresh after running an example in the second terminal.</p></main>
  } finally {db.close()}
}
