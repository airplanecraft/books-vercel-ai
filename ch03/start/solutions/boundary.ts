// Change delivery boundaries and then check a news summary.
// Book: Chapter 3, section 3.4
// Run: node solutions/boundary.ts
import { streamText } from 'ai'
import { scripted } from '../offline.ts'
import { expected } from '../draft.ts'

const parts = [expected.slice(0,17),expected.slice(17)]
const model = scripted(parts)
const prompt = 'What should I keep for O-102?'
let draft = ''
const result = streamText({model, prompt})
for await (const part of result.textStream) {
  console.log('part', JSON.stringify(part))
  draft += part
}
console.log('draft',draft)
console.log('same',draft === expected)
