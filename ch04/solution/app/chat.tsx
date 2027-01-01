// Keep the draft separate.
// Book: Chapter 4, section 4.1
// Run: node dev.mjs
// region: connect
'use client'
import {useChat} from '@ai-sdk/react'
import {DefaultChatTransport} from 'ai'
import {useState} from 'react'

const transport = new DefaultChatTransport({
  api: '/api/chat'
})

export default function ChatDesk({order}:{order:string}) {
  const [draft, setDraft] = useState('Keep what for ' + order + '?')
  const [fail, setFail] = useState(false)
  const {messages, status, sendMessage, regenerate} =
    useChat({transport})
  // endregion
  const count = messages.filter(message=>message.role==='user').length
  const busy = status !== 'ready' || count >= 5
  // region: send
  function send(): void {
    if (busy || !draft.trim()) return
    void sendMessage({text:draft}, {body:{fail}})
    setDraft('')
    setFail(false)
  }
  // endregion
  // region: retry
  const retry = status === 'error' &&
    <button onClick={() => void regenerate()}>
      Retry
    </button>
  // endregion
  // region: render
  const render = messages.map(message =>
    <li key={message.id}>
      <strong>{message.role} </strong>
      {message.parts.map((item, index) =>
        item.type === 'text'
          ? <span key={index}>{item.text}</span>
          : null
      )}
    </li>
  )
  // endregion
  return <main>
    <h1>Receipt desk</h1>
    <p role="status">{status} · Questions {count}</p>
    <label>Question <input value={draft} maxLength={200}
      onChange={event=>setDraft(event.target.value)}/></label>
    <p><label><input type="checkbox" checked={fail}
      onChange={event=>setFail(event.target.checked)}/> Fail next send</label></p>
    <button disabled={busy || !draft.trim()} onClick={send}>Send</button>
    {retry}
    {count===5 && <p>Reload to start again.</p>}
    <ol style={{overflowWrap:'anywhere'}}>{render}</ol>
    <details>
      <summary>Inspect messages</summary>
      <pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>
        {JSON.stringify(messages,null,2)}
      </pre>
    </details>
  </main>
}
