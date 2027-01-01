// Record chat state and HTTP replies in memory.
// Book: Chapter 4, section 4.4
// Run: node probe.ts
import {Chat} from '@ai-sdk/react'
import {DefaultChatTransport} from 'ai'
import {POST} from './app/api/chat/route.ts'
import {current} from './case.ts'

let original: string | undefined
const transport = new DefaultChatTransport({
  api: 'http://localhost/api/chat',
  fetch: async (input, options) => {
    const request = new Request(input,options)
    const body = await request.clone().json()
    original ??= body.messages[0].id
    console.log(body.trigger)
    console.log('same question ID',original === body.messages[0].id)
    const response = await POST(request)
    console.log('HTTP',response.status)
    return response
  }
})
const chat = new Chat({transport})
await chat.sendMessage({text:'Keep what for '+current().orderId+'?'},{body:{fail:true}})
console.log(chat.status)
await chat.regenerate()
console.log(chat.status)
for (const entry of chat.messages) {
  console.log(entry.role,entry.parts.map(item=>item.type).join(', '))
}
