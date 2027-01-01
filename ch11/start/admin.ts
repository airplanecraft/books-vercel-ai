// Revoke or restore the local fixture owner's access.
// Book: Chapter 11, section 11.4
// Run: node admin.ts restore
import { DatabaseSync } from 'node:sqlite'
import { path } from './store.ts'
const action = process.argv[2]
if (action !== 'revoke' && action !== 'restore') throw Error('Use revoke or restore')
const db = new DatabaseSync(path)
try {
  const owner = action === 'restore' ? 'first' : 'second'
  db.prepare("UPDATE orders SET owner=? WHERE id='O-101'").run(owner)
  console.log('O-101 assigned to',owner)
} finally { db.close() }
