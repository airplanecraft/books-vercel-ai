// Check both sides of generation.
// Book: Chapter 2, section 2.3
// Run: node --test lab.test.ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { parseCase } from './case.ts'

function run(...args: string[]): string {
  const result = spawnSync(process.execPath, args, { encoding: 'utf8' })
  assert.equal(result.status, 0, result.stderr)
  return result.stdout
}

test('only v1 order numbers cross chapters', () => {
  const input = {version: 1, orderId: 'O-102'}
  assert.deepEqual(parseCase(input), input)
  for (const bad of [null, {}, {...input, version: 2}, {...input, user:'Ada'},
    {...input, orderId:'O-1'}, {...input, orderId:['O-102']}]) {
    assert.throws(() => parseCase(bad))
  }
})

test('one string and one explicit user entry reach the same boundary', () => {
  assert.equal(run('model.ts','plain'), run('model.ts','one'))
})

test('language changes upstream while reply stays fixed', () => {
  const english = run('model.ts','English')
  const french = run('model.ts','French')
  assert.match(english, /system.*English/)
  assert.match(english, /user.*O-\d{3}/)
  assert.match(english, /reply: Please confirm the order number./)
  assert.equal(english.replace('English','French'), french)
})

test('a missing setting prevents a call', () => {
  const result = spawnSync(process.execPath,
    ['model.ts','a','http://localhost:1'], {env:{ ...process.env, DESK_MODEL:" " },encoding:'utf8'})
  assert.equal(result.status, 1)
  assert.match(result.stdout, /Missing DESK_MODEL/)
})
