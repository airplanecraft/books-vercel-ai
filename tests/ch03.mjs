// Check both exercises. Run from the archive with node tests/ch03.mjs.
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { test } from 'node:test'
function run(path) {
  return execFileSync(process.execPath,[path],{
    cwd:new URL('../',import.meta.url),encoding:'utf8'
  }).trim().split('\n')
}
test('move the boundary without dropping the space',()=>{
  assert.deepEqual(run('ch03/start/solutions/boundary.ts'),[
    'part "Keep the receipt."',
    'part " Keep the airline’s delay notice too."',
    'draft Keep the receipt. Keep the airline’s delay notice too.',
    'same true'
  ])
})
test('a short bulletin retains its first sentence',()=>{
  assert.deepEqual(run('ch03/start/solutions/news.ts'),[
    'draft Pier open.', 'incomplete',
    'draft Pier open. Ferries still suspended.', 'matched'
  ])
})
