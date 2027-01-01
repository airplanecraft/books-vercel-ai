// Run after npm ci in ch04/start. Book: Chapter 4. Run: node tests/ch04.mjs
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
const root = new URL('../ch04/start/',import.meta.url)
const require = createRequire(new URL('package.json',root))
test('ch04/start/solutions/size.ts',()=>{
  const output = execFileSync(process.execPath,['solutions/size.ts'],{cwd:root,encoding:'utf8'})
  assert.deepEqual(output.match(/HTTP \d+/g),['HTTP 200','HTTP 400'])
  assert.equal(output.split('Core input').length,2)
})
test('ch04/start/solutions/lost.tsx uses the same question on retry',async ()=>{
  const ts=require('typescript')
  const {Chat}=require('@ai-sdk/react')
  const {DefaultChatTransport}=require('ai')
  const {POST}=await import(new URL('app/api/chat/route.ts',root))
  const requests=[]
  const chat=new Chat({transport:new DefaultChatTransport({
    api:'http://localhost/api/chat',
    fetch:async (url,options)=>{
      const request=new Request(url,options)
      requests.push(await request.clone().json())
      return POST(request)
    }
  })})
  const source=readFileSync(new URL('solutions/lost.tsx',root),'utf8')
  const compiled=ts.transpileModule(source,{compilerOptions:{
    jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022
  }})
  const component={}
  // Replace only the hooks, so the handlers operate on a real chat without a DOM.
  let draft='What should I keep?'
  const load=name=>name==='react'?{useState:()=>[draft,value=>draft=value]}:
    name==='@ai-sdk/react'?{useChat:()=>chat}:require(name)
  new Function('require','exports',compiled.outputText)(load,component)
  function click(label) {
    const button=component.default().props.children.find(child=>child?.props?.children===label)
    assert.ok(button && !button.props.disabled)
    button.props.onClick()
  }
  async function waitFor(status) {
    for(let index=0;index<250 && chat.status!==status;index++)
      await new Promise(resolve=>setTimeout(resolve,20))
    assert.equal(chat.status,status)
  }
  click('Send')
  await waitFor('error')
  click('Retry')
  await waitFor('ready')
  assert.equal(requests.length,2)
  assert.deepEqual(requests[0].messages,requests[1].messages)
  assert.deepEqual(chat.messages.map(entry=>entry.role),['user','assistant'])
})
