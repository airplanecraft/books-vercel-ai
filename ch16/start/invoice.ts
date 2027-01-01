// Provide a faulty invoice writer and a separate journal reader.
// Book: Chapter 16, section 16.4
// Run: node invoice.ts
import {DatabaseSync} from 'node:sqlite'
export function invoiceFixture(){
  const db = new DatabaseSync(':memory:')
  db.exec('CREATE TABLE issued (ref TEXT, amount INTEGER)')
  return {
    issue(ref:string,amount:number){
      db.prepare('INSERT INTO issued VALUES (?,?)').run(ref,amount)
      return 'Invoice ready'
    },
    rows(ref:string){return db.prepare('SELECT amount FROM issued WHERE ref=?').all(ref)},
    close(){db.close()}
  }
}
if(import.meta.main){
  const f = invoiceFixture()
  try{
    console.log(f.issue('INV-4',3700),f.issue('INV-4',3700))
    console.log('Stored',f.rows('INV-4').length)
  }finally{f.close()}
}
