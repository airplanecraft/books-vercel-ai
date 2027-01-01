// Stop the server before changing drill files. Run: npm run upgrade:check
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { copyFileSync, mkdirSync, existsSync, constants, renameSync } from 'node:fs'
const dir='out/drill', live=dir+'/active.sqlite', old=dir+'/original.sqlite'
const tables=['orders','clauses','requests','evidence','assignments','cards']
export function counts(db) {
  return Object.fromEntries(tables.map(t=>[t,db.prepare('SELECT count(*) n FROM '+t).get().n]))
}
function check(db,v){
  assert.equal(db.prepare('PRAGMA user_version').get().user_version,v)
  assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check,'ok')
}
if(import.meta.main && process.argv[2]==='restore'){
  const d=new DatabaseSync(old,{readOnly:true}); check(d,1); const before=counts(d); d.close()
  copyFileSync(old,live+'.restoring',constants.COPYFILE_EXCL)
  renameSync(live+'.restoring',live)
  const restored=new DatabaseSync(live,{readOnly:true}); check(restored,1)
  assert.deepEqual(counts(restored),before); restored.close()
  console.log('Restored v1',JSON.stringify(before))
} else if(import.meta.main) {
  if(existsSync(dir)) throw Error('Drill exists. Use a fresh workspace.')
  mkdirSync(dir,{recursive:true})
  copyFileSync(process.argv[2] || 'fixtures/v1.sqlite',old,constants.COPYFILE_EXCL)
  copyFileSync(old,live,constants.COPYFILE_EXCL)
  const db=new DatabaseSync(live)
  try {
    check(db,1); const before=counts(db); db.exec('BEGIN IMMEDIATE')
    for(const row of db.prepare('SELECT * FROM cards').all()){
      const c=JSON.parse(row.body)
      assert.equal(c.version,1); assert.match(c.order,/^O-[0-9]{3}$/)
      db.prepare('UPDATE cards SET body=? WHERE id=?').run(JSON.stringify({version:2,orderId:c.order}),row.id)
    }
    db.exec('PRAGMA user_version=2'); check(db,2); assert.deepEqual(counts(db),before)
    db.exec('COMMIT'); console.log('Migrated v1 -> v2',JSON.stringify(before))
  } finally { db.close() }
}
