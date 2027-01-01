// Show the selected local reader and its validated conversation.
// Book: Chapter 17, section 17.1
// Run: npm start
import { active } from '../storage.ts'
import { inspect } from '../messages.ts'
export const dynamic = 'force-dynamic'
export default async function Page() {
  try {
    const target = active()
    const view = await inspect(target.file,target.release)
    return <main><h1>Receipt desk</h1><p>Reader {target.release} · Messages {view.transcript.length}</p>
      {view.transcript.map(item=><section key={String(item.id)}><h2>{String(item.id)} · v{String(item.version)}</h2>
        <p>{typeof item.message.content === 'string' ? item.message.content :
          item.message.content.map(p=>p.type === 'text' ? p.text : '').join(' ')}</p></section>)}
      <p>Registrations {String(view.registrations)}</p></main>
  } catch {return <main><h1>Receipt desk paused</h1><p>Run the local inspection before selecting a reader.</p></main>}
}
