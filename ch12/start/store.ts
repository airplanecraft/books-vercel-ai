// Keep committed turns apart from partial delivery.
// Book: Chapter 12, section 12.2
// Run: node seed.ts
import { DatabaseSync } from 'node:sqlite'
import { existsSync } from 'node:fs'
import { current } from './case.ts'
import { z } from 'zod'
export const file = 'out/desk.sqlite'
export const parts = ['Keep ', 'the ', 'receipt.']
export function order() {
  const id = current().orderId
  if (!['O-101','O-102'].includes(id)) throw Error('Order unavailable to first')
  return id
}
export function open() {
  if (!existsSync(file)) throw Error('Run npm run seed first')
  return new DatabaseSync(file)
}
export function initialize(db: DatabaseSync) {
  db.exec(`CREATE TABLE state (
    id TEXT PRIMARY KEY, link TEXT, receiver TEXT, business TEXT,
    saved INTEGER, complete TEXT, pending TEXT)`)
  const insert = db.prepare("INSERT INTO state VALUES(?, 'up','reading','pending',0,?, '')")
  for (const id of ['O-101','O-102']) insert.run(id, 'Order '+id+' selected.')
}
export function view(db: DatabaseSync, id:string) {
  const row = db.prepare('SELECT * FROM state WHERE id=?').get(id)
  if (!row) throw Error('No recovery state')
  return z.object({id:z.string(),link:z.string(),receiver:z.string(),
    business:z.string(), saved:z.number(), complete:z.string(),pending:z.string()}).parse(row)
}
// region: save
export function save(db:DatabaseSync, id:string, count:number, text:string) {
  z.number().int().min(1).max(parts.length).parse(count)
  if (text !== parts.slice(0,count).join('')) throw Error('Invalid prefix')
  db.prepare(`UPDATE state SET saved=?, pending=?,
    complete=CASE WHEN ? THEN ? ELSE complete END
    WHERE id=? AND saved<=?`).run(count,text,
      Number(count===parts.length),text,id,count)
}
// endregion
