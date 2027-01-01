// Check both sides of generation.
// Book: Chapter 2, section 2.3
// Run: node --test solutions/verify.ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'

function run(...args: string[]): string {
  const result = spawnSync(process.execPath, args, { encoding: 'utf8' })
  assert.equal(result.status, 0, result.stderr)
  return result.stdout
}

test('exercise answers capture the expected speaker and language', () => {
  const first = run('solutions/order.ts')
  assert.match(first, /system.*Spanish/)
  assert.match(first, /user.*O-101/)
  const mail = run('solutions/mail.ts')
  assert.match(mail, /system.*German/)
  assert.match(mail, /user.*flight/)
  assert.match(mail, /system.*Italian/)
  assert.equal(mail.match(/reply: Please confirm/g)?.length,2)
})
