// Check the text arriving at the reader.
// Book: Chapter 3, section 3.4
// Run: node --test lab.test.ts
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { generateText, streamText } from 'ai'
import { scripted } from './offline.ts'
import { pieces, expected } from './draft.ts'
const prompt = 'What should I keep for O-101?'
test('same question and same text in both modes',async()=>{
  const model = scripted(pieces)
  const whole = await generateText({model, prompt})
  const parts = await Array.fromAsync(streamText({model, prompt}).textStream)
  assert.deepEqual(parts, pieces)
  assert.equal(parts.join(''),whole.text)
  assert.equal(whole.text,expected)
  assert.deepEqual(model.doStreamCalls[0].prompt,model.doGenerateCalls[0].prompt)
})
test('short response can end cleanly',async()=>{
  const model = scripted(pieces.slice(0,2))
  const result = streamText({model, prompt})
  assert.equal(await result.toTextStreamResponse().text(),pieces.slice(0,2).join(''))
  assert.equal(await result.finishReason,'stop')
})
test('failure preserves the prefix',async()=>{
  const model = scripted(pieces, 0, 2)
  let prefix = ''
  let failed = false
  const result = streamText({model, prompt, onError() { failed = true }})
  for await (const part of result.textStream) prefix += part
  assert.equal(failed,true)
  assert.equal(prefix,pieces.slice(0,2).join(''))
})
