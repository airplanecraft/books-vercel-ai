// Try a different lookup reply.
// Book: Chapter 5, section 5.4
// Run: node exercise.ts
import { assess } from './intent.ts'

const candidate = { kind:'lookup', orderId:'O-101' }
const question = 'Find my order.'
const text = JSON.stringify({intent:candidate})
console.log(await assess({question,text},'O-101'))
