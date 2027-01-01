// Create a new SQLite database once.
// Book: Chapter 13, section 13.1
// Run: node seed.ts
import { closeSync, openSync, mkdirSync } from 'node:fs'
import { openDesk, setup } from './store.ts'
mkdirSync('out',{recursive:true})
closeSync(openSync('out/desk.sqlite','wx'))
const db = openDesk()
try { setup(db) } finally { db.close() }
console.log('Seeded four pending requests at revision 2.')
