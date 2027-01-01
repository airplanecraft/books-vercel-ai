// Compare two email tasks.
// Book: Chapter 2, section 2.3
// Run: node solutions/mail.ts
import { generateText } from 'ai'
import { fixed } from '../offline.ts'

for (const language of ['German','Italian']) {
  const model = fixed('Please confirm the order number.')
  const result = await generateText({
    model,
    system: 'Summarize in '+language,
    messages: [{ role:'user', content:'My flight was delayed. What should I keep?' }]
  })
  console.log(JSON.stringify(model.doGenerateCalls[0].prompt))
  console.log('reply:',result.text)
}
