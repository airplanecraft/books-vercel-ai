// Check four prerequisite decisions with entirely in-memory examples.
// Book: Chapter 10, section 10.1
// Run: node placement.ts
import assert from 'node:assert/strict'
import { permitted } from './store.ts'
assert.equal(permitted('second','O-101'),false)
console.log('Cross-account lookup: denied')
const suggested = [['order','policy'],['clause'],['repeat']]
async function replay(budget: number) {
  const calls: string[] = []
  let steps = 0
  for (const parallel of suggested) {
    if (steps === budget) break
    calls.push(...await Promise.all(parallel.map(async name=>name)))
    steps++
  }
  return {steps,calls}
}
assert.deepEqual(await replay(1),{steps:1,calls:['order','policy']})
const run = await replay(2)
assert.deepEqual(run,{steps:2,calls:['order','policy','clause']})
console.log('Two completed steps:',run.calls.join(' + '),'; repeat skipped')
function decide(confirmed: boolean) {
  const registrations: string[] = []
  if (confirmed) registrations.push('REG-17')
  return registrations
}
assert.deepEqual(decide(false),[])
assert.deepEqual(decide(true),['REG-17'])
console.log('Registration writes: refused',decide(false).length,'confirmed',decide(true).length)
const parts = [{kind:'progress',text:'Searching'}, {kind:'source',text:'T-21'}]
assert.deepEqual(parts.filter(p=>p.kind==='source').map(p=>p.text),['T-21'])
console.log('Durable source: T-21; transient progress: Searching')
