// Compare the notices for seven prepared replies.
// Book: Chapter 5, section 5.4
// Run: node dev.mjs
'use client'
import { useState } from 'react'

export default function Page() {
  const [name,select] = useState('normal')
  const [notice,show] = useState('')
  const [busy,wait] = useState(false)
  async function inspect(): Promise<void> {
    wait(true)
    show('')
    try {
      const response = await fetch('/api/intent?sample='+name,{cache:'no-store'})
      if (!response.ok) throw Error()
      show((await response.json()).message)
    } catch {
      show('Could not load sample')
    } finally {
      wait(false)
    }
  }
  return <main>
    <h1>Review desk</h1>
    <p>Choose a prepared reply. This desk can only show a notice.</p>
    <label>Sample <select disabled={busy} value={name} style={{font:'inherit'}}
      onChange={event=>{select(event.target.value);show('')}}>
      {['normal','missing','reversed','same','advice','lookup','unclear'].map(
        value=><option key={value}>{value}</option>)}
    </select></label>{' '}
    <button disabled={busy} onClick={inspect} style={{font:'inherit'}}>Inspect</button>
    <p role="status">{busy?'Checking…':notice}</p>
  </main>
}
