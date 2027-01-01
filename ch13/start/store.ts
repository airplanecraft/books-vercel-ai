// Store requests and resolve the signed-in browser session.
// Book: Chapter 13, section 13.1
// Run: node seed.ts
import { DatabaseSync } from 'node:sqlite'
import { randomUUID } from 'node:crypto'
import { existsSync } from 'node:fs'
export function openDesk() {
  if (!existsSync('out/desk.sqlite')) throw Error('Run npm run seed in this copy first')
  return new DatabaseSync('out/desk.sqlite', {timeout: 5000})
}
export function setup(db: DatabaseSync) {
  db.exec(`CREATE TABLE sessions(token TEXT PRIMARY KEY, owner TEXT NOT NULL);
    CREATE TABLE requests(owner TEXT, request TEXT PRIMARY KEY, policy TEXT,
    order_id TEXT, cents INTEGER, revision INTEGER, state TEXT, decision TEXT UNIQUE,
    registration TEXT UNIQUE);`)
  const add = db.prepare("INSERT INTO requests VALUES(?,?,?,?,10000,2,'pending',NULL,NULL)")
  add.run('first','R-17','P-905','O-101')
  add.run('first','R-18','P-905','O-101')
  add.run('first','R-19','P-914','O-102')
  add.run('second','R-20','P-807','O-201')
}
export function login(db: DatabaseSync) {
  const token = randomUUID()
  db.prepare("INSERT INTO sessions VALUES(?,'first')").run(token)
  return token
}
export function subject(db: DatabaseSync, token?: string) {
  return db.prepare('SELECT owner FROM sessions WHERE token=?').get(token ?? '')?.owner as string | undefined
}
// region: key
export function read(db: DatabaseSync, owner: string, request: string) {
  return db.prepare(`SELECT request,policy,order_id,cents,revision,state,
    decision,registration FROM requests
    WHERE owner=? AND request=?`).get(owner,request)
}
// endregion
