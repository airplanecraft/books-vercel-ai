// Run both answers after npm ci in ch05/start.
// Book: Chapter 5, section 5.4
// Run: node tests/ch05.mjs
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {test} from 'node:test'
function run(name) {
  return execFileSync(process.execPath,[name],{
    cwd:new URL('../',import.meta.url),encoding:'utf8'
  }).trim().split(/\r?\n/)
}
test('a different number can fit the same shape',()=>{
  assert.deepEqual(run('ch05/start/solutions/lookup.ts'),[
    'O-101 O-101 Find my order. 1 lookup Review lookup','O-10 O-101 Find my order. 1 none Invalid reply','O-102 O-101 Find my order. 1 lookup Review lookup'
  ])
})
test('shift shape and date order',()=>{
  assert.deepEqual(run('ch05/start/solutions/shift.ts'),['1 Review','1 Invalid','1 Reversed','1 Review'])
})
