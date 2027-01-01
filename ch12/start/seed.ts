// Initialize a new local recovery desk.
// Book: Chapter 12, section 12.1
// Run: node seed.ts
import { mkdirSync, openSync, closeSync } from 'node:fs'
import { file, initialize, open } from './store.ts'
mkdirSync('out',{recursive:true})
closeSync(openSync(file,'wx'))
const db = open()
try { initialize(db); console.log('Created', file) } finally { db.close() }
