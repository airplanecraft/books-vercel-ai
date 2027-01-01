// Inspect a language request.
// Book: Chapter 2, section 2.1
// Run: node model.ts
import { current } from './case.ts'
import { send } from './provider.ts'
// region: setup
import { generateText } from 'ai'
import { fixed } from './offline.ts'

const model = fixed('Please confirm the order number.')
// endregion
const question = 'Check ' + current().orderId
const mode = process.argv[2] ?? 'English'

if (mode === 'a' || mode === 'b') {
  await send(mode, process.argv[3], question)
} else if (mode === 'plain') {
  // region: plain
  const result = await generateText({
    model, prompt: question
  })
  // endregion
  console.log(JSON.stringify(model.doGenerateCalls[0].prompt))
  console.log('reply:', result.text)
} else if (mode === 'one') {
  // region: one
  const result = await generateText({
    model,
    messages: [{ role: 'user', content: question }]
  })
  // endregion
  console.log(JSON.stringify(model.doGenerateCalls[0].prompt))
  console.log('reply:', result.text)
} else {
  const language = mode
  // region: observe
  const result = await generateText({
    model,
    system: 'Reply in ' + language,
    messages: [{ role: 'user', content: question }]
  })
  const request = model.doGenerateCalls[0]
  for (const entry of request.prompt) {
    console.log(entry.role, JSON.stringify(entry.content))
  }
  console.log('reply:', result.text)
  // endregion
}
