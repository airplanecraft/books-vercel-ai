// Run from the extracted archive with node tests/solutions.mjs.
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {test} from 'node:test'
const root = new URL('../', import.meta.url)
function run(path) {
  return execFileSync(process.execPath,[fileURLToPath(new URL(path,root))],
    {cwd:new URL('.',new URL(path,root)),encoding:'utf8'})
}
test('order visibility',()=>{
  assert.match(run('ch01/solutions/owner.mjs'), /Both return null/)
})
test('parcel lookup',()=>{
  assert.match(run('ch01/solutions/parcel.mjs'), /P-302 reached the route/)
})
function check(text, instruction, question) {
  const [system,user]=JSON.parse(text)
  assert.equal(system.role,'system')
  assert.equal(system.content,instruction)
  assert.equal(user.role,'user')
  assert.equal(user.content[0].text,question)
}
test('change one instruction and one order',()=>{
  const [request,reply]=run('ch02/start/solutions/order.ts').trim().split('\n')
  check(request,'Reply in Spanish','Check O-101')
  assert.equal(reply,'reply: Please confirm the order number.')
  assert.throws(()=>check(request,'Reply in Spanish','Check O-102'),assert.AssertionError)
})
test('two different requests can produce identical replies',()=>{
  const [one,a,two,b]=run('ch02/start/solutions/mail.ts').trim().split('\n')
  const question='My flight was delayed. What should I keep?'
  check(one,'Summarize in German',question)
  check(two,'Summarize in Italian',question)
  assert.equal(a,b)
  assert.equal(a,'reply: Please confirm the order number.')
  assert.throws(()=>check(two,'Summarize in German',question),assert.AssertionError)
})
