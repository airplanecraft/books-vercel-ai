// Replace app/practice/page.tsx.
// Book: Chapter 4, section 4.4
// Run: node dev.mjs
'use client'
import {useChat} from '@ai-sdk/react'
import {DefaultChatTransport} from 'ai'
import {useState} from 'react'

const transport = new DefaultChatTransport({api:'/api/chat'})

export default function Practice() {
  const [question, setQuestion] = useState('')
  const {messages,sendMessage,status,regenerate} = useChat({transport})
  const count = messages.filter(message=>message.role==='user').length
  function send(): void {
    if (count || status !== 'ready' || !question.trim()) return
    void sendMessage({text:question},{body:{fail:true}})
    setQuestion('')
  }
  return <main>
    <h1>Lost property</h1>
    <label>Question <input value={question} maxLength={200}
      disabled={count>0} onChange={event=>setQuestion(event.target.value)}/></label>
    <button disabled={count>0 || !question.trim() || status!=='ready'}
      onClick={send}>Send</button>
    {status==='error' && <button onClick={()=>void regenerate()}>Retry</button>}
    <p role="status">{status} · Questions {count}</p>
    <ol>{messages.map(message=>
      <li key={message.id}>
        <strong>{message.role} </strong>
        {message.parts.map((item,index)=>
          item.type==='text'?<span key={index}>{item.text}</span>:null)}
      </li>)}</ol>
  </main>
}
