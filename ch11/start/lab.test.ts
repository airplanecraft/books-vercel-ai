// Check both representations, ownership changes and display-only reads.
// Book: Chapter 11, section 11.4
// Run: node --test lab.test.ts
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { normalize } from './history.ts'
import { previous, seed } from './store.ts'
import { read } from './reader.ts'
test('same card after two passes, unknown and unexpected keys rejected', () => {
  const result = normalize(previous)
  assert.equal(result?.revision,1)
  assert.deepEqual(normalize(result),result)
  for (const bad of [{...previous,approved:true},{...result, approved:true},
    {...previous,format:7},{...previous,reason:'other'},null]) {
    assert.equal(normalize(bad),undefined)
  }
})
test('each read uses current access and revision', async t => {
  const dir = mkdtempSync(join(tmpdir(),'history-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  const file = join(dir,'archive.sqlite')
  seed(file)
  assert.throws(()=>seed(file),/EEXIST/)
  const a = await read('O-101','old','first',file)
  const b = await read('O-101','new','first',file)
  assert.equal(a.message?.parts[0].type,'data-refund')
  assert.deepEqual(a.data,b.data)
  assert.equal(a.status,'Changed; request fresh confirmation')
  for (const id of ['extra','unknown']) {
    assert.deepEqual(await read('O-101',id,'first',file),{status:'Unsupported history'})
  }
  const db = new DatabaseSync(file)
  try {
    db.exec("UPDATE requests SET revision=1")
    assert.equal((await read('O-101','old','first',file)).status,'Current facts; review separately')
    db.exec("UPDATE orders SET owner='second' WHERE id='O-101'")
    assert.deepEqual(await read('O-101','old','first',file),{status:'No visible history'})
    assert.equal((await read('O-101','old','second',file)).live,1)
    db.exec("UPDATE history SET payload='{' WHERE id='old'")
    assert.equal((await read('O-101','old','second',file)).status,'Unsupported history')
  } finally { db.close() }
})
