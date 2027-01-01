// Run authorized operations and discard results from obsolete form states.
// Book: Chapter 18, section 18.2
// Run: node dev.mjs
'use client'
import {useRef,useState} from 'react'
import ResultCard from './result'
export default function Desk({initial}:{initial:string}){
  const [order,setOrder]=useState(initial),[op,setOp]=useState('quote')
  const [date,setDate]=useState('2027-04-01'),[tick,setTick]=useState(4)
  const [reply,setReply]=useState<Record<string,unknown>|null>(null),[actor,setActor]=useState('alpha')
  const sequence=useRef(0)
  function invalidate(){sequence.current++;setReply(null)}
  async function submit(){
    invalidate()
    const token=sequence.current
    document.cookie='desk='+actor+'; Path=/; SameSite=Strict'
    try {
      const res=await fetch('/api/desk',{method:'POST',body:JSON.stringify({op,order,date,tick,rev:2,id:'R-17'})})
      const data=await res.json()
      if(sequence.current===token)setReply(data)
    }catch{
      if(sequence.current===token)setReply({error:'Connection lost. Read the receipt before retrying.'})
    }
  }
  return <section><label>Demo login <select aria-label="Demo login" value={actor} onChange={e=>{invalidate();setActor(e.target.value)}}><option>alpha</option><option>beta</option><option>gamma</option></select></label>
    <label>Order <input value={order} onChange={e=>{invalidate();setOrder(e.target.value)}}/></label>
    <label>Incident date <input type="date" value={date} onChange={e=>{invalidate();setDate(e.target.value)}}/></label>
    <label>Operation <select aria-label="Operation" value={op} onChange={e=>{invalidate();setOp(e.target.value)}}>{['quote','confirm','receipt','evidence','handoff','card'].map(x=><option key={x}>{x}</option>)}</select></label>
    <label>Evidence tick <input type="number" value={tick} onChange={e=>{invalidate();setTick(Number(e.target.value))}}/></label>
    <button onClick={submit}>Run operation</button>
    <div aria-live="polite">{reply?<ResultCard value={reply}/>:<p>Choose an operation.</p>}</div></section>
}
