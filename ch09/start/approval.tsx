// Display the SDK approval part and send the two decisions in order.
// Book: Chapter 9, section 9.2
// Run: node dev.mjs
'use client'
import {useChat} from '@ai-sdk/react'
import {useState} from 'react'
import type {Terms} from './ledger.ts'
export default function Approval() {
  const {messages,sendMessage,addToolApprovalResponse,status,error}=useChat()
  const [order,setOrder]=useState('')
  const [reason,setReason]=useState('Duplicate premium')
  const [note,setNote]=useState('')
  const busy=status==='streaming'||status==='submitted'
  async function post(id:string,action:string,approval?:string,choice?:boolean) {
    const reply=await fetch('/api/decision',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({id,action,approval,choice})})
    const data=await reply.json()
    if(!reply.ok) throw Error(data.error)
    return data
  }
  // region: choose
  async function choose(id:string,approval:string,choice:boolean) {
    try {
      await post(id,'decide',approval,choice)
      await addToolApprovalResponse({id:approval,approved:choice})
      await sendMessage(undefined,{body:{decision:id}})
    } catch(e) {setNote(String(e)+' — read saved state before retrying.')}
  }
  // endregion
  async function inspect(id:string,change=false) {
    try {
      const saved=await post(id,change?'change':'read')
      setNote(JSON.stringify(saved))
    } catch(e) {setNote(String(e))}
  }
  return <main><h1>Register a refund request</h1>
    <button onClick={async()=>setOrder((await (await fetch('/api/session',{method:'POST'})).json()).orderId)}>
      Open local session</button> <output>{order}</output>
    <p><label>Reason <input value={reason} maxLength={160} onChange={e=>setReason(e.target.value)}/></label></p>
    <button disabled={!order||busy||!reason.trim()} onClick={()=>sendMessage({text:reason},{body:{reason}})}>Propose</button>
    {messages.flatMap(m=>m.parts.map((p,i)=>{
      if(p.type==='text') return <p key={m.id+i}>{p.text}</p>
      if(p.type!=='tool-register') return null
      const t=p.input as Terms
      if(!t) return null
      return <section key={m.id+i}><h2>{t.order} · {t.cents} cents</h2>
        <p>{t.reason} · Revision {t.revision}</p><small>{t.request}</small>
        {p.state==='approval-requested' && <p>
          <button disabled={busy} onClick={()=>choose(t.request,p.approval.id,true)}>Approve</button>
          <button disabled={busy} onClick={()=>choose(t.request,p.approval.id,false)}>Decline</button></p>}
        <button disabled={busy} onClick={()=>inspect(t.request)}>Read saved state</button>
        <button disabled={busy} onClick={()=>inspect(t.request,true)}>Change terms</button>
        <button disabled={busy} onClick={async()=>{
          try {
            const saved=await post(t.request,'read')
            if(saved.choice===null) throw Error('Decision missing')
            if(p.state==='approval-requested') await addToolApprovalResponse({id:p.approval.id,approved:saved.choice})
            await sendMessage(undefined,{body:{decision:t.request}})
          } catch(e){setNote(String(e))}
        }}>Resume saved decision</button></section>
    }))}
    <p role="status">{note}</p>{error && <p role="alert">{error.message}</p>}</main>
}
