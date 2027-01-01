// Keep isolated registration fixtures in SQLite.
// Book: Chapter 16, section 16.1
// Run: node seed.ts
import { DatabaseSync } from 'node:sqlite'
import { existsSync, mkdirSync, openSync, closeSync } from 'node:fs'
import { dirname } from 'node:path'
export const modes = ['normal','before','after','duplicate'] as const
export type Mode = typeof modes[number]
export function createStore(path: string) {
  mkdirSync(dirname(path),{recursive:true})
  closeSync(openSync(path,'wx'))
  const db = new DatabaseSync(path)
  try {
    db.exec(`CREATE TABLE request (mode TEXT PRIMARY KEY, owner TEXT,
      revision INTEGER, decision TEXT);
      CREATE TABLE ledger (mode TEXT, registration TEXT);`)
    const put = db.prepare('INSERT INTO request VALUES (?, ?, 1, NULL)')
    for (const mode of modes) put.run(mode, 'first')
  } finally { db.close() }
}
export function connect(path = process.env.DESK16_DB ?? 'out/desk.sqlite') {
  if (!existsSync(path)) throw Error('Run npm run seed first')
  return new DatabaseSync(path)
}
export function snapshot(db: DatabaseSync, mode: Mode) {
  const row = db.prepare('SELECT revision, decision FROM request WHERE mode=? AND owner=?')
    .get(mode,'first')!
  return {revision:Number(row.revision),decision:row.decision as string | null}
}
// region: commit
export function commit(db: DatabaseSync, mode: Mode, revision: number) {
  db.exec('BEGIN IMMEDIATE')
  try {
    const update = db.prepare(`UPDATE request SET decision='D-17', revision=2
      WHERE mode=? AND owner='first' AND revision=? AND decision IS NULL`)
    const won = update.run(mode, revision).changes === 1
    if (won) {
      const insert = db.prepare('INSERT INTO ledger VALUES (?, ?)')
      insert.run(mode, 'REG-17')
      if (mode === 'duplicate') insert.run(mode, 'REG-17')
    }
    db.exec('COMMIT')
    return won
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }
}
// endregion
