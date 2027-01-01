// Verify the two checks independently.
// Book: Chapter 5, section 5.3
// Run: node --test lab.test.ts
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { assess, samples } from './intent.ts'
for (const [name,expected] of Object.entries({
  normal:'Review application', missing:'Invalid reply', prose:'Invalid reply',
  reversed:'Check dates', same:'Review application',
  unclear:'Ask a human to review', lookup:'Review lookup',
  advice:'Review question'
})) {
  test(name,async ()=>{
    const result = await assess(samples[name],'O-101')
    assert.equal(result.message,expected)
    assert.equal(result.calls,1)
    assert.equal(result.format,'json')
    assert.equal(result.kind === undefined,name === 'missing' || name === 'prose')
    if (name === 'normal') assert.match(result.prompt,/O-101/)
  })
}
test('reject malformed JSON, unexpected fields and impossible dates',async ()=>{
  for (const text of ['{', '{"intent":{"kind":"unclear","orderId":"O-101"}}',
    samples.normal.text.replace('03-14','02-30')]) {
    const result = await assess({question:'Test',text},'O-102')
    assert.equal(result.message,'Invalid reply')
  }
})

test('the browser gets a notice only',async ()=>{
  const {GET} = await import('./app/api/intent/route.ts')
  const request = (sample: string) => new Request('http://localhost/api/intent?sample='+sample)
  const reply = await GET(request('unclear'))
  assert.deepEqual(await reply.json(),{message:'Ask a human to review'})
  assert.equal((await GET(request('constructor'))).status,400)
})
