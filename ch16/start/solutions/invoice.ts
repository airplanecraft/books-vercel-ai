// Reproduce duplicate issuance and enforce one row per invoice.
// Book: Chapter 16, section 16.4
// Run: node solutions/invoice.ts
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {invoiceFixture} from '../invoice.ts'
export function reproduce(){
  const f=invoiceFixture()
  try{
    f.issue('INV-4',3700)
    f.issue('INV-4',3700)
    assert.throws(()=>assert.equal(f.rows('INV-4').length,1),assert.AssertionError)
    return f.rows('INV-4').length
  }finally{f.close()}
}
export function repair(){
  const db=new DatabaseSync(':memory:')
  try{
    db.exec('CREATE TABLE issued(ref TEXT PRIMARY KEY, amount INTEGER)')
    const write=db.prepare('INSERT INTO issued VALUES (?,?) ON CONFLICT(ref) DO NOTHING')
    for(const ref of ['INV-4','INV-4','INV-5']) write.run(ref,3700)
    return db.prepare('SELECT ref,amount FROM issued ORDER BY ref').all()
  }finally{db.close()}
}
if(import.meta.main) console.log('Before',reproduce(),'after',repair())
