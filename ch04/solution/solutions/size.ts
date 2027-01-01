// Send one sample to the route in memory.
// Book: Chapter 4, section 4.3
// Run: node solutions/size.ts
import {POST} from '../app/api/chat/route.ts'
for (const length of [200,201]) {
const message = {
  id:'note', role:'user',
  parts:[{type:'text',text:'x'.repeat(length)}]
}
const response = await POST(new Request('http://localhost/api/chat', {
  method:'POST', body:JSON.stringify({messages:[message]})
}))
console.log('HTTP',response.status)
await response.text()
}
