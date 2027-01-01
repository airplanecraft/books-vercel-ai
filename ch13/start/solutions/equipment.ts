// Claim a camera once and recover the winning claim on retry.
// Book: Chapter 13, section 13.4
// Run: node solutions/equipment.ts
import { DatabaseSync } from 'node:sqlite'
const db=new DatabaseSync(':memory:')
db.exec(`CREATE TABLE cameras(shift TEXT,camera TEXT,claim TEXT,PRIMARY KEY(shift,camera));
  INSERT INTO cameras VALUES('morning','C4',NULL),('afternoon','C4',NULL)`)
for(const [shift,request] of [['morning','A'],['morning','B'],['morning','A'],['afternoon','B']]){
  const change=db.prepare('UPDATE cameras SET claim=? WHERE shift=? AND camera=? AND claim IS NULL')
    .run(request,shift,'C4')
  const holder=db.prepare('SELECT claim FROM cameras WHERE shift=? AND camera=?').get(shift,'C4')!.claim
  console.log(shift,request,change.changes,holder===request?'held':'unavailable')
}
db.close()
