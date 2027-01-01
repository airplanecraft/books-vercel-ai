// Isolated schedule fixture. A single target slot has exactly one row.
export function seed(db){
 db.exec(`CREATE TABLE meetings(id TEXT PRIMARY KEY, rev INTEGER, slot TEXT);
 CREATE TABLE slots(id TEXT PRIMARY KEY, holder TEXT);
 CREATE TABLE receipts(meeting TEXT, rev INTEGER, receipt TEXT, PRIMARY KEY(meeting,rev));
 INSERT INTO meetings VALUES ('M1',1,'A/08'),('M2',1,'B/08');
 INSERT INTO slots VALUES ('A/08','M1'),('B/08','M2'),('A/09',NULL),('B/09',NULL),('A/10',NULL)`)
}
