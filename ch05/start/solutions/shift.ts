// Reject reversed shifts and allow a single day.
// Book: Chapter 5, section 5.4
// Run: node solutions/shift.ts
import { z } from 'zod'
import { generateText, Output, NoObjectGeneratedError } from 'ai'
import { fixed } from '../offline.ts'

const schema = z.strictObject({ start:z.iso.date(), end:z.iso.date() })
const start = '2027-06-15'
for (const candidate of [
  { start, end:'2027-06-16' }, { start }, { start, end:'2027-06-14' }, { start, end:start }
]) {
  const model = fixed(JSON.stringify(candidate))
  let message: string
  try {
    const result = await generateText({
      model, prompt:'Schedule June 15 to 16, 2027.',
      output:Output.object({schema})
    })
    message = result.output.end < result.output.start ? 'Reversed' : 'Review'
  } catch (error) {
    if (!NoObjectGeneratedError.isInstance(error)) throw error
    message = 'Invalid'
  }
  console.log(model.doGenerateCalls.length,message)
}
// Even the same-day shift needs comparison with the requested dates before scheduling.
