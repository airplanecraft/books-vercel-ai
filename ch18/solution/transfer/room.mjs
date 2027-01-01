// Copy into transfer/room.mjs after making an independent attempt.
export function move(db,meeting,revision,slot){
 db.exec('BEGIN IMMEDIATE')
 try{
  const old=db.prepare('SELECT slot FROM meetings WHERE id=? AND rev=?').get(meeting,revision)
  if(!old||!db.prepare('UPDATE slots SET holder=? WHERE id=? AND holder IS NULL').run(meeting,slot).changes){
    db.exec('ROLLBACK');return {status:409}
  }
  db.prepare('UPDATE slots SET holder=NULL WHERE id=? AND holder=?').run(old.slot,meeting)
  db.prepare('UPDATE meetings SET rev=rev+1,slot=? WHERE id=?').run(slot,meeting)
  const receipt=meeting+'/'+revision
  db.prepare('INSERT INTO receipts VALUES (?,?,?)').run(meeting,revision,receipt)
  db.exec('COMMIT');return {status:200,receipt}
 }catch(error){db.exec('ROLLBACK');throw error}
}
