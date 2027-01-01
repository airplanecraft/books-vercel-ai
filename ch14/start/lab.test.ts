// Exercise recovery, cutoffs, duplicate receipts and assigned seats.
// Book: Chapter 14, section 14.4
// Run: node --test lab.test.ts
import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {seed,connect,find,register} from './store.ts'
import {report,packet} from './evidence.ts'
test('reopen a committed decision and read the evidence as of each reply',()=>{
  const cwd=process.cwd(), dir=mkdtempSync(join(tmpdir(),'evidence-'))
  process.chdir(dir)
  try {
    seed('O-101')
    assert.throws(()=>seed())
    const first=connect()
    assert.throws(()=>register(first,'first','O-101'),/lost response/)
    first.close()
    const db=connect()
    try {
      assert.equal(find(db,'second','O-101'),undefined)
      assert.equal(register(db,'first','O-101')?.registration,'REG-17')
      assert.deepEqual([2,3,4,5].map(t=>report(db,'first','O-101',t).cents),[0,6000,6000,10000])
      assert.equal(report(db,'first','O-101',6).state,'review')
      assert.deepEqual(packet(db,'seat-a',6).refs.map(r=>r.ref),['A2','S2','S3'])
      assert.throws(()=>packet(db,'seat-b',6),/no assignment/)
    } finally { db.close() }
  } finally {process.chdir(cwd);rmSync(dir,{recursive:true,force:true})}
})
