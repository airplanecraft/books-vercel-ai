// Display a single response to an order lookup.
// Book: Chapter 6, section 6.1
// Run: node dev.mjs --port 3506
'use client'
import {useState} from 'react'
export default function Desk({initial}:{initial:string}) {
  const [orderId,setOrder] = useState(initial)
  const [result,setResult] = useState('')
  const [busy,setBusy] = useState(false)
  async function run() {
    setBusy(true)
    setResult('')
    try {
      const response = await fetch('/api/lookup',{method:'POST',
        headers:{'Content-Type':'application/json'},body:JSON.stringify({orderId})})
      setResult(JSON.stringify(await response.json(),null,2))
    } catch {setResult('Connection failed. Check the local server and retry.')}
    finally {setBusy(false)}
  }
  return <main><h1>Find a policy</h1><form onSubmit={e=>{e.preventDefault();void run()}}>
    <label htmlFor="order">Order number</label><input id="order" value={orderId}
      disabled={busy} onChange={e=>{setOrder(e.target.value);setResult('')}}/>
    <button disabled={busy}>{busy?'Looking up…':'Find policy'}</button>
  </form><output aria-live="polite">{result}</output></main>
}
