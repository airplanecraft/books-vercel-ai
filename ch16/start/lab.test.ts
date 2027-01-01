// Check the authorized tool and the streamed failure boundary.
// Book: Chapter 16, section 16.1
// Run: node --test lab.test.ts
import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {runLookup} from './lookup.ts'
import {connect,createStore} from './store.ts'
import {turn} from './turn.ts'
// region: checks
test('local tool exposes only the two owned policies',async ()=>{
  assert.equal(await runLookup('O-101'),'P-905 Travel')
  assert.equal(await runLookup('O-102'),'P-914 Home')
  assert.equal(await runLookup('O-103'),'Unavailable')
  assert.equal(await runLookup('O-201'),'Unavailable')
})
// endregion
for(const mode of ['before','after','normal'] as const){
  test(mode,async t=>{
    const dir = mkdtempSync(join(tmpdir(),'desk16-'))
    t.after(()=>rmSync(dir,{recursive:true,force:true}))
    const path = join(dir,'case.sqlite')
    createStore(path)
    const db = connect(path)
    try {
      const result = await turn(db,mode,1)
      assert.equal(result.draft,'Checking')
      assert.equal(result.delivery,mode==='normal'?'finished':'interrupted')
      assert.equal(result.decision,mode==='before'?null:'D-17')
      const rows = db.prepare('SELECT COUNT(*) AS n FROM ledger').get()!.n
      assert.equal(rows,mode==='before'?0:1)
    } finally {db.close()}
  })
}
