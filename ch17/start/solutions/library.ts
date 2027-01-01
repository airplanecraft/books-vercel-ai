// Test directional reading with a changed library receipt.
// Book: Chapter 17, section 17.4
// Run: node solutions/library.ts
import {decode} from '../messages.ts'
const old = {id:'loan-8',version:1,body:JSON.stringify({text:'Renew Atlas'})}
const revised = {id:'loan-9',version:2,body:JSON.stringify({
  id:'loan-9',role:'assistant',parts:[{type:'text',text:'Due Friday'}]})}
for (const reader of ['old','new'] as const) {
  for (const row of [old,revised]) {
    try {console.log(reader,row.id,JSON.stringify(await decode(row,reader)))}
    catch (error) {console.log(reader,row.id,(error as Error).message)}
  }
}
