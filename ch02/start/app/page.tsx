// Choose an input to inspect.
// Book: Chapter 2, section 2.1
// Run: node dev.mjs
'use client'
import {useState} from 'react'

export default function Page() {
  const [mode, choose] = useState('plain')
  return <main>
    <p>INSURANCE DESK / 02</p>
    <h1>Inspect a generation request</h1>
    <label>Example <select value={mode} onChange={event=>choose(event.target.value)}>
      {['plain','one','English','French'].map(value=>
        <option key={value}>{value}</option>)}
    </select></label>
    <p>Run this in a second terminal in this app directory.</p>
    <pre style={{background:'#401c45',color:'#fff',padding:18,overflow:'auto'}}>
      npm run example -- {mode}</pre>
    <p>Compare the incoming words with the reply. Choosing an example here sends nothing.</p>
  </main>
}
