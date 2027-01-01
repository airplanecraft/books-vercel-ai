// Check two prerequisites with local samples.
// Book: Chapter 6, section 6.1
// Run: node placement.ts
import assert from 'node:assert/strict'
import { convertToModelMessages, validateUIMessages } from 'ai'
import { z } from 'zod'
const sample = [{id:'display-42', role:'user',parts:[{type:'text',text:'Find O-102'}]}]
const messages = await convertToModelMessages(await validateUIMessages({messages:sample}))
assert.equal(messages[0].role,'user')
assert.match(JSON.stringify(messages),/Find O-102/)
assert.doesNotMatch(JSON.stringify(messages),/display-42/)
console.log('Chapter 4:', JSON.stringify(sample), '=>', JSON.stringify(messages))
const shape = z.object({start:z.iso.date(),end:z.iso.date()})
const dates = {start:'2026-06-10',end:'2026-06-09'}
assert.ok(shape.safeParse(dates).success)
assert.equal(shape.refine(d => d.end >= d.start).safeParse(dates).success,false)
console.log('Chapter 5:', dates, 'dates parse, end >= start is false')
