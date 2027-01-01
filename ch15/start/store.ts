// Keep the synthetic ledger and current desk assignment on the server.
// Book: Chapter 15, section 15.1
// Run: node store.ts
import { DatabaseSync } from 'node:sqlite'
import { mkdirSync, openSync, closeSync, existsSync } from 'node:fs'
const path = 'out/desk.sqlite'
export function populate(db: DatabaseSync) {
  db.exec(`BEGIN;
    CREATE TABLE cases (ord TEXT PRIMARY KEY, owner TEXT, seat TEXT);
    INSERT INTO cases VALUES ('O-101','first','seat-a'),
      ('O-102','first',NULL),('O-201','second','seat-b');
    CREATE TABLE receipts (ord TEXT,id TEXT,leg TEXT,cents INTEGER,
      kind TEXT,seen INTEGER,PRIMARY KEY(ord,id));
    INSERT INTO receipts VALUES
      ('O-101','S1','L1',6000,'settled',4),
      ('O-101','A2','L2',4000,'accepted',4),
      ('O-101','S2','L2',4000,'settled',5),
      ('O-101','S3','L2',3900,'settled',6);
    COMMIT;`)
}
export function openDesk() {
  if (!existsSync(path)) throw Error('Run npm run seed in ch15/start first')
  return new DatabaseSync(path,{readOnly:true})
}
export type Receipt = {id:string,leg:string,cents:number,kind:string,seen:number}
export function evidence(db:DatabaseSync, order:string, at:number) {
  // region: evidence
  const row = db.prepare('SELECT ord FROM cases WHERE ord=? AND owner=?')
    .get(order,'first') // synthetic customer session, supplied by server
  if (!row) throw Error('Order unavailable')
  return db.prepare(`SELECT id,leg,cents,kind,seen FROM receipts
    WHERE ord=? AND seen<=? ORDER BY seen,id`).all(order,at) as Receipt[]
  // endregion
}
if (import.meta.main) {
  mkdirSync('out',{recursive:true})
  if (existsSync(path)) throw Error('Working database exists. Reuse it or run npm run fresh.')
  closeSync(openSync(path,'wx'))
  const db = new DatabaseSync(path)
  try { populate(db); console.log('Seeded cases and receipts in out/desk.sqlite') }
  finally { db.close() }
}
