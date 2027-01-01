// Exercise the HTTP boundary in memory.
// Book: Chapter 4, section 4.3
// Run: node --test lab.test.ts
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {POST} from './app/api/chat/route.ts'
import {Chat} from '@ai-sdk/react'
import {DefaultChatTransport} from 'ai'

function submit(messages: unknown): Promise<Response> {
  return POST(new Request('http://localhost/api/chat', {
    method:'POST',body:JSON.stringify({messages})
  }))
}
test('reject bad history before generation', async () => {
  const question = {id:'a', role:'user',parts:[{type:'text',text:'Help'}]}
  for(const messages of [[],[{}],[{...question,role:'system'}],[{...question,id:1}],
    [{...question,parts:[{type:'file'}]}],[{...question,parts:[{type:'text',text:'x'.repeat(201)}]}],
    [question,question], [question,{...question,role:'assistant'},question]]) {
    assert.equal((await submit(messages)).status,400)
  }
})
test('repeat a request without adding another question', async () => {
  const ids: string[][] = []
  const chat = new Chat({transport:new DefaultChatTransport({
    api:'http://localhost/api/chat',
    fetch: async (input, options) => {
      const request = new Request(input,options)
      ids.push((await request.clone().json()).messages.map((entry:{id:string})=>entry.id))
      return POST(request)
    }
  })})
  await chat.sendMessage({text:'Help'},{body:{fail:true}})
  assert.equal(chat.status,'error')
  await chat.regenerate()
  assert.equal(chat.status,'ready')
  assert.equal(ids[0].length,1)
  assert.deepEqual(ids[0],ids[1])
  assert.deepEqual(chat.messages.map(entry=>entry.role),['user','assistant'])
  await chat.sendMessage({text:'Again?'})
  assert.equal(chat.messages.length,4)
  assert.equal(chat.status,'ready')
})
