// Rehearse the release pair against a private SQLite copy.
// Book: Chapter 17, section 17.3
// Run: node upgrade.ts check
import { DatabaseSync } from 'node:sqlite'
import { active, copyOriginal, original, replayOldDecision, seed, select } from './storage.ts'
import { inspect } from './messages.ts'

export async function report() {
  const target = active()
  const view = await inspect(target.file,target.release)
  console.log('reader',target.release,'writes',target.paused ? 'paused' : 'fixture only')
  for (const item of view.transcript) console.log(item.id,'v'+item.version,JSON.stringify(item.message))
  console.log('messages',view.transcript.length,'decision',view.decision?.id,
    'revision',view.decision?.revision,'registrations',view.registrations)
}
export async function check() {
  if (active().release !== 'old') throw Error('Restore before starting another rehearsal')
  await inspect(original,'old')
  const file = copyOriginal('candidate.sqlite')
  await inspect(file,'new')
  const db = new DatabaseSync(file)
  try {
    const message = {id:'m2',role:'assistant',parts:[
      {type:'text',text:'I can check the receipt.'}]}
    db.prepare('INSERT INTO chat VALUES (?,2,?)').run(message.id,JSON.stringify(message))
  } finally { db.close() }
  if (replayOldDecision(file) !== 0) throw Error('Stale decision accepted')
  const view = await inspect(file,'new')
  if (view.transcript.length !== 2 || view.registrations !== 0) throw Error('Candidate mismatch')
  select({file,release:'new',paused:false})
  await report()
}
export async function fault() {
  const target = active()
  if (target.release !== 'new' || target.paused) throw Error('Need an active candidate')
  select({...target,paused:true})
  const db = new DatabaseSync(target.file)
  try { db.exec("INSERT INTO chat VALUES ('m3',99,'{}')") }
  finally { db.close() }
  await inspect(target.file,'new')
}
// region: restore
export async function restore() {
  const target = active()
  select({...target,paused:true})
  const file = copyOriginal('restored.sqlite')
  const view = await inspect(file,'old')
  if (view.transcript.length !== 1 || view.decision?.revision !== 1 ||
      view.registrations !== 0) throw Error('Baseline mismatch')
  select({file,release:'old',paused:true})
  await report()
}
// endregion
if (import.meta.main) {
  try {
    switch (process.argv[2]) {
      case 'seed': await seed(); await report(); break
      case 'check': await check(); break
      case 'fault': await fault(); break
      case 'reverse': await inspect(active().file,'old'); break
      case 'restore': await restore(); break
      case 'inspect': await report(); break
      default: throw Error('Choose seed, check, reverse, fault, restore or inspect')
    }
  } catch (error) {console.error((error as Error).message); process.exitCode = 1}
}
