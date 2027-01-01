// Display the durable decision separately from delivery status.
// Book: Chapter 16, section 16.3
// Run: node dev.mjs --port 3516
'use client'
import {useEffect,useState} from 'react'
type Card = {revision:number,decision:string|null,delivery?:string,draft?:string}
export default function Desk() {
  const [mode,setMode] = useState('normal')
  const [card,setCard] = useState<Card>()
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  const url = '/api/desk?mode='+mode
  useEffect(()=>{
    let active = true
    setError('')
    fetch(url).then(async r=>{
      if(!r.ok) throw Error()
      const data = await r.json()
      if(active) setCard(data)
    }).catch(()=>{if(active)setError('Read failed. Check the seed and reload.')})
    return ()=>{active=false}
  },[url])
  async function submit(){
    setBusy(true)
    try {
      const r = await fetch(url,{method:'POST',headers:{'content-type':'application/json'},
        body:JSON.stringify({revision:card?.revision})})
      if(!r.ok) throw Error()
      setCard(await r.json())
    }catch{setError('Request failed. Reload to read the record.')}
    finally{setBusy(false)}
  }
  return <><label htmlFor="scenario">Scenario</label>
    <select id="scenario" value={mode} disabled={busy} onChange={e=>{
      setCard(undefined);setMode(e.target.value)
    }}>{['normal','before','after','duplicate'].map(x=><option key={x}>{x}</option>)}</select>
    <p data-testid="revision">Revision {card?.revision ?? '…'}</p>
    <output aria-label="Decision">{card ? card.decision ?? 'Pending' : 'Loading'}</output>
    <p role="status">{error || (card?.delivery ? card.draft+' · '+card.delivery : '')}</p>
    <button disabled={!card || busy || !!card.decision} onClick={submit}>Register request</button></>
}
