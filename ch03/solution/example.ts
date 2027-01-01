// Compare a complete response with an incremental one.
// Book: Chapter 3, section 3.2
// Run: node example.ts
import { generateText, streamText } from 'ai'
import { current } from './case.ts'
import { scripted } from './offline.ts'
import { pieces } from './draft.ts'

const model = scripted(pieces, 600)
const prompt = 'What should I keep for ' + current().orderId + '?'
console.log(prompt)
// region: whole
const whole = await generateText({model, prompt})
console.log('whole', whole.text)
// endregion
// region: read
const result = streamText({model, prompt})
let draft = ''
for await (const part of result.textStream) {
  console.log('part', JSON.stringify(part))
  draft += part
}
console.log('same', draft === whole.text)
// endregion
