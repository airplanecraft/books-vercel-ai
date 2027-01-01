// Read back a declined request after a missing response.
// Book: Chapter 13, section 13.4
// Run: node solutions/retry.ts
import { DatabaseSync } from 'node:sqlite'
import {setup} from '../store.ts'
import {decide} from '../decision.ts'
const db=new DatabaseSync(':memory:')
setup(db)
for(const [request,choice] of [['R-17','decline'],['R-17','confirm'],['R-18','confirm']] as const){
  const {changed,row}=decide(db,'first',request,2,choice)
  console.log(request,changed,row?.state,row?.registration??'none')
}
db.close()
