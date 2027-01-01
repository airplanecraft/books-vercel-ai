// Create a synthetic archive and a separate live request.
// Book: Chapter 11, section 11.1
// Run: node seed.ts
import { DatabaseSync } from 'node:sqlite'
import { mkdirSync, openSync, closeSync } from 'node:fs'
export const path = 'out/history.sqlite'
export const previous = {format:1, request:'R-17', revision:1,
  amountCents:10000, reason:'Trip cancelled'}
export function seed(file = path) {
  mkdirSync('out', {recursive:true})
  closeSync(openSync(file, 'wx'))
  const db = new DatabaseSync(file)
  try {
    db.exec(`BEGIN;
      CREATE TABLE orders (id TEXT PRIMARY KEY, owner TEXT, policy TEXT);
      INSERT INTO orders VALUES ('O-101','first','P-905 Travel'),
        ('O-102','first','P-914 Home'),('O-201','second','P-807 Auto');
      CREATE TABLE requests (id TEXT PRIMARY KEY, orderId TEXT, revision INTEGER, updated TEXT);
      INSERT INTO requests VALUES ('R-17','O-101',2,'10:15');
      CREATE TABLE history (id TEXT PRIMARY KEY, orderId TEXT, saved TEXT, payload TEXT);`)
    const insert = db.prepare("INSERT INTO history VALUES (?, 'O-101', '10:00', ?)")
    insert.run('old', JSON.stringify(previous))
    insert.run('new', JSON.stringify({format:2, request:'R-17', revision:1,
      amountCents:10000, reasonCode:'TRIP_CANCELLED'}))
    insert.run('unknown', JSON.stringify({format:3, request:'R-17'}))
    insert.run('extra', JSON.stringify({...previous, approved:true}))
    db.exec('COMMIT')
  } finally { db.close() }
}
