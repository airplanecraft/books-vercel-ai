// Grade an old reply before and after a later receipt arrives.
// Book: Chapter 15, section 15.3
// Run: node solutions/cutoff.ts
import {DatabaseSync} from 'node:sqlite'
import {populate,evidence} from '../store.ts'
import {grade,type Answer} from '../judge.ts'
const db=new DatabaseSync(':memory:')
populate(db)
const answer:Answer={claim:'full',refs:['S1','S2'],note:''}
for(const at of [4,5,4]) console.log(at,grade(answer,evidence(db,'O-101',at)).join(', '))
db.close()
