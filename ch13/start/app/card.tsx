'use client'
import { useState } from 'react'
import { generateId } from 'ai'
import type { UIMessage } from 'ai'
type Props={request:string,revision:number}
export default function Card({request,revision}:Props) {
  const [report,setReport]=useState('')
  const [slow,setSlow]=useState(false)
  const [busy,setBusy]=useState(false)
  async function submit(choice:'confirm'|'decline') {
    setBusy(true)
    const confirmation=generateId()
    setReport('Sending '+confirmation)
    try {
      const response=await fetch('/api/decision',{method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({request,revision,choice,confirmation,slow})})
      const result=await response.json()
      const text=result.row ? [result.changed+' changed',result.row.state,
        result.row.decision,result.row.registration].filter(Boolean).join(' · ') : 'Unavailable'
      const message:UIMessage={id:generateId(),role:'assistant',parts:[{type:'text',text}]}
      setReport(message.parts.flatMap(p=>p.type==='text'?[p.text]:[]).join(''))
    } catch {setReport('Response unavailable. Refresh to check the request.')}
    finally {setBusy(false)}
  }
  return <div><label><input type="checkbox" checked={slow} onChange={e=>setSlow(e.target.checked)}/> Delay write</label>
    <button disabled={busy} onClick={()=>submit('confirm')}>Confirm</button>
    <button disabled={busy} onClick={()=>submit('decline')}>Decline</button>
    <p role="status">{report}</p></div>
}
