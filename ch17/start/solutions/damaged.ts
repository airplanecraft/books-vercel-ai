// Refuse a v2 receipt with an ID from another card.
// Book: Chapter 17, section 17.4
// Run: node solutions/damaged.ts
import {decode} from '../messages.ts'
const body = JSON.stringify({id:'m8',role:'assistant',
  parts:[{type:'text',text:'Desk received the form'}]})
for (const id of ['m7','m8']) {
  try {console.log(id,JSON.stringify(await decode({id,version:2,body},'new')))}
  catch (error) {console.log(id,(error as Error).message)}
}
