// Show the latest lookup and return focus to a stable result heading.
// Book: Chapter 7, section 7.4
// Run: node dev.mjs --port 3507
'use client'
import { labels } from '../notices'
import { useChat } from '@ai-sdk/react'
import { useEffect, useRef, useState } from 'react'
import type { DeskMessage } from '../parts'
export default function Clauses({order}:{order:string}) {
  const [day,setDay] = useState('2027-04-01')
  const [mode,setMode] = useState('normal')
  const [progress,setProgress] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const submit = useRef<HTMLButtonElement>(null)
  const pending = useRef(false)
  const {messages,sendMessage,status,error,setMessages} = useChat<DeskMessage>({
    onData(part) { if (part.type === 'data-progress') setProgress(part.data.label) }
  })
  const busy = status === 'submitted' || status === 'streaming'
  useEffect(()=>{
    if (pending.current && !busy) {
      pending.current = false
      setProgress('')
      heading.current?.focus()
    }
  },[busy,status])
  async function run(choice:string) {
    if (busy) return
    pending.current = true
    setMessages([])
    await sendMessage({text:'Which record should I keep?'},{body:{day,mode:choice}})
  }
  const parts = [...messages].reverse().find(m=>m.role === 'assistant')?.parts ?? []
  const tool = parts.find(p=>p.type === 'tool-clauses')
  const source = parts.find(p=>p.type === 'data-source')
  const failed = Boolean(error || tool?.state === 'output-error')
  return <><h1>Clause desk</h1><p>Order {order}</p>
    <form onSubmit={e=>{e.preventDefault();void run(mode)}}>
      <label htmlFor="day">Event date</label><input id="day" type="date" required value={day} onChange={e=>setDay(e.target.value)}/>
      <label htmlFor="mode">Lab condition</label><select id="mode" value={mode} onChange={e=>setMode(e.target.value)}>
        <option value="normal">Normal</option><option value="timeout">Timeout</option><option value="stale">Stale citation</option></select>
      <button ref={submit} disabled={busy}>Look up clause</button>
    </form><p role="status">{progress}</p>
    <section aria-labelledby="result"><h2 id="result" tabIndex={-1} ref={heading}>Lookup result</h2>
      {tool?.state === 'input-available' && <p>{labels.checking}</p>}
      {tool?.state === 'output-available' && !tool.output.count && <p>{labels.empty}</p>}
      {source && <article><h3>{source.data.id} · {source.data.product}</h3>
        <p>Edition {source.data.edition} · {source.data.from} to before {source.data.until}</p>
        <blockquote>{source.data.text}</blockquote></article>}
      {failed && <><p>{tool?.state === 'output-error' ? tool.errorText : 'Connection failed.'}</p>
        <button onClick={()=>{setMode('normal');void run('normal')}}>Retry normally</button></>}
      {(failed || tool?.state === 'output-available') && <button onClick={()=>submit.current?.focus()}>Back to lookup</button>}
    </section></>
}
