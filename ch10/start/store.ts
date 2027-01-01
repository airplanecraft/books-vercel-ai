// Store completed turns and the desk's separate business records.
// Book: Chapter 10, section 10.2
// Run: node store.ts
import { DatabaseSync } from 'node:sqlite'
import { existsSync, mkdirSync, closeSync, openSync, unlinkSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { validateUIMessages, type UIMessage } from 'ai'

export const path = 'out/desk.sqlite'
export function seed(file = path) {
  mkdirSync('out', { recursive: true })
  closeSync(openSync(file, 'wx'))
  const db = new DatabaseSync(file)
  try {
    // region: tables
    db.exec(`CREATE TABLE turns (
      owner TEXT, thread TEXT, body TEXT NOT NULL,
      PRIMARY KEY(owner, thread));
      CREATE TABLE requests (
      owner TEXT, thread TEXT, request TEXT, cents INTEGER,
      registration TEXT, PRIMARY KEY(owner, thread));
      CREATE TABLE sessions (token TEXT PRIMARY KEY, owner TEXT);`)
    // endregion
    for (const owner of ['first','second'])
      db.prepare('INSERT INTO sessions VALUES (?,?)').run(randomUUID(),owner)
  } catch (error) {
    db.close()
    unlinkSync(file)
    throw error
  }
  db.close()
}
export function openDesk(file = path) {
  if (!existsSync(file)) throw Error('Initialize this directory with npm run seed.')
  return new DatabaseSync(file)
}
export function permitted(owner: string, thread: string) {
  return owner === 'first' ? ['O-101','O-102'].includes(thread)
    : owner === 'second' && thread === 'O-201'
}
export function save(db: DatabaseSync, owner: string, thread: string, messages: UIMessage[]) {
  if (!permitted(owner,thread)) throw Error('Unavailable')
  db.exec('BEGIN IMMEDIATE')
  try {
    // region: insert
    db.prepare('INSERT INTO turns VALUES (?,?,?)')
      .run(owner,thread,JSON.stringify(messages))
    db.prepare('INSERT INTO requests VALUES (?,?,?,?,NULL)')
      .run(owner,thread,'R-17',10000)
    // endregion
    db.exec('COMMIT')
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }
}
export async function history(db: DatabaseSync, owner: string, thread: string) {
  if (!permitted(owner,thread)) throw Error('Unavailable')
  // region: reload
  const row = db.prepare(
    'SELECT body FROM turns WHERE owner = ? AND thread = ?'
  ).get(owner,thread)
  if (!row) return {messages: [], state: 'empty'}
  try {
    const messages = await validateUIMessages({
      messages: JSON.parse(String(row.body))
    })
    return {messages,state:'ready'}
  } catch {
    return {messages:[],state:'unreadable'}
  }
  // endregion
}
export function register(db: DatabaseSync, owner: string, thread: string) {
  if (!permitted(owner,thread)) return false
  return !!db.prepare(`UPDATE requests SET registration = 'REG-17'
    WHERE owner = ? AND thread = ? AND registration IS NULL`).run(owner,thread).changes
}
if (import.meta.main) {
  try { seed(); console.log('Initialized', path) }
  catch (e) { console.error((e as Error).message); process.exitCode = 1 }
}
