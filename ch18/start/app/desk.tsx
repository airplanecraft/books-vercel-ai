// Inspect one result at a time in the synthetic console.
// Book: Chapter 18, section 18.2
// Run: npm run dev
'use client'
import {useState} from 'react'
export default function Desk({initial}:{initial:string}){
  const [order,setOrder]=useState(initial),[op,setOp]=useState('quote')
  const [date,setDate]=useState('2027-04-01'),[tick,setTick]=useState(4)
  const [reply,setReply]=useState('Ready'),[actor,setActor]=useState('alpha')
  async function submit(){
    document.cookie='desk='+actor+'; Path=/; SameSite=Strict'
    try {
    const res=await fetch('/api/desk',{method:'POST',body:JSON.stringify({op,order,date,tick,rev:2,id:'R-17'})})
    setReply(JSON.stringify(await res.json(),null,2))
    }catch{setReply(JSON.stringify({error:'Connection lost. Read the receipt before retrying.'}))}
  }
  return <section><label>Demo login <select value={actor} onChange={e=>setActor(e.target.value)}><option>alpha</option><option>beta</option><option>gamma</option></select></label>
    <label>Order <input value={order} onChange={e=>setOrder(e.target.value)}/></label>
    <label>Incident date <input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label>
    <label>Operation <select aria-label="Operation" value={op} onChange={e=>setOp(e.target.value)}>{['quote','confirm','receipt','evidence','handoff','card'].map(x=><option key={x}>{x}</option>)}</select></label>
    <label>Evidence tick <input type="number" value={tick} onChange={e=>setTick(Number(e.target.value))}/></label>
    <button onClick={submit}>Run operation</button><pre aria-live="polite">{reply}</pre></section>
}
