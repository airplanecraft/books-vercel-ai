// Store synthetic observations and the result of one local decision.
// Book: Chapter 14, section 14.1
// Run: node store.ts
import { DatabaseSync } from 'node:sqlite'
import { mkdirSync, openSync, closeSync, existsSync } from 'node:fs'
import { current } from './case.ts'

export const path = 'out/evidence.sqlite'
export function seed(order = current().orderId) {
  mkdirSync('out', { recursive: true })
  closeSync(openSync(path,'wx'))
  const db = new DatabaseSync(path)
  try {
    db.exec(`BEGIN;
      CREATE TABLE request(id TEXT PRIMARY KEY, owner TEXT, order_id TEXT,
                           cents INTEGER, decision TEXT, registration TEXT);
      CREATE TABLE notice(t INTEGER PRIMARY KEY, leg TEXT, kind TEXT,
                          cents INTEGER, ref TEXT);
      CREATE TABLE assignment(request TEXT, agent TEXT);
      INSERT INTO assignment VALUES('R-17','seat-a');
      INSERT INTO notice VALUES
        (1,'L1','accepted',6000,'A1'),(2,'L2','accepted',4000,'A2'),
        (3,'L1','settled',6000,'S1'),(4,'L1','settled',6000,'S1-copy'),
        (5,'L2','settled',4000,'S2'),(6,'L2','settled',3900,'S3');`)
    if (['O-101','O-102','O-201'].includes(order))
      db.prepare('INSERT INTO request VALUES(?,?,?,?,?,NULL)')
        .run('R-17',order === 'O-201' ? 'second' : 'first',order,10000,'D-17')
    db.exec('COMMIT')
  } finally { db.close() }
}
export function connect() {
  if (!existsSync(path)) throw Error('Run npm run seed in this folder first.')
  return new DatabaseSync(path)
}
// region: lookup
export function find(db: DatabaseSync, owner: string, order: string) {
  return db.prepare(`SELECT id, cents, registration, decision FROM request
    WHERE owner=? AND order_id=? AND id='R-17'`).get(owner,order)
}
export function register(db: DatabaseSync, owner: string, order: string) {
  const result = db.prepare(`UPDATE request SET registration='REG-17'
    WHERE owner=? AND order_id=? AND id='R-17' AND decision='D-17'
    AND registration IS NULL`).run(owner,order)
  if (result.changes === 1) throw Error('Simulated lost response after commit')
  return find(db,owner,order)
}
// endregion
if (import.meta.main) {
  if (existsSync(path)) { console.error('Existing database preserved'); process.exitCode=1 }
  else { seed(); console.log('Seeded',current().orderId) }
}
