// Compare the proposed number with the input.
// Book: Chapter 5, section 5.4
// Run: node solutions/lookup.ts
import { assess } from '../intent.ts'

for (const orderId of ['O-101','O-10','O-102']) {
  const question = 'Find my order.'
  const text = JSON.stringify({intent:{kind:'lookup',orderId}})
  const result = await assess({question,text},'O-101')
  console.log(orderId,result.prompt,result.calls,result.kind ?? 'none',result.message)
}
// Reject the mismatch before using any number. A match alone cannot establish ownership.
