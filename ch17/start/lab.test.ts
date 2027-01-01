// Exercise the complete offline round trip in its own directory.
// Book: Chapter 17, section 17.4
// Run: node --test lab.test.ts
import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,rmSync,cpSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {seed,active,original} from './storage.ts'
import {check,fault,restore} from './upgrade.ts'
import {inspect} from './messages.ts'
test('retained original, mixed reader and verified rollback',async()=>{
  const previous=process.cwd()
  const root=mkdtempSync(join(tmpdir(),'receipt-'))
  cpSync(resolve('fixtures'),join(root,'fixtures'),{recursive:true})
  process.chdir(root)
  try {
    await seed()
    const bytes=readFileSync(original)
    await assert.rejects(seed)
    await check()
    const candidate=active().file
    assert.equal((await inspect(candidate,'new')).transcript.length,2)
    await assert.rejects(inspect(candidate,'old'),/v2/)
    await assert.rejects(fault(),/v99/)
    assert.equal(active().paused,true)
    await restore()
    assert.notEqual(active().file,candidate)
    assert.notEqual(active().file,original)
    assert.equal((await inspect(active().file,'old')).registrations,0)
    assert.deepEqual(readFileSync(original),bytes)
  } finally {process.chdir(previous); rmSync(root,{recursive:true,force:true})}
})
