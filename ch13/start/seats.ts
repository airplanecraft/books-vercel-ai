// Demonstrate two applicants competing for one preloaded seat.
// Book: Chapter 13, section 13.4
// Run: node seats.ts
import { DatabaseSync } from 'node:sqlite'
const db = new DatabaseSync(':memory:')
db.exec(`CREATE TABLE seats(showing TEXT, seat TEXT, holder TEXT,
  PRIMARY KEY(showing,seat));
  INSERT INTO seats VALUES('matinee','B4',NULL),('evening','B4',NULL)`)
const claim = db.prepare(`UPDATE seats SET holder=? WHERE showing=? AND seat=?
  AND holder IS NULL`)
const read = db.prepare('SELECT holder FROM seats WHERE showing=? AND seat=?')
for(const [request,showing] of [['A','matinee'],['B','matinee'],['A','matinee'],['B','evening']]) {
  const {changes}=claim.run(request,showing,'B4')
  const held=read.get(showing,'B4')?.holder===request
  console.log(showing,request,changes,held?'held':'unavailable')
}
db.close()
