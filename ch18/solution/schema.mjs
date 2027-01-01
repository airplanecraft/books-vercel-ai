// Local training data, all amounts in cents. Run: npm run seed
import { DatabaseSync } from 'node:sqlite'
import { existsSync, mkdirSync } from 'node:fs'
export const active = () => process.env.DESK_COPY === '1' ? 'out/drill/active.sqlite' : 'out/desk.sqlite'
export function create(path, version = 2) {
  if (existsSync(path)) throw Error('Destination exists. Use npm run fresh.')
  mkdirSync('out', {recursive:true})
  const db = new DatabaseSync(path)
  db.exec(`BEGIN;
    CREATE TABLE orders(id TEXT PRIMARY KEY, owner TEXT, policy TEXT, product TEXT, edition TEXT);
    INSERT INTO orders VALUES ('O-101','first','P-905','Travel','B'),('O-102','first','P-914','Home','A'),('O-201','second','P-807','Auto','A');
    CREATE TABLE clauses(product TEXT, edition TEXT, since TEXT, until TEXT, ref TEXT, instruction TEXT);
    INSERT INTO clauses VALUES ('Travel','B','2026-01-01','2027-04-01','T-20','Keep the original itinerary.'),('Travel','B','2027-04-01','2028-01-01','T-21','Keep the carrier notice.'),('Home','A','2026-01-01','2028-01-01','H-11','Keep the repair estimate.');
    CREATE TABLE requests(id TEXT PRIMARY KEY, oid TEXT, rev INTEGER, decision TEXT UNIQUE, receipt TEXT UNIQUE);
    INSERT INTO requests VALUES ('R-17','O-101',2,NULL,NULL);
    CREATE TABLE evidence(leg TEXT, amount INTEGER, tick INTEGER, status TEXT, proof TEXT);
    INSERT INTO evidence VALUES ('L1',6000,4,'settled','S1'),('L2',4000,4,'accepted','A2'),('L2',4000,5,'settled','S2'),('L2',3900,6,'settled','S3');
    CREATE TABLE assignments(request TEXT PRIMARY KEY, seat TEXT);
    INSERT INTO assignments VALUES ('R-17','seat-a');
    CREATE TABLE cards(id TEXT PRIMARY KEY, body TEXT);
    INSERT INTO cards VALUES ('C1','${version===1?'{"version":1,"order":"O-101"}':'{"version":2,"orderId":"O-101"}'}');
    PRAGMA user_version=${version};
    COMMIT`)
  db.close()
}
if(import.meta.main) create(active())
