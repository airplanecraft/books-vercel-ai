// Check each fixed bulletin independently.
// Book: Chapter 3, section 3.4
// Run: node solutions/news.ts
import { streamText } from 'ai'
import { scripted } from '../offline.ts'
const expected = 'Pier open. Ferries still suspended.'
for (const parts of [['Pier open.'],['Pier open.', ' Ferries still suspended.']]) {
  let draft = ''
  const model = scripted(parts)
  const result = streamText({model, prompt:'Summarize the port bulletin.'})
  for await (const part of result.textStream) draft += part
  console.log('draft',draft)
  console.log(draft === expected ? 'matched' : 'incomplete')
}
