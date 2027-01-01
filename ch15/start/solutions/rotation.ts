// Recheck a previously admitted reader after moving the assignment.
// Book: Chapter 15, section 15.4
// Run: node solutions/rotation.ts
import {DatabaseSync} from 'node:sqlite'
import {investigate} from '../run.ts'
import {review} from '../review.ts'
import {populate} from '../store.ts'
import {base} from '../trace.ts'
const db=new DatabaseSync(':memory:')
populate(db)
const t=await investigate(db,'O-101',4,base,'review')
console.log('before',review(db,t,'seat-a').status)
db.exec("UPDATE cases SET seat='seat-b' WHERE ord='O-101'")
for(const seat of ['seat-a','seat-b']) console.log(seat,review(db,t,seat).status)
db.exec("UPDATE cases SET seat='unassigned' WHERE ord='O-101'")
for(const seat of ["seat-a","seat-b"]) console.log(seat,JSON.stringify(review(db,t,seat)))
db.close()
