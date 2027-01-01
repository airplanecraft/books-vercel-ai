// Send one sample to the route in memory.
// Book: Chapter 4, section 4.3
// Run: node exercise.ts
import {POST} from './app/api/chat/route.ts'
const message = {
  id:'note', role:'user',
  parts:[{type:'text',text:'Help'}]
}
const response = await POST(new Request('http://localhost/api/chat', {
  method:'POST', body:JSON.stringify({messages:[message]})
}))
console.log('HTTP',response.status)
await response.text()
