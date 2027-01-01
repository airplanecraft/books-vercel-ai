// Supply a task and inspect both sides.
// Book: Chapter 2, section 2.3
// Run: node exercise.ts
import { generateText } from 'ai'
import { fixed } from './offline.ts'

const model = fixed('Please confirm the order number.')
const result = await generateText({
  model,
  system: 'Reply in English',
  messages: [{ role:'user', content:'Check O-102' }]
})
console.log(JSON.stringify(model.doGenerateCalls[0].prompt))
console.log('reply:',result.text)
