// Inspect a proposed classification without taking action.
// Book: Chapter 5, section 5.1
// Run: node intent.ts normal
import { current } from './case.ts'
import { fixed } from './offline.ts'
import { generateText, Output, NoObjectGeneratedError } from 'ai'
// region: shape
import { z } from 'zod'

const intent = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('advice') }),
  z.strictObject({
    kind: z.literal('lookup'),
    orderId: z.string().regex(/^O-[0-9]{3}$/)
  }),
  z.strictObject({
    kind: z.literal('apply'),
    start: z.iso.date(),
    end: z.iso.date()
  }),
  z.strictObject({ kind: z.literal('unclear') })
])
const reply = z.strictObject({ intent })
// endregion

type Sample = { question: string, text: string }
// region: sample
const question = 'Apply for March 14 to 18, 2027.'
const start = '2027-03-14'
const normal = {
  kind: 'apply', start, end: '2027-03-18'
}
// endregion
function pack(value: unknown): string {
  return JSON.stringify({ intent: value })
}
export const samples: Record<string,Sample> = {
  normal: { question, text: pack(normal) },
  // region: faults
  prose: { question, text: 'Please check the dates.' },
  missing: { question, text: pack({ kind: 'apply', start }) },
  reversed: {
    question, text: pack({ ...normal, end: '2027-03-12' })
  },
  same: { question, text: pack({ ...normal, end: start }) },
  // endregion
  lookup: { question:'Find my order.', text:pack({kind:'lookup',orderId:'O-102'}) },
  advice: { question:'How does travel cover work?', text:pack({kind:'advice'}) },
  unclear: { question:'Can you sort this out?', text:pack({kind:'unclear'}) }
}

// region: decision
function review(value: z.infer<typeof intent>): string {
  switch (value.kind) {
    case 'apply':
      if (value.end < value.start) return 'Check dates'
      return 'Review application'
    case 'advice': return 'Review question'
    case 'lookup': return 'Review lookup'
    case 'unclear': return 'Ask a human to review'
  }
}
// endregion

export async function assess(sample: Sample, orderId: string) {
  const prompt = orderId + ' ' + sample.question
  const model = fixed(sample.text)
  let kind: string | undefined
  let message: string
  // region: generate
  try {
    const result = await generateText({
      model, prompt,
      system: 'Classify the request. Use unclear if unsure.',
      output: Output.object({ schema: reply })
    })
    const value = result.output.intent
    kind = value.kind
    message = review(value)
  } catch (error) {
    if (!NoObjectGeneratedError.isInstance(error)) throw error
    message = 'Invalid reply'
  }
  // endregion
  const calls = model.doGenerateCalls.length
  const request = model.doGenerateCalls[0]
  const format = request.responseFormat?.type
  const user = request.prompt.find(entry => entry.role === 'user')
  const part = user?.content[0]
  if (part?.type !== 'text') throw Error('Expected a user question')
  return { prompt:part.text, calls, format, kind, message }
}

if (import.meta.main) {
  const name = process.argv[2] ?? 'normal'
  if (name === 'shape') {
    // region: parse
    const result = reply.safeParse({ intent: normal })
    console.log('accepted', result.success)
    if (result.success) console.log(result.data.intent.kind)
    // endregion
  } else {
    if (!Object.hasOwn(samples,name)) throw Error('Unknown sample')
    const sample = samples[name]
    const result = await assess(sample,current().orderId)
    console.log('prompt', result.prompt)
    console.log('calls',result.calls,'format',result.format)
    let shown = sample.text
    try {
      shown = JSON.stringify(JSON.parse(sample.text),null,2)
    } catch {
      // Preserve non-JSON text for the diagnostic.
    }
    console.log('mock', shown)
    console.log('kind', result.kind ?? 'none')
    console.log('display', result.message)
  }
}
