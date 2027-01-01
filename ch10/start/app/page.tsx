// Inspect the durable response returned to the currently selected lab session.
// Book: Chapter 10, section 10.4
// Run: node dev.mjs --port 3510
'use client'
import {useEffect,useState} from 'react'
export default function Page() {
  const [view,setView]=useState('Loading…')
  const [busy,setBusy]=useState(true)
  async function run(action='',thread='') {
    setBusy(true)
    setView('Loading…')
    try {
      const query=new URLSearchParams()
      if(thread) query.set('thread',thread)
      if(action) query.set('action',action)
      let response=await fetch('/api/desk?'+query,{method:action?'POST':'GET',cache:'no-store'})
      if(action==='switch' && response.ok) response=await fetch('/api/desk',{cache:'no-store'})
      setView(JSON.stringify(await response.json(),null,2))
    } catch { setView('Request failed. Check the server and reload.') }
    finally { setBusy(false) }
  }
  useEffect(()=>{void run()},[])
  return <main><h1>Conversation archive</h1><p>Read the current account’s saved turn and request.</p>
    <fieldset disabled={busy}><button onClick={()=>run('save')}>Save turn</button>{' '}
    <button onClick={()=>run('register')}>Register request</button>{' '}
    <button onClick={()=>run('switch')}>Switch lab account</button>{' '}
    <button onClick={()=>run('','O-101')}>Inspect O-101</button>{' '}
    <button onClick={()=>run()}>Reload current order</button></fieldset>
    <pre aria-live="polite">{view}</pre></main>
}
